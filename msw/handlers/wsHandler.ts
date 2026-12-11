import { WebConfig } from "../../src/config";
import { createStompBroker } from "../stomp/stompBroker";

export const stompBroker = createStompBroker(WebConfig.wsEndpoint, {
  log: import.meta.env.VITE_MSW_STOMP_LOG === "TRUE",
});

// Allows triggering events by hand from the devtools console, e.g.
// __mswStomp.publish("/groups/1/users.added", { ... })
(globalThis as { __mswStomp?: typeof stompBroker }).__mswStomp = stompBroker;

export const wsHandlers = [stompBroker.handler];
