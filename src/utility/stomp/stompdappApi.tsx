import { createCheckpointSubscriptions } from "./subscriptions/checkpointSubscriptions";
import { createGroupSubscriptions } from "./subscriptions/groupSubscriptions";

export const StompdappApi = {
  ...createCheckpointSubscriptions(),
  ...createGroupSubscriptions(),
};
