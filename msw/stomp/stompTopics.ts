import {
  GroupCheckpoint,
  GroupCheckpointSession,
} from "../../src/js/models/checkpoint";
import { GroupUser } from "../../src/js/models/group";
import { stompBroker } from "../handlers/wsHandler";

// Mirrors the topics in src/utility/stomp/subscriptions
export const stompTopics = {
  checkpointSessionCreated(session: GroupCheckpointSession) {
    stompBroker.publish(`/groups/${session.groupId}/session.created`, session);
  },
  checkpointUpdated(groupId: number, checkpoint: GroupCheckpoint) {
    stompBroker.publish(`/groups/${groupId}/checkpoint.updated`, checkpoint);
  },
  groupUserAdded(user: GroupUser) {
    stompBroker.publish(`/groups/${user.group_id}/users.added`, user);
  },
  groupUserUpdated(user: GroupUser) {
    stompBroker.publish(`/groups/${user.group_id}/users.updated`, user);
  },
  groupUserRemoved(user: GroupUser) {
    stompBroker.publish(`/groups/${user.group_id}/users.removed`, user);
  },
};
