import useTempState from "./useTempState";
import { InviteResponse } from "../models/invites";
import { inviteLink } from "../utils/invite";

export function useCopyInvite<T extends InviteResponse>() {
  const [copiedId, setCopiedId] = useTempState<number>(null);
  const copy= (invite: T) => {
    const link = "tribe_id" in invite
        ? inviteLink("tribes", invite.tribe_id as number, invite.token)
        : "group_id" in invite
            ? inviteLink("groups", invite.group_id as number, invite.token)
            : null;

    if (!link) return;

    navigator.clipboard.writeText(link);
    setCopiedId(invite.id);
  };

  return { copy, isCopied: (invite: T) => copiedId === invite.id };
}
