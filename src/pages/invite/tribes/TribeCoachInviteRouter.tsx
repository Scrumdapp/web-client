import AcceptTribeCoachInvite from "./AcceptTribeCoachInvite.tsx";
import { useParams } from "react-router-dom";
import { useApi } from "../../../js/hooks/api/useApi.ts";
import { ScrumdappApi } from "../../../js/hooks/api/scrumdappApi.ts";
import { LoadScreen } from "../../../components/generic/LoadScreen.tsx";
import { ErrorScreen } from "../../../components/generic/ErrorScreen.tsx";
import { InTribe } from "./InTribe.tsx";

export function TribeCoachInviteRouter() {
  const { tribeId: unparsedTribeId, token: token } = useParams();
  const tribeId = parseInt(unparsedTribeId!);

  const getTribeInvite = useApi(ScrumdappApi.getTribeCoachInvite(), {
    fetchOnCreated: [tribeId, token!],
  });

  const getUserTribes = useApi(ScrumdappApi.getTribes(), {
    fetchOnCreated: [],
  });

  if (getTribeInvite.loading || getUserTribes.loading) {
    return (
      <div className="app-container">
        <LoadScreen />
      </div>
    );
  }

  if (getTribeInvite.error) {
    return (
      <div className="app-container">
        <ErrorScreen error={getTribeInvite.error} />
      </div>
    );
  }

  if (getUserTribes.error) {
    return (
      <div className="app-container">
        <ErrorScreen error={getUserTribes.error} />
      </div>
    );
  }

  const tribe = getUserTribes.data!.find(
    (it) => it.id == getTribeInvite.data?.tribe_id,
  );
  if (tribe) {
    return <InTribe tribe={tribe} />;
  }

  return <AcceptTribeCoachInvite invite={getTribeInvite.data!} />;
}
