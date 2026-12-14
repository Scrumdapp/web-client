import { InviteResponse } from "../models/invites";

export const inviteLink = (invite: InviteResponse) =>
  `${window.location.origin}/invites/${invite.id}?token=${invite.token}`;
