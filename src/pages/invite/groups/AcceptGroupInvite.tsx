import { GroupInviteResponse } from "../../../js/models/invites.tsx";
import { useApi } from "../../../js/hooks/api/useApi.ts";
import { ScrumdappApi } from "../../../js/hooks/api/scrumdappApi.ts";
import { useNavigate } from "react-router-dom";
import AcceptInvitePage from "../AcceptInvitePage.tsx";

export default function AcceptGroupInvite({
  invite,
}: {
  invite: GroupInviteResponse
}) {
  const navigate = useNavigate();
  const acceptGroupInvite = useApi(ScrumdappApi.acceptGroupInvite());

  const handleSubmit = (password: string) => {
    acceptGroupInvite
      .runCommand(invite.group_id, invite.token, password)
      .then(() => navigate(`/groups/${invite.group_id}`));
  };

  return (
    <AcceptInvitePage
      inviteType="group"
      handleSubmit={handleSubmit}
      isLoading={acceptGroupInvite.loading}
      error={acceptGroupInvite.error}
    />
  )
}