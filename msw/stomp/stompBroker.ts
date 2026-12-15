import { ws } from "msw";
import type { WebSocketHandler } from "msw";
import {
  byteLength,
  parseFrames,
  serializeFrame,
  StompFrame,
} from "./stompFrame";

type WebSocketLink = ReturnType<typeof ws.link>;
type ConnectionListener = Parameters<WebSocketLink["addEventListener"]>[1];
type WebSocketClient = Parameters<ConnectionListener>[0]["client"];
type WebSocketData = Parameters<WebSocketClient["send"]>[0];

interface StompSession {
  client: WebSocketClient;
  connected: boolean;
  /** subscription id -> destination */
  subscriptions: Map<string, string>;
}

export interface StompBroker {
  /** The MSW handler, register it with `setupWorker` */
  handler: WebSocketHandler;
  /**
   * Sends a MESSAGE frame to every client subscribed to `destination`.
   * Objects are serialized as JSON.
   */
  publish(
    destination: string,
    body: unknown,
    headers?: Record<string, string>,
  ): void;
  /** Destinations that currently have at least one subscriber */
  activeDestinations(): string[];
}

let messageCounter = 0;

async function decodeData(data: WebSocketData): Promise<string> {
  if (typeof data === "string") return data;
  if (data instanceof Blob) return data.text();
  if (ArrayBuffer.isView(data)) return new TextDecoder().decode(data);
  return new TextDecoder().decode(new Uint8Array(data as ArrayBuffer));
}

/**
 * Creates a mock STOMP 1.2 broker on top of an MSW WebSocket link.
 * Supports CONNECT/STOMP, SUBSCRIBE, UNSUBSCRIBE, SEND, DISCONNECT and receipts.
 * Heart-beating is disabled (`heart-beat:0,0`).
 */
export function createStompBroker(
  url: string,
  options: {
    log?: boolean;
    /** Drops every connection on this interval (ms) to simulate network loss */
    disconnectInterval?: number;
    /** Random delay (ms) before each MESSAGE is delivered, as [min, max] */
    messageDelay?: [number, number];
  } = {},
): StompBroker {
  const link = ws.link(url);
  const sessions = new Set<StompSession>();

  const log = (...args: unknown[]) => {
    if (options.log) console.debug("[MSW STOMP]", ...args);
  };

  const send = (session: StompSession, frame: StompFrame) =>
    session.client.send(serializeFrame(frame));

  const sendError = (session: StompSession, message: string) => {
    send(session, {
      command: "ERROR",
      headers: { message, "content-type": "text/plain" },
      body: message,
    });
    session.client.close();
  };

  const handleFrame = (session: StompSession, frame: StompFrame) => {
    log("<<<", frame.command, frame.headers);

    if (
      !session.connected &&
      frame.command !== "CONNECT" &&
      frame.command !== "STOMP"
    ) {
      sendError(session, `Expected CONNECT frame but got ${frame.command}`);
      return;
    }

    switch (frame.command) {
      case "CONNECT":
      case "STOMP":
        session.connected = true;
        send(session, {
          command: "CONNECTED",
          headers: {
            version: "1.2",
            "heart-beat": "0,0",
            server: "msw-stomp/1.0",
            session: crypto.randomUUID(),
          },
          body: "",
        });
        break;

      case "SUBSCRIBE": {
        const { id, destination } = frame.headers;
        if (!id || !destination) {
          sendError(session, "SUBSCRIBE requires 'id' and 'destination'");
          return;
        }
        session.subscriptions.set(id, destination);
        break;
      }

      case "UNSUBSCRIBE":
        session.subscriptions.delete(frame.headers.id);
        break;

      case "SEND": {
        // Echo SEND frames to subscribers, like a simple broker would
        const { destination, ...rest } = frame.headers;
        if (!destination) {
          sendError(session, "SEND requires 'destination'");
          return;
        }
        delete rest["content-length"];
        delete rest["receipt"];
        publishRaw(destination, frame.body, rest);
        break;
      }

      case "DISCONNECT":
        break;

      case "ACK":
      case "NACK":
      case "BEGIN":
      case "COMMIT":
      case "ABORT":
        // No-ops for the mock
        break;

      default:
        sendError(session, `Unknown command ${frame.command}`);
        return;
    }

    if (frame.headers.receipt) {
      send(session, {
        command: "RECEIPT",
        headers: { "receipt-id": frame.headers.receipt },
        body: "",
      });
    }

    if (frame.command === "DISCONNECT") {
      session.connected = false;
      session.client.close();
    }
  };

  const randomDelay = () => {
    const [min, max] = options.messageDelay ?? [0, 0];
    return min + Math.random() * (max - min);
  };

  const publishRaw = (
    destination: string,
    body: string,
    headers: Record<string, string>,
  ) => {
    let delivered = 0;
    for (const session of sessions) {
      if (!session.connected) continue;
      for (const [subscriptionId, subDestination] of session.subscriptions) {
        if (subDestination !== destination) continue;
        const frame: StompFrame = {
          command: "MESSAGE",
          headers: {
            ...headers,
            destination,
            subscription: subscriptionId,
            "message-id": `msw-${++messageCounter}`,
            "content-length": byteLength(body).toString(),
          },
          body,
        };
        setTimeout(() => {
          // Skip if the client dropped or unsubscribed while the message was in flight
          if (!sessions.has(session) || !session.connected) return;
          if (session.subscriptions.get(subscriptionId) !== destination) return;
          send(session, frame);
        }, randomDelay());
        delivered++;
      }
    }
    log(">>>", destination, `(${delivered} subscriber(s))`, body);
  };

  const handler = link.addEventListener("connection", ({ client }) => {
    const session: StompSession = {
      client,
      connected: false,
      subscriptions: new Map(),
    };
    sessions.add(session);
    log("client connected", client.id);

    client.addEventListener("message", async (event) => {
      const data = await decodeData(event.data);
      for (const frame of parseFrames(data)) handleFrame(session, frame);
    });

    client.addEventListener("close", () => {
      sessions.delete(session);
      log("client disconnected", client.id);
    });
  });

  if (options.disconnectInterval) {
    setInterval(() => {
      if (sessions.size === 0) return;
      log(`dropping ${sessions.size} connection(s)`);
      // Close the socket without a DISCONNECT/ERROR frame, like a network drop
      for (const session of sessions) session.client.close();
    }, options.disconnectInterval);
  }

  return {
    handler,
    publish(destination, body, headers = {}) {
      const isString = typeof body === "string";
      publishRaw(destination, isString ? body : JSON.stringify(body), {
        "content-type": isString ? "text/plain" : "application/json",
        ...headers,
      });
    },
    activeDestinations() {
      const destinations = new Set<string>();
      for (const session of sessions) {
        for (const d of session.subscriptions.values()) destinations.add(d);
      }
      return [...destinations];
    },
  };
}
