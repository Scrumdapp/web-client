import { createCheckpointSubscriptions } from "./subscriptions/checkpointSubscriptions";
import { createGroupSubscriptions } from "./subscriptions/groupSubscriptions";

export interface Test {
  userId: number;
}

export const StompdappApi = {
  ...createCheckpointSubscriptions(),
  ...createGroupSubscriptions(),
};
