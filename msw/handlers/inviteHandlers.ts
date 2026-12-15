import { http, HttpResponse } from "msw";
import {
  GroupInviteResponse,
  TribeCoachInviteResponse,
} from "../../src/js/models/invites.tsx";
import { Group } from "../../src/js/models/group";
import { Tribe } from "../../src/js/models/tribe";
import { ErrorDto } from "../../src/js/models/dto/errorDto.ts";
import { toScrumdappDate } from "../../src/js/utils/scrumdappDate";
import { groupData } from "./groupHandlers";
import { tribeData } from "./tribeHandler";

// This was slopped in less than 5 minutes, but it works.

const DAY = 24 * 60 * 60 * 1000;

/**
 * Invite passwords are intentionally not stored. All generated invites can be
 * accepted with this password, which keeps development/testing predictable.
 */
const TEST_INVITE_PASSWORD = "123";
const SEEDED_INVITES_PER_OWNER = 5;

/**
 * Tokens are deterministic and base64 encoded so an invite link can still be
 * resolved after a full page load. MSW keeps its data in memory per tab, so
 * random tokens would not be found when an invite link is opened in a new tab.
 *
 * Encoded format: TEST-<base64(test-group-<id>-invite-<sequence>)>
 */
const TOKEN_PREFIX = "TEST-";
const GROUP_TOKEN_PAYLOAD_REGEX = /^test-group-(\d+)-invite-(\d+)$/;
const TRIBE_TOKEN_PAYLOAD_REGEX = /^test-tribe-(\d+)-invite-(\d+)$/;

export const groupInviteData: Record<number, GroupInviteResponse[]> = {};
export const tribeInviteData: Record<number, TribeCoachInviteResponse[]> = {};

const nextGroupInviteSequence: Record<number, number> = {};
const nextTribeInviteSequence: Record<number, number> = {};

for (const group of groupData) {
  seedGroupInvites(group);
}

for (const tribe of tribeData) {
  seedTribeInvites(tribe);
}

function seedGroupInvites(group: Group) {
  groupInviteData[group.id] = [];
  nextGroupInviteSequence[group.id] = 0;

  for (let sequence = 1; sequence <= SEEDED_INVITES_PER_OWNER; sequence++) {
    appendGroupInvite(group.id, sequence, seededExpiresAt(sequence));
  }
}

function seedTribeInvites(tribe: Tribe) {
  tribeInviteData[tribe.id] = [];
  nextTribeInviteSequence[tribe.id] = 0;

  for (let sequence = 1; sequence <= SEEDED_INVITES_PER_OWNER; sequence++) {
    appendTribeCoachInvite(tribe.id, sequence, seededExpiresAt(sequence));
  }
}

/**
 * The first seeded invite is expired on purpose so both the active and expired
 * flows can be tested without relying on random data.
 */
function seededExpiresAt(sequence: number) {
  const offsetDays = sequence === 1 ? -1 : sequence;
  return toScrumdappDate(new Date(Date.now() + offsetDays * DAY));
}

function defaultExpiresAt(days = 7) {
  return toScrumdappDate(new Date(Date.now() + days * DAY));
}

function normalizeExpiresAt(value: unknown, fallbackDays = 7) {
  if (typeof value === "string") {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString();
    }
  }

  return defaultExpiresAt(fallbackDays);
}

function isExpired(invite: { expires_at: string }) {
  return new Date(invite.expires_at).getTime() <= Date.now();
}

function encodeInviteToken(payload: string) {
  return `${TOKEN_PREFIX}${btoa(payload)}`;
}

function decodeInviteToken(token: string) {
  if (!token.startsWith(TOKEN_PREFIX)) {
    return undefined;
  }

  try {
    return atob(token.slice(TOKEN_PREFIX.length));
  } catch {
    return undefined;
  }
}

function createGroupInvite(groupId: number, expiresAt: string) {
  const sequence = (nextGroupInviteSequence[groupId] ?? 0) + 1;
  return appendGroupInvite(groupId, sequence, expiresAt);
}

function appendGroupInvite(
  groupId: number,
  sequence: number,
  expiresAt: string,
) {
  const invite: GroupInviteResponse = {
    id: groupId * 1000 + sequence,
    group_id: groupId,
    token: encodeInviteToken(`test-group-${groupId}-invite-${sequence}`),
    expires_at: expiresAt,
    is_active: !isExpired({ expires_at: expiresAt }),
  };

  (groupInviteData[groupId] ??= []).push(invite);
  nextGroupInviteSequence[groupId] = Math.max(
    nextGroupInviteSequence[groupId] ?? 0,
    sequence,
  );

  return invite;
}

