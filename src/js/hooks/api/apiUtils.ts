import { EventBus } from "../../events/eventBus.ts";
import { isErrorDto, isExportErrorDto } from "../../models/dto/errorDto.ts";
import { ApiError, RequestException } from "./apiError.ts";

type CacheEntry = {
  data?: unknown;
  promise?: Promise<unknown>;
  fetchedAt: number;
};
const cacheMap = new Map<string, CacheEntry>();

export const API_URL = (
  import.meta.env.VITE_SCRUMDAPP_API_URL ?? "/api"
).replace(/\/$/, "");

export type RequestProcessor<Ti extends any[], Tr> = MRP<Ti, Promise<Tr>>;
export type RequestMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
export type RequestParams = { [key: string]: string | number | undefined };

export type MRP<Ti extends any[], Tr> = ((...inputs: Ti) => Tr) & {
  id: string;
};

export function invalidateCache(
  url: string,
  params: RequestParams = {},
  query?: RequestParams,
) {
  const actualUrl = buildApiUrl(url, params, query);
  cacheMap.delete(actualUrl);
}

function buildApiUrl(
  url: string,
  params: RequestParams = {},
  query?: RequestParams,
) {
  let actualUrl = API_URL + "/" + url.replace(/^\//, "");
  if (params) {
    for (const paramsKey in params) {
      actualUrl = actualUrl.replace(paramsKey, params[paramsKey] as string);
    }
  }

  if (query) {
    const q: { [key: string]: string } = {};
    for (const queryKey in query) {
      const v = query[queryKey];

      if (v === undefined) {
        continue;
      }

      if (typeof v === "string" || typeof v === "number") {
        q[queryKey] = String(v);
      }
    }
    const urlParams = new URLSearchParams(q);
    actualUrl = actualUrl + "?" + urlParams.toString();
  }
  return actualUrl;
}

export async function makeApiRequest<T>(
  method: RequestMethod,
  url: string,
  {
    params,
    query,
    body,
    cache,
    responseType = "json",
  }: {
    body?: object;
    params?: RequestParams;
    query?: RequestParams;
    cache?: { enabled: boolean; staleTime: number };
    responseType?: "json" | "blob";
  } = {},
): Promise<T> {
  const actualUrl = buildApiUrl(url, params, query);

  if (method === "GET" && cache?.enabled) {
    const cacheItem = cacheMap.get(actualUrl);

    if (cacheItem?.promise) {
      return cacheItem.promise as Promise<T>;
    }

    if (
      cacheItem &&
      cacheItem.data !== undefined &&
      Date.now() - cacheItem.fetchedAt < cache.staleTime
    ) {
      return cacheItem.data as T;
    }
  }

  const init: RequestInit = { method: method };
  const headers: { [key: string]: string } = {};

  if (body) {
    if (method == "GET") {
      throw new RequestException("Unable to add body to 'GET' request");
    }
    init.body = JSON.stringify(body);
    headers["Content-Type"] = "application/json";
  }

  if (Object.keys(headers).length > 0) {
    init.headers = headers;
  }

  const requestPromise = fetch(actualUrl, init)
    .then(async (it) => {
      if (it.status >= 400) {
        const json: unknown = await it.json().catch(() => undefined);

        if (isErrorDto(json) || isExportErrorDto(json)) {
          throw new ApiError(it.status, json);
        }
        throw new ApiError(it.status, "Unknown error");
      }
      if (it.status == 204) {
        return null;
      }

      if (responseType === "blob") {
        return it.blob();
      }

      const json = await it.json();
      if (isErrorDto(json)) {
        throw new ApiError(json.status, json);
      }
      if (method === "GET" && cache?.enabled) {
        const currentCacheItem = cacheMap.get(actualUrl);
        if (currentCacheItem?.promise === requestPromise) {
          cacheMap.set(actualUrl, { data: json, fetchedAt: Date.now() });
        }
      }
      return json;
    })
    .catch((it) => {
      if (method === "GET" && cache?.enabled) {
        const currentCacheItem = cacheMap.get(actualUrl);
        if (currentCacheItem?.promise === requestPromise) {
          cacheMap.delete(actualUrl);
        }
      }

      if (it instanceof ApiError) {
        if (it.status == 401) {
          EventBus.on401Detected.emit();
          cacheMap.clear();
        }
        throw it;
      }
      if (it instanceof Error) {
        throw new ApiError(999, "Unhandled error", it);
      }
      throw new ApiError(999, "Unkown error", it);
    });

  if (method === "GET" && cache?.enabled) {
    cacheMap.set(actualUrl, { promise: requestPromise, fetchedAt: Date.now() });
  }

  return requestPromise as Promise<T>;
}

export function createProcessor<TParams extends any[], TReturn>(
  name: string,
  fn: (...TParams: TParams) => TReturn,
): MRP<TParams, TReturn> {
  // @ts-ignore
  fn.id = name;
  return fn as MRP<TParams, TReturn>;
}
