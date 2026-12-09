import { memo, useState } from "react";
import { PartialGroupUser } from "../../js/models/group";
import { TribeGroup, TribeUser } from "../../js/models/tribe";
import { useTranslation } from "react-i18next";
import { cn } from "../../js/utils/tw";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRightArrowLeft,
  faChevronDown,
  faExternalLink,
  faPlus,
  faTrashCan,
} from "@fortawesome/free-solid-svg-icons";
import { Collapse } from "../generic/Collapse";
import ActionButton from "../generic/buttons/ActionButton";
import IconButton from "../generic/buttons/IconButton";
import { useModalState } from "../../js/hooks/useModalState";
import { RemoveTribeGroupModal } from "../modals/tribes/RemoveTribeGroupModal";
import AddUsersToTribeModal from "../modals/tribes/AddUsersToTribeModal";
import { DeleteGroupUserModal } from "../modals/DeleteGroupUserModal";
import MoveTribeUserModal from "../modals/tribes/MoveTribeUserModal";

const TribeGroupListUserRow = memo(function TribeGroupListUserRow({
  tribeId,
  user,
  groups,
  isLast = false,
  onChanged,
}: {
  tribeId: number;
  user: PartialGroupUser;
  groups: TribeGroup[];
  isLast?: boolean;
  onChanged: () => void;
}) {
  const removeUserModalState = useModalState();
  const moveUserModalState = useModalState();

  const { t } = useTranslation();
  const fullName = `${user.first_name} ${user.last_name}`;
  return (
    <>
      <li
        className={cn(
          "flex items-center justify-between py-2",
          isLast ? "" : "border-b border-b-fg4",
        )}
      >
        <span>{fullName}</span>
        <div className="flex items-center gap-2">
          <IconButton
            ariaLabel={t("a11y.users.move", { name: fullName })}
            icon={faArrowRightArrowLeft}
            onClick={() => moveUserModalState.open()}
            iconClassName="text-yellow"
          />
          <IconButton
            ariaLabel={t("a11y.users.delete", { name: fullName })}
            icon={faTrashCan}
            onClick={() => removeUserModalState.open()}
            iconClassName="text-red"
          />
        </div>
      </li>
      <DeleteGroupUserModal
        groupUser={user}
        state={removeUserModalState}
        onUserDeleted={() => {
          removeUserModalState.close();
          onChanged();
        }}
      />
      {moveUserModalState.isOpen && (
        <MoveTribeUserModal
          state={moveUserModalState}
          tribeId={tribeId}
          groups={groups}
          groupUser={user}
          onUserMoved={onChanged}
        />
      )}
    </>
  );
});

export default memo(function TribeGroupListRow({
  tribeId,
  group,
  groups,
  tribeUsers,
  onGroupChanged,
}: {
  tribeId: number;
  group: TribeGroup;
  groups: TribeGroup[];
  tribeUsers: TribeUser[];
  onGroupChanged: () => void;
}) {
  const { t } = useTranslation();
  const removeGroupModalState = useModalState();
  const addUsersModalState = useModalState();

  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      <tr
        onClick={() => setIsExpanded((prev) => !prev)}
        className={cn(
          "align-center h-15 hover:bg-bg cursor-pointer transition-colors duration-300 ",
          isExpanded && "bg-bg",
        )}
      >
        <td className="p-2 border-r border-t border-dotted border-bg4">
          <Link
            to={`/groups/${group.id}`}
            onClick={(e) => e.stopPropagation()}
            target="_blank"
            className="w-fit flex gap-2 items-center border-b border-b-transparent border-dotted hover:border-b-fg2 transition-colors duration-100"
          >
            {group.name}
            <FontAwesomeIcon
              icon={faExternalLink}
              className="icon text-blue text-xs"
            />
          </Link>
        </td>
        <td className=" p-2 border-t border-dotted border-bg4">
          <div className="py-auto h-full flex items-center justify-between">
            {t("generic.userCount", {
              count: tribeUsers.length,
            })}

            <FontAwesomeIcon
              icon={faChevronDown}
              className={cn(
                "icon transition-all",
                isExpanded ? "rotate-180" : "",
              )}
            />
          </div>
        </td>
      </tr>
      <tr>
        <td colSpan={3} className="p-0">
          <Collapse open={isExpanded}>
            <div className="bg-bg pt-2 p-4 mb-4 rounded-b-md">
              <div className="flex items-center justify-between py-2">
                <h4>{t("groupManagement.list.users")}</h4>
                <ActionButton
                  labelTranslationKey="actions.addMembers"
                  icon={faPlus}
                  onClick={() => {
                    addUsersModalState.open();
                  }}
                />
              </div>
              <ul>
                {tribeUsers.map((user, idx) => (
                  <TribeGroupListUserRow
                    key={user.user_id}
                    tribeId={tribeId}
                    groups={groups}
                    isLast={idx === tribeUsers.length - 1}
                    user={{ ...user, group_id: group.id }}
                    onChanged={onGroupChanged}
                  />
                ))}
              </ul>
              <div className="w-full flex items-center justify-center">
                <IconButton
                  icon={faTrashCan}
                  labelTranslationKey="actions.removeGroupFromTribe"
                  onClick={() => removeGroupModalState.open()}
                  className="text-red"
                />
              </div>
            </div>
          </Collapse>
        </td>
      </tr>
      {removeGroupModalState.isOpen && (
        <RemoveTribeGroupModal
          state={removeGroupModalState}
          tribeId={tribeId}
          groupId={group.id}
          groupName={group.name}
          onRemoved={onGroupChanged}
        />
      )}
      {addUsersModalState.isOpen && (
        <AddUsersToTribeModal state={addUsersModalState} group={group} />
      )}
    </>
  );
});
