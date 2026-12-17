import { TribeCoachInviteResponse } from "../../../js/models/invites.tsx";
import AcceptInvitePage from "../AcceptInvitePage.tsx";
import { useApi } from "../../../js/hooks/api/useApi.ts";
import { ScrumdappApi } from "../../../js/hooks/api/scrumdappApi.ts";
import { useNavigate } from "react-router-dom";

export default function AcceptTribeCoachInvite({
  invite,
}: {
  invite: TribeCoachInviteResponse;
}) {
  const navigate = useNavigate();
  const acceptTribeInvite = useApi(ScrumdappApi.acceptTribeCoachInvite());

  const handleSubmit = (password: string) => {
    acceptTribeInvite
      .runCommand(invite.tribe_id, invite.token, password)
      .then(() => navigate(`/tribes/${invite.tribe_id}`));
  };
  return (
    <AcceptInvitePage
      inviteType="tribe"
      handleSubmit={handleSubmit}
      isLoading={acceptTribeInvite.loading}
      error={acceptTribeInvite.error}
    />
  );
}
