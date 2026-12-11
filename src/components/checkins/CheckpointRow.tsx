import { SessionCheckpointRow } from "./checkpointUserMapper";
import {
  getAttendanceLabelKey,
  getStarsColor,
} from "../../js/utils/colorUtils";
import { useTranslation } from "react-i18next";
import { faEye, faPencil, faStar } from "@fortawesome/free-solid-svg-icons";
import { useModalState } from "../../js/hooks/useModalState";
import EditCheckpointModal from "../modals/EditCheckpointModal";
import ReadOnlyCheckpointModal from "../modals/ReadOnlyCheckpointModal";
import { useGroup } from "../../js/context/group/useGroup";
import { useEditableApiData } from "../../utility/hooks/useEditableApiData.ts";
import { GroupCheckpoint } from "../../js/models/checkpoint.ts";
import IconButton from "../generic/buttons/IconButton.tsx";
import { AttendanceCircle } from "../generic/AttendanceComponent.tsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export function CheckpointRow({
  checkpoint: propsCheckpoint,
  canEdit,
}: {
  checkpoint: SessionCheckpointRow;
  canEdit: boolean;
}) {
  const { t } = useTranslation();
  const group = useGroup();
  const [checkpoint, setCheckpoint] = useEditableApiData(propsCheckpoint);

  const editModal = useModalState();
  const viewModal = useModalState();

  const onSaved = (cp: GroupCheckpoint) => {
    setCheckpoint({
      ...cp,
      first_name: propsCheckpoint.first_name,
      last_name: propsCheckpoint.last_name,
    });
  };

  return (
    <tr className="align-top">
      <th
        scope="row"
        className="p-2 text-left name-field border-r border-t border-dotted max-h-14"
      >
        <div className="flex flex-col gap-1">
          <span>
            {checkpoint.first_name} {checkpoint.last_name}
          </span>
          <div className="flex gap-2 items-center font-normal text-fg3 text-sm">
            <AttendanceCircle value={checkpoint.presence} />
            {t(getAttendanceLabelKey(checkpoint.presence))}
          </div>
        </div>
      </th>
      <td className="p-2 text-center border-t border-dotted">
        {checkpoint.stars ? (
          <div
            className={`flex justify-center items-center gap-1 checkpoints-center `}
          >
            <FontAwesomeIcon
              icon={faStar}
              className={getStarsColor(checkpoint.stars)}
            />
            <span>{(checkpoint.stars / 2).toFixed(1)}</span>
          </div>
        ) : (
          <span className="text-gray">---</span>
        )}
      </td>
      <td className="p-2 break-words border-t border-dotted hidden sm:table-cell">
        <p className="break-words line-clamp-2">{checkpoint.comment}</p>
      </td>
      <td className="p-2 break-words border-t border-dotted hidden lg:table-cell">
        <p className="break-words line-clamp-2">{checkpoint.impediment}</p>
      </td>
      <td className="py-2 border-t border-dotted">
        <div className="horizontal gap-2">
          <IconButton
            onClick={viewModal.open}
            ariaLabel={t("a11y.checkpoint.view", {
              name: `${checkpoint.first_name} ${checkpoint.last_name}`,
            })}
            icon={faEye}
            iconClassName="text-blue"
            className="ml-auto"
          />
          {canEdit && (
            <IconButton
              onClick={editModal.open}
              ariaLabel={t("a11y.checkpoint.edit", {
                name: `${checkpoint.first_name} ${checkpoint.last_name}`,
              })}
              icon={faPencil}
              iconClassName="text-blue"
            />
          )}
        </div>

        {/* Putting inside of here to avoid the browser moving the elements around */}
        <EditCheckpointModal
          state={editModal}
          checkpoint={checkpoint}
          groupId={group.id}
          onSaved={onSaved}
        />
        <ReadOnlyCheckpointModal state={viewModal} checkpoint={checkpoint} />
      </td>
    </tr>
  );
}
