import { setupWorker } from "msw/browser";
import { userHandlers } from "./handlers/userHandlers.ts";
import { groupUserHandler } from "./handlers/groupUserHandler.ts";
import { groupHandlers } from "./handlers/groupHandlers.ts";
import { tribeHandlers } from "./handlers/tribeHandler.ts";
import {
  checkpointNamesHandlers,
  groupCheckpointHandlers,
} from "./handlers/groupCheckpointHandlers.ts";
import { userCookieHandler } from "./handlers/userCookieHandler.ts";
import { inviteHandlers } from "./handlers/inviteHandlers.ts";
import { trendsHandlers } from "./handlers/trendsHandlers.ts";
import { tribeCheckpointHandlers } from "./handlers/tribeCheckpointHandler.ts";
import { wsHandlers } from "./handlers/wsHandler.ts";

export const worker = setupWorker(
  ...userHandlers,
  ...groupHandlers,
  ...groupUserHandler,
  ...checkpointNamesHandlers,
  ...groupCheckpointHandlers,
  ...userCookieHandler,
  ...inviteHandlers,
  ...trendsHandlers,
  ...tribeHandlers,
  ...tribeCheckpointHandlers,
  ...wsHandlers,
);
