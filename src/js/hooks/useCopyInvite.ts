import useTempState from "./useTempState";
import { GroupInviteResponse } from "../models/invites";
import { inviteLink } from "../utils/invite";

export function useCopyInvite() {
  const [copiedId, setCopiedId] = useTempState<number>(null);

  const copy = (invite: GroupInviteResponse) => {
    navigator.clipboard.writeText(inviteLink(invite));
    setCopiedId(invite.id);
  };

  return { copy, isCopied: (invite: GroupInviteResponse) => copiedId === invite.id };
}