function createTribeCoachInvite(tribeId: number, expiresAt: string) {
  const sequence = (nextTribeInviteSequence[tribeId] ?? 0) + 1;
  return appendTribeCoachInvite(tribeId, sequence, expiresAt);
}

function appendTribeCoachInvite(
  tribeId: number,
  sequence: number,
  expiresAt: string,
) {
  const invite: TribeCoachInviteResponse = {
    id: tribeId * 1000 + sequence,
    tribe_id: tribeId,
    token: encodeInviteToken(`test-tribe-${tribeId}-invite-${sequence}`),
    expires_at: expiresAt,
    is_active: !isExpired({ expires_at: expiresAt }),
  };

  (tribeInviteData[tribeId] ??= []).push(invite);
  nextTribeInviteSequence[tribeId] = Math.max(
    nextTribeInviteSequence[tribeId] ?? 0,
    sequence,
  );

  return invite;
}

function resolveGroupInvite(groupId: number, token: string) {
  const invite = groupInviteData[groupId]?.find((it) => it.token === token);
  if (invite) {
    return invite;
  }

  const payload = decodeInviteToken(token);
  const match = payload ? GROUP_TOKEN_PAYLOAD_REGEX.exec(payload) : null;
  const sequence = match ? parseInt(match[2]) : 0;
  if (!match || parseInt(match[1]) !== groupId || sequence < 1) {
    return undefined;
  }

  // The link was generated in another tab/session. Recreate the invite from
  // the token so the link can still be opened here.
  return appendGroupInvite(groupId, sequence, defaultExpiresAt());
}

function resolveTribeInvite(tribeId: number, token: string) {
  const invite = tribeInviteData[tribeId]?.find((it) => it.token === token);
  if (invite) {
    return invite;
  }

  const payload = decodeInviteToken(token);
  const match = payload ? TRIBE_TOKEN_PAYLOAD_REGEX.exec(payload) : null;
  const sequence = match ? parseInt(match[2]) : 0;
  if (!match || parseInt(match[1]) !== tribeId || sequence < 1) {
    return undefined;
  }

  // The link was generated in another tab/session. Recreate the invite from
  // the token so the link can still be opened here.
  return appendTribeCoachInvite(tribeId, sequence, defaultExpiresAt());
}

function parseNumber(value: string | readonly string[] | undefined) {
  return parseInt(typeof value === "string" ? value : "-1");
}

async function readJsonBody<T extends object>(
  request: Request,
): Promise<Partial<T>> {
  try {
    return (await request.json()) as Partial<T>;
  } catch {
    return {};
  }
}

function errorResponse(status: number, code: string, key: string) {
  return HttpResponse.json(
    {
      status,
      code,
      titleTranslationKey: `errors.${key}.title`,
      descriptionTranslationKey: `errors.${key}.description`,
    } as ErrorDto,
    { status },
  );
}

const groupNotFound = () =>
  errorResponse(404, "GROUP_NOT_FOUND", "group.notFound");

const tribeNotFound = () =>
  errorResponse(404, "TRIBE_NOT_FOUND", "tribe.notFound");

const inviteNotFound = () =>
  errorResponse(404, "INVITE_NOT_FOUND", "invite.notFound");

const inviteExpired = () =>
  errorResponse(400, "INVITE_EXPIRED", "invite.expired");

const invitePasswordIncorrect = () =>
  errorResponse(400, "INVITE_PASSWORD_INCORRECT", "invite.passwordIncorrect");

