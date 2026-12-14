import {
  GroupCheckpoint,
  GroupCheckpointCreatedEvent,
  GroupCheckpointSession,
} from "../../src/js/models/checkpoint";
import { GroupUser } from "../../src/js/models/group";
import { stompBroker } from "../handlers/wsHandler";

// Mirrors the topics in src/utility/stomp/subscriptions
export const stompTopics = {
  checkpointSessionCreated(session: GroupCheckpointSession) {
    const event: GroupCheckpointCreatedEvent = {
      id: session.id,
      start_time: session.startTime,
      name: session.name,
      duration: session.duration,
      groupId: session.groupId,
      ownerId: session.ownerId,
    };
    stompBroker.publish(`/groups/${session.groupId}/session.created`, event);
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
