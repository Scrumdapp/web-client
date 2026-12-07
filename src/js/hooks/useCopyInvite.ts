import useTempState from "./useTempState";
import { InviteResponse } from "../models/invites";
import { inviteLink } from "../utils/invite";

export function useCopyInvite() {
  const [copiedId, setCopiedId] = useTempState<number>(null);

  const copy = (invite: InviteResponse) => {
    navigator.clipboard.writeText(inviteLink(invite));
    setCopiedId(invite.id);
  };

  return { copy, isCopied: (invite: InviteResponse) => copiedId === invite.id };
}
