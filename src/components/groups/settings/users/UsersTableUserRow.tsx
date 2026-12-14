import { GroupUser } from "../../../../js/models/group";
import { faPencil, faTrashCan } from "@fortawesome/free-solid-svg-icons";
import { useModalState } from "../../../../js/hooks/useModalState";
import { UpdateGroupUserModal } from "../../../modals/UpdateUserModal";
import { useTranslation } from "react-i18next";
import { DeleteGroupUserModal } from "../../../modals/DeleteGroupUserModal";
import { hasRole, Role } from "../../../../js/utils/userPermissions";
import { useUser } from "../../../../js/context/user/useUser";
import IconButton from "../../../generic/buttons/IconButton";

export function UsersTableUserRow({
  groupUser,
  onUpdated = () => {},
}: {
  groupUser: GroupUser;
  onUpdated?: () => void;
}) {
  const user = useUser();
  const { t } = useTranslation();
  const updateState = useModalState();
  const deleteState = useModalState();

  return (
    <tr>
      <th
        scope="row"
        className="p-2 border-r border-t border-dotted text-left border-bg4"
      >
        {groupUser.first_name} {groupUser.last_name}
      </th>
      <td className="p-2 border-t border-dotted">
        {t(
          groupUser.is_ghost
            ? "settings.users.ghost.hidden"
            : "settings.users.ghost.visible",
        )}
      </td>
      <td className="flex justify-end gap-1 p-2 border-t border-dotted border-bg4">
        <IconButton
          onClick={updateState.open}
          ariaLabel={t("a11y.users.edit", {
            name: `${groupUser.first_name} ${groupUser.last_name}`,
          })}
          icon={faPencil}
          iconClassName="text-blue"
        />
        <UpdateGroupUserModal
          user={groupUser}
          state={updateState}
          onSaved={() => {
            updateState.close();
            onUpdated();
          }}
        />
        {hasRole(user, Role.Coach) && user.id != groupUser.user_id && (
          <>
            <IconButton
              onClick={deleteState.open}
              ariaLabel={t("a11y.users.delete", {
                name: `${groupUser.first_name} ${groupUser.last_name}`,
              })}
              icon={faTrashCan}
              iconClassName="text-red"
            />
            <DeleteGroupUserModal
              groupUser={groupUser}
              state={deleteState}
              onUserDeleted={() => {
                onUpdated();
              }}
            />
          </>
        )}
      </td>
    </tr>
  );
}
