import {
  GroupCheckpoint,
  GroupCheckpointCreatedEvent,
} from "../../../js/models/checkpoint";
import { jsonBodyConverter } from "../converters/jsonBodyConverter";
import {
  StompdappListener,
  stompdappSubscriberFactoryBuilder,
} from "../stompdappSubscriberFactory";
import { StompdappSubscriber } from "../stompdappSubscription";

export const createCheckpointSubscriptions = () => ({
  checkpointSessionCreated: stompdappSubscriberFactoryBuilder(
    (groupId: number, cb: StompdappListener<GroupCheckpointCreatedEvent>) =>
      new StompdappSubscriber(
        `/groups/${groupId}/session.created`,
        {},
        jsonBodyConverter(cb),
      ),
  ),
  checkpointUpdated: stompdappSubscriberFactoryBuilder(
    (groupId: number, cb: StompdappListener<GroupCheckpoint>) =>
      new StompdappSubscriber(
        `/groups/${groupId}/checkpoint.updated`,
        {},
        jsonBodyConverter(cb),
      ),
  ),
});