export const inviteHandlers = [
  // Group invites
  http.post("/api/invites/groups/:groupId", async ({ request, params }) => {
    const groupId = parseNumber(params["groupId"]);
    if (!groupData.some((it) => it.id === groupId)) {
      return groupNotFound();
    }

    const body = await readJsonBody<{ expiresAt?: string; password?: string }>(
      request,
    );
    const invite = createGroupInvite(
      groupId,
      normalizeExpiresAt(body.expiresAt),
    );

    return HttpResponse.json(invite);
  }),
  http.get("/api/invites/groups/:groupId", ({ params }) => {
    const groupId = parseNumber(params["groupId"]);
    if (!groupData.some((it) => it.id === groupId)) {
      return groupNotFound();
    }

    return HttpResponse.json(groupInviteData[groupId] ?? []);
  }),
  http.delete("/api/invites/groups/:groupId", ({ request, params }) => {
    const groupId = parseNumber(params["groupId"]);
    if (!groupData.some((it) => it.id === groupId)) {
      return groupNotFound();
    }

    const inviteId = parseNumber(
      new URL(request.url).searchParams.get("inviteId") ?? undefined,
    );
    const invites = groupInviteData[groupId] ?? [];
    const inviteIndex = invites.findIndex((it) => it.id === inviteId);
    if (inviteIndex === -1) {
      return inviteNotFound();
    }

    invites.splice(inviteIndex, 1);
    return new HttpResponse(null, { status: 204 });
  }),
  http.get("/api/invites/groups/:groupId/accept/:token", ({ params }) => {
    const groupId = parseNumber(params["groupId"]);
    if (!groupData.some((it) => it.id === groupId)) {
      return groupNotFound();
    }

    const token = typeof params["token"] === "string" ? params["token"] : "";
    const invite = resolveGroupInvite(groupId, token);
    if (!invite) {
      return inviteNotFound();
    }

    if (!invite.is_active || isExpired(invite)) {
      return inviteExpired();
    }

    return HttpResponse.json(invite);
  }),
  http.post(
    "/api/invites/groups/:groupId/accept",
    async ({ request, params }) => {
      const groupId = parseNumber(params["groupId"]);
      if (!groupData.some((it) => it.id === groupId)) {
        return groupNotFound();
      }

      const body = await readJsonBody<{ token?: string; password?: string }>(
        request,
      );
      const invite = resolveGroupInvite(groupId, body.token ?? "");
      if (!invite) {
        return inviteNotFound();
      }

      if (!invite.is_active || isExpired(invite)) {
        return inviteExpired();
      }

      if (body.password !== TEST_INVITE_PASSWORD) {
        return invitePasswordIncorrect();
      }

      return new HttpResponse(null, { status: 204 });
    },
  ),

  // Tribe invites
  http.post("/api/invites/tribes/:tribeId", async ({ request, params }) => {
    const tribeId = parseNumber(params["tribeId"]);
    if (!tribeData.some((it) => it.id === tribeId)) {
      return tribeNotFound();
    }

    const body = await readJsonBody<{ expiresAt?: string; password?: string }>(
      request,
    );
    const invite = createTribeCoachInvite(
      tribeId,
      normalizeExpiresAt(body.expiresAt),
    );

    return HttpResponse.json(invite);
  }),
  http.get("/api/invites/tribes/:tribeId", ({ params }) => {
    const tribeId = parseNumber(params["tribeId"]);
    if (!tribeData.some((it) => it.id === tribeId)) {
      return tribeNotFound();
    }

    return HttpResponse.json(tribeInviteData[tribeId] ?? []);
  }),
  http.delete("/api/invites/tribes/:tribeId", ({ request, params }) => {
    const tribeId = parseNumber(params["tribeId"]);
    if (!tribeData.some((it) => it.id === tribeId)) {
      return tribeNotFound();
    }

    const inviteId = parseNumber(
      new URL(request.url).searchParams.get("inviteId") ?? undefined,
    );
    const invites = tribeInviteData[tribeId] ?? [];
    const inviteIndex = invites.findIndex((it) => it.id === inviteId);
    if (inviteIndex === -1) {
      return inviteNotFound();
    }

    invites.splice(inviteIndex, 1);
    return new HttpResponse(null, { status: 204 });
  }),
  http.get("/api/invites/tribes/:tribeId/accept/:token", ({ params }) => {
    const tribeId = parseNumber(params["tribeId"]);
    if (!tribeData.some((it) => it.id === tribeId)) {
      return tribeNotFound();
    }

    const token = typeof params["token"] === "string" ? params["token"] : "";
    const invite = resolveTribeInvite(tribeId, token);
    if (!invite) {
      return inviteNotFound();
    }

    if (!invite.is_active || isExpired(invite)) {
      return inviteExpired();
    }

    return HttpResponse.json(invite);
  }),
  http.post(
    "/api/invites/tribes/:tribeId/accept",
    async ({ request, params }) => {
      const tribeId = parseNumber(params["tribeId"]);
      if (!tribeData.some((it) => it.id === tribeId)) {
        return tribeNotFound();
      }

      const body = await readJsonBody<{ token?: string; password?: string }>(
        request,
      );
      const invite = resolveTribeInvite(tribeId, body.token ?? "");
      if (!invite) {
        return inviteNotFound();
      }

      if (!invite.is_active || isExpired(invite)) {
        return inviteExpired();
      }

      if (body.password !== TEST_INVITE_PASSWORD) {
        return invitePasswordIncorrect();
      }

      return new HttpResponse(null, { status: 204 });
    },
  ),
];
