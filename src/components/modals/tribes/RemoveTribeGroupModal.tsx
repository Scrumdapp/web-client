import { ModalState } from "../../../js/hooks/useModalState";
import Modal from "../../generic/modal/Modal";
import ModalHeadText from "../../generic/modal/components/ModalHeadText";
import ModalActionRow from "../../generic/modal/components/ModalActionRow";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan } from "@fortawesome/free-solid-svg-icons";
import ModalCancelButton from "../../generic/modal/components/ModalCancelButton";
import { useTranslation } from "react-i18next";
import { useApi } from "../../../js/hooks/api/useApi";
import { ScrumdappApi } from "../../../js/hooks/api/scrumdappApi";
import { ApiErrorMessage } from "../../generic/FieldApiErrorMessage";

export function RemoveTribeGroupModal({
  state,
  tribeId,
  groupId,
  groupName,
  onRemoved,
}: {
  state: ModalState;
  tribeId: number;
  groupId: number;
  groupName: string;
  onRemoved: () => void;
}) {
  const removeGroupFromTribe = useApi(ScrumdappApi.removeGroupFromTribe());

  const { t } = useTranslation();

  const removeGroup = () => {
    removeGroupFromTribe.runCommand(tribeId, groupId).then(() => {
      state.close();
      onRemoved();
    });
  };

  return (
    <Modal state={state}>
      <ModalHeadText>
        {t("groupManagement.remove.header", { groupName: groupName })}
      </ModalHeadText>
      <p className="mb-4">
        {t("groupManagement.remove.description", {
          groupName: groupName,
        })}
      </p>
      <ApiErrorMessage error={removeGroupFromTribe.error} />

      <ModalActionRow>
        <ModalCancelButton />
        <button
          className="btn btn-red border"
          onClick={removeGroup}
          disabled={removeGroupFromTribe.loading}
        >
          <FontAwesomeIcon icon={faTrashCan} />
          {t("actions.remove")}
        </button>
      </ModalActionRow>
    </Modal>
  );
}
