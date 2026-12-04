import { useId, useState } from "react";
import { useTranslation } from "react-i18next";
import Modal from "../generic/modal/Modal.tsx";
import ModalHeadText from "../generic/modal/components/ModalHeadText.tsx";
import { AttendanceDropDownMenu } from "../checkins/checkpointcomponents/AttendanceDropDownMenu.tsx";
import {
  FieldApiErrorMessage,
  hasFieldError,
} from "../generic/FieldApiErrorMessage.tsx";
import { TextField } from "../generic/TextField.tsx";
import { StarsInputField } from "../checkins/checkpointcomponents/StarsInputField.tsx";
import ModalActionRow from "../generic/modal/components/ModalActionRow.tsx";
import ModalCancelButton from "../generic/modal/components/ModalCancelButton.tsx";
import { ModalState } from "../../js/hooks/useModalState.ts";
import { ScrumdappApi } from "../../js/hooks/api/scrumdappApi.ts";
import { useApi } from "../../js/hooks/api/useApi.ts";
import {
  GroupCheckpoint,
  SessionCheckpointRow,
} from "../../js/models/checkpoint.ts";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faSpinner } from "@fortawesome/free-solid-svg-icons";

const updateCheckpointProcessor = ScrumdappApi.updateGroupCheckpoint();

type EditCheckpointModalProps = {
  state: ModalState;
  groupId: number;
  checkpoint: SessionCheckpointRow;
  onSaved?: (checkpoint: GroupCheckpoint) => void;
};

export default function EditCheckpointModal({
  state,
  groupId,
  checkpoint,
  onSaved,
}: EditCheckpointModalProps) {
  const { t } = useTranslation();
  const starsLabelId = useId();
  const presenceErrorId = useId();
  const starsErrorId = useId();
  const { runCommand, loading, error } = useApi(updateCheckpointProcessor);
  const hasPresenceError = hasFieldError(error?.errors, "presence");
  const hasStarsError = hasFieldError(error?.errors, "stars");

  const [presence, setPresence] = useState<string | null>(
    checkpoint.presence ?? null,
  );
  const [stars, setStars] = useState<number | null>(checkpoint.stars ?? null);
  const [notes, setNotes] = useState(checkpoint.comment ?? "");
  const [obstacle, setObstacle] = useState(checkpoint.impediment ?? "");

  const handleApply = () => {
    if (!checkpoint) return;
    runCommand(groupId, {
      userId: checkpoint.groupUser,
      sessionId: checkpoint.sessionId,
      presence,
      stars,
      comment: notes,
      impediment: obstacle,
    })
      .then((data) => {
        onSaved?.(data);
        state.close();
      })
      .catch((e) => {
        console.error(e);
      });
  };

  const userName = `${checkpoint.first_name} ${checkpoint.last_name}`;

  return (
    <Modal state={state} backgroundClickClose={false}>
      <div className="space-y-5">
        <ModalHeadText>
          {t("checkpoint.modalHeader", { name: userName })}
        </ModalHeadText>
        <div className="flex flex-col space-y-2 w-full">
          <AttendanceDropDownMenu
            label={t("checkpoint.attendance")}
            value={presence}
            onChange={setPresence}
            invalid={hasPresenceError}
            describedBy={hasPresenceError ? presenceErrorId : undefined}
          />
          <FieldApiErrorMessage
            errors={error?.errors ?? null}
            field="presence"
            id={presenceErrorId}
          />

          <label id={starsLabelId}>{t("checkpoint.stars")}</label>
          <StarsInputField
            value={stars}
            onChange={setStars}
            labelId={starsLabelId}
            describedBy={hasStarsError ? starsErrorId : undefined}
            invalid={hasStarsError}
          />
          <FieldApiErrorMessage
            errors={error?.errors ?? null}
            field="stars"
            id={starsErrorId}
          />

          <TextField
            label={t("checkpoint.notes")}
            field="comment"
            errors={error?.errors ?? null}
            placeholder={t("checkpoint.notes")}
            value={notes}
            maxLength={2000}
            onChange={(e) => setNotes(e.target.value)}
          />

          <TextField
            label={t("checkpoint.obstacle")}
            field="impediment"
            errors={error?.errors ?? null}
            placeholder={t("checkpoint.obstacle")}
            value={obstacle}
            maxLength={2000}
            onChange={(e) => setObstacle(e.target.value)}
          />
        </div>
        <ModalActionRow>
          <ModalCancelButton />
          <button
            className="btn border btn-secondary"
            onClick={handleApply}
            type="button"
            disabled={loading}
          >
            <FontAwesomeIcon
              icon={loading ? faSpinner : faCheck}
              spin={loading}
            />
            {loading ? t("actions.saving") : t("actions.apply")}
          </button>
        </ModalActionRow>
      </div>
    </Modal>
  );
}
