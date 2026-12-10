import { GroupInviteResponse } from "../models/invites";

export const inviteLink = (invite: GroupInviteResponse) =>
  `${window.location.origin}/invites/groups/${invite.group_id}/accept/${invite.token}`;
