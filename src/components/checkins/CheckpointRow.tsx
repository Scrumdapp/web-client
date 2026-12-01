import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { SessionCheckpointRow } from "./checkpointUserMapper";
import {
  getAttendanceColor,
  getAttendanceLabelKey,
  getStarsColor,
} from "../../js/utils/colorUtils";
import Stars from "./checkpointcomponents/Stars";
import { useTranslation } from "react-i18next";
import { faEye, faPencil } from "@fortawesome/free-solid-svg-icons";
import { useModalState } from "../../js/hooks/useModalState";
import EditCheckpointModal from "../modals/EditCheckpointModal";
import ReadOnlyCheckpointModal from "../modals/ReadOnlyCheckpointModal";
import { useGroup } from "../../js/context/group/useGroup";
import { useEditableApiData } from "../../utility/hooks/useEditableApiData.ts";
import { GroupCheckpoint } from "../../js/models/checkpoint.ts";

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
      <td className="p-2 text-left name-field border-r border-t border-dotted border-current! max-h-14">
        {checkpoint.first_name} {checkpoint.last_name}
      </td>
      <td className="text-left p-2 border-t border-dotted border-current">
        <div className={getAttendanceColor(checkpoint.presence)}>
          {t(getAttendanceLabelKey(checkpoint.presence))}
        </div>
      </td>
      <td className="p-2 border-t border-dotted border-current">
        <div
          className={`flex justify-center checkpoints-center ${getStarsColor(checkpoint.stars)}`}
        >
          <Stars amount={checkpoint.stars} />
        </div>
      </td>
      <td className="p-2 break-words border-t border-dotted hidden lg:table-cell">
        <p className="break-words line-clamp-2">{checkpoint.comment}</p>
      </td>
      <td className="p-2 break-words border-t border-dotted hidden lg:table-cell">
        <p className="break-words line-clamp-2">{checkpoint.impediment}</p>
      </td>
      <td className="py-2 border-t border-dotted">
        <div className="horizontal">
          <button
            className="btn p-1 md:p-2 border aspect-square ml-auto mr-1 mt-0"
            onClick={() => viewModal.open()}
          >
            <FontAwesomeIcon icon={faEye} className="icon text-blue" />
          </button>
          {canEdit && (
            <button
              className="btn p-1 md:p-2 border aspect-square mr-1 mt-0"
              onClick={() => editModal.open()}
            >
              <FontAwesomeIcon icon={faPencil} className="icon text-blue" />
            </button>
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
