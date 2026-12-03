import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Group } from "../../js/models/group";
import { useApi } from "../../js/hooks/api/useApi";
import { ScrumdappApi } from "../../js/hooks/api/scrumdappApi";
import { LoadScreen } from "../generic/LoadScreen";
import { ErrorScreen } from "../generic/ErrorScreen";
import TribeGroupListRow from "./TribeGroupListRow";

const TribeGroupList = ({
  tribeId,
  groups,
}: {
  tribeId: number;
  groups: Group[];
}) => {
  const { t } = useTranslation();

  const getTribeUsersByGroup = useApi(ScrumdappApi.getTribeUsers(), {
    fetchOnCreated: [tribeId],
  });

  const moveUser = () => {
    return true;
  };

  const onUserDeleted = useCallback(() => {
    getTribeUsersByGroup.runCommand(tribeId).catch(() => {});
  }, [getTribeUsersByGroup, tribeId]);

  const tribeUsersByGroup = getTribeUsersByGroup.data ?? [];

  if (getTribeUsersByGroup.error)
    return <ErrorScreen error={getTribeUsersByGroup.error} />;

  if (getTribeUsersByGroup.loading || getTribeUsersByGroup.data == null)
    return <LoadScreen />;

  return (
    <>
      <table className="table-fixed w-full">
        <thead>
          <tr className="h-12">
            <th className="w-2/3 sm:w-1/3 p-1 md:p-2 text-left">
              {t("tribes.groups.list.group")}
            </th>
            <th className="w-1/3 sm:w-2/3 p-1 md:p-2 text-left border-l border-l-bg4 border-dotted truncate">
              {t("tribes.groups.list.users")}
            </th>
          </tr>
        </thead>
        <tbody>
          {groups.map((group) => {
            const tribeUsers =
              tribeUsersByGroup.find((it) => it.group_id === group.id)?.users ??
              [];
            return group ? (
              <TribeGroupListRow
                key={group.id}
                tribeId={tribeId}
                group={group}
                tribeUsers={tribeUsers}
                moveUser={moveUser}
                onUserDeleted={onUserDeleted}
              />
            ) : null;
          })}
        </tbody>
      </table>
    </>
  );
};

export default TribeGroupList;
