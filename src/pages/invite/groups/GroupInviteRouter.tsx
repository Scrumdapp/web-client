import { useParams } from "react-router-dom";
import { ScrumdappApi } from "../../../js/hooks/api/scrumdappApi.ts";
import { LoadScreen } from "../../../components/generic/LoadScreen.tsx";
import { ErrorScreen } from "../../../components/generic/ErrorScreen.tsx";
import { useApi } from "../../../js/hooks/api/useApi.ts";
import { InGroup } from "./InGroup.tsx";
import AcceptGroupInvite from "./AcceptGroupInvite.tsx";

export function GroupInviteRouter() {
  const { groupId: unparsedGroupId, token: rawToken } = useParams();

  const token = rawToken ?? "";
  const inviteId = parseInt(unparsedGroupId!);

  const getGroupInvite = useApi(ScrumdappApi.getGroupInvite(), {
    fetchOnCreated: [inviteId, token],
  });
  const getUserGroups = useApi(ScrumdappApi.getGroups(), {
    fetchOnCreated: [],
  });

  if (getGroupInvite.loading || getUserGroups.loading) {
    return (
      <div className="app-container">
        <LoadScreen />
      </div>
    );
  }

  if (getGroupInvite.error) {
    return (
      <div className="app-container">
        <ErrorScreen error={getGroupInvite.error} />
      </div>
    );
  }

  if (getUserGroups.error) {
    return (
      <div className="app-container">
        <ErrorScreen error={getUserGroups.error} />
      </div>
    );
  }

  const group = getUserGroups.data!.find(
    (it) => it.id == getGroupInvite.data?.group_id,
  );
  if (group) {
    return <InGroup group={group} />;
  }

  return <AcceptGroupInvite invite={getGroupInvite.data!} />;
}
