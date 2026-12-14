import { GroupUserCreatedData, GroupUserRemovedData, GroupUserUpdatedData } from "../../../js/models/group";
import { jsonBodyConverter } from "../converters/jsonBodyConverter";
import {
  StompdappListener,
  stompdappSubscriberFactoryBuilder,
} from "../stompdappSubscriberFactory";
import { StompdappSubscriber } from "../stompdappSubscription";

export const createGroupSubscriptions = () => ({
  groupUserAdded: stompdappSubscriberFactoryBuilder(
    (groupId: number, cb: StompdappListener<GroupUserCreatedData>) =>
      new StompdappSubscriber(
        `/groups/${groupId}/users.added`,
        {},
        jsonBodyConverter(cb),
      ),
  ),

  groupUserUpdated: stompdappSubscriberFactoryBuilder(
    (groupId: number, cb: StompdappListener<GroupUserUpdatedData>) =>
      new StompdappSubscriber(
        `/groups/${groupId}/users.updated`,
        {},
        jsonBodyConverter(cb),
      ),
  ),

  groupUserRemoved: stompdappSubscriberFactoryBuilder(
    (groupId: number, cb: StompdappListener<GroupUserRemovedData>) =>
      new StompdappSubscriber(
        `/groups/${groupId}/users.removed`,
        {},
        jsonBodyConverter(cb),
      ),
  ),
});
