import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { Group, PartialGroupUser } from "../../js/models/group";
import { useApi } from "../../js/hooks/api/useApi";
import { ScrumdappApi } from "../../js/hooks/api/scrumdappApi";
import { LoadScreen } from "../generic/LoadScreen";
import { ErrorScreen } from "../generic/ErrorScreen";
import { RemoveTribeGroupModal } from "../modals/tribes/RemoveTribeGroupModal";
import { useModalState } from "../../js/hooks/useModalState";
import AddUsersToTribeModal from "../modals/tribes/AddUsersToTribeModal";
import { DeleteGroupUserModal } from "../modals/DeleteGroupUserModal";
import TribeGroupListRow from "./TribeGroupListRow";

const TribeGroupList = ({
  tribeId,
  groups,
}: {
  tribeId: number;
  groups: Group[];
}) => {
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [userToRemove, setUserToRemove] = useState<PartialGroupUser | null>(
    null,
  );
  const removeGroupModalState = useModalState();
  const addUsersModalState = useModalState();
  const removeUserModalState = useModalState();
  const { t } = useTranslation();

  const getTribeUsersByGroup = useApi(ScrumdappApi.getTribeUsers(), {
    fetchOnCreated: [tribeId],
  });

  const openRemoveUserModal = useCallback(
    (user: PartialGroupUser) => {
      setUserToRemove(user);
      removeUserModalState.open();
    },
    [removeUserModalState.open],
  );

  const moveUser = () => {
    return true;
  };

  const openAddUsersModal = useCallback(
    (group: Group) => {
      setSelectedGroup(group);
      addUsersModalState.open();
    },
    [addUsersModalState.open],
  );

  const openRemoveGroupModal = useCallback(
    (group: Group) => {
      setSelectedGroup(group);
      removeGroupModalState.open();
    },
    [removeGroupModalState.open],
  );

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
            const groupUsers =
              tribeUsersByGroup.find((it) => it.group_id === group.id)?.users ??
              [];
            return group ? (
              <TribeGroupListRow
                key={group.id}
                group={group}
                groupUsers={groupUsers}
                openRemoveGroupModal={openRemoveGroupModal}
                moveUser={moveUser}
                deleteUser={openRemoveUserModal}
                openAddUsersModal={openAddUsersModal}
              />
            ) : null;
          })}
        </tbody>
      </table>
      {selectedGroup && removeGroupModalState.isOpen && (
        <RemoveTribeGroupModal
          state={removeGroupModalState}
          tribeId={tribeId}
          groupId={selectedGroup.id}
          groupName={selectedGroup.name}
        />
      )}
      {selectedGroup && addUsersModalState.isOpen && (
        <AddUsersToTribeModal
          state={addUsersModalState}
          group={selectedGroup}
        />
      )}
      {userToRemove && removeUserModalState.isOpen && (
        <DeleteGroupUserModal
          groupUser={userToRemove}
          state={removeUserModalState}
          onUserDeleted={() => {
            removeUserModalState.close();
            getTribeUsersByGroup.runCommand(tribeId).catch(() => {});
          }}
        />
      )}
    </>
  );
};

export default TribeGroupList;
