import {
  GroupCheckpoint,
  GroupCheckpointSession,
} from "../../../js/models/checkpoint";
import { jsonBodyConverter } from "../converters/jsonBodyConverter";
import {
  StompdappListener,
  stompdappSubscriberFactoryBuilder,
} from "../stompdappSubscriberFactory";
import { StompdappSubscriber } from "../stompdappSubscription";

export const createCheckpointSubscriptions = () => ({
  checkpointSessionCreated: stompdappSubscriberFactoryBuilder(
    (groupId: number, cb: StompdappListener<GroupCheckpointSession>) =>
      new StompdappSubscriber(
        `/groups/${groupId}/session.created`,
        {},
        jsonBodyConverter(cb),
      ),
  ),
  checkpointUpdated: stompdappSubscriberFactoryBuilder(
    (sessionId: number, cb: StompdappListener<GroupCheckpoint>) =>
      new StompdappSubscriber(
        `/sessions/${sessionId}/checkpoint.updated`,
        {},
        jsonBodyConverter(cb),
      ),
  ),
});
