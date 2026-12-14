import { WebConfig } from "../../src/config";
import { createStompBroker } from "../stomp/stompBroker";

export const stompBroker = createStompBroker(WebConfig.wsEndpoint, {
  log: import.meta.env.VITE_MSW_STOMP_LOG === "TRUE",
  // Drop all connections every 60 seconds to exercise reconnect handling
  disconnectInterval: 60_000,
  // Random latency per message, so updates don't arrive instantly
  messageDelay: [50, 400],
});

// Allows triggering events by hand from the devtools console, e.g.
// __mswStomp.publish("/groups/1/users.added", { ... })
(globalThis as { __mswStomp?: typeof stompBroker }).__mswStomp = stompBroker;

export const wsHandlers = [stompBroker.handler];
