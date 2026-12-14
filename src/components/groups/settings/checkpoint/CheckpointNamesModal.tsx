import Modal from "../../../generic/modal/Modal.tsx";
import ModalHeadText from "../../../generic/modal/components/ModalHeadText.tsx";
import { useTranslation } from "react-i18next";
import CheckpointNamesField, {
  CHECKPOINT_NAME_REGEX,
} from "./CheckpointNamesField.tsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useModalState } from "../../../../js/hooks/useModalState.ts";
import { useState } from "react";
import { faCheck, faPlus } from "@fortawesome/free-solid-svg-icons";
import ModalActionRow from "../../../generic/modal/components/ModalActionRow.tsx";
import ModalCancelButton from "../../../generic/modal/components/ModalCancelButton.tsx";
import { useApi } from "../../../../js/hooks/api/useApi.ts";
import { ScrumdappApi } from "../../../../js/hooks/api/scrumdappApi.ts";
import { useGroup } from "../../../../js/context/group/useGroup.ts";
import { ErrorScreen } from "../../../generic/ErrorScreen.tsx";
import ActionButton from "../../../generic/buttons/ActionButton.tsx";

const MAX_CHECKPOINT_NAMES = 10;

type Props = {
  modal: ReturnType<typeof useModalState>;
  initialNames: string[];
  onSaved: () => void | Promise<void>;
};
type Field = { id: string; value: string };

const makeField = (value = ""): Field => ({ id: crypto.randomUUID(), value });

export default function CheckpointNamesModal({
  modal,
  initialNames,
  onSaved,
}: Props) {
  const { t } = useTranslation();
  const group = useGroup();
  const updateNames = useApi(ScrumdappApi.updateCheckpointNames());

  const [fields, setFields] = useState<Field[]>(() =>
    initialNames.length > 0
      ? initialNames.map((n) => makeField(n))
      : [makeField()],
  );
  const [focusId, setFocusId] = useState<string | null>(null);

  const handleAdd = () => {
    if (fields.length >= MAX_CHECKPOINT_NAMES) return;
    const id = crypto.randomUUID();
    setFields((prev) => [...prev, { id, value: "" }]);
    setFocusId(id);
  };

  const handleChange = (id: string, value: string) =>
    setFields((prev) => prev.map((f) => (f.id === id ? { ...f, value } : f)));

  const handleRemove = (id: string) =>
    setFields((prev) => prev.filter((f) => f.id !== id));

  async function handleDone() {
    const names = fields.map((f) => f.value.trim()).filter(Boolean);
    if (names.some((n) => !CHECKPOINT_NAME_REGEX.test(n))) return;

    await updateNames.runCommand(group.id, names);
    modal.close();
    await onSaved();
  }

  return (
    <Modal state={modal} backgroundClickClose={false}>
      <ModalHeadText>{t("settings.checkpointNames.editHeader")}</ModalHeadText>
      <div className="flex vertical my-3">
        {fields.map((field, index) => (
          <CheckpointNamesField
            key={field.id}
            index={index + 1}
            value={field.value}
            onChange={(value) => handleChange(field.id, value)}
            onRemove={() => handleRemove(field.id)}
            autoFocus={field.id === focusId}
          />
        ))}

        {fields.length < MAX_CHECKPOINT_NAMES && (
          <button className="btn border mt-2 m-1" onClick={handleAdd}>
            <FontAwesomeIcon icon={faPlus} /> {t("actions.addCheckpointName")}
          </button>
        )}
      </div>
      {updateNames.error && <ErrorScreen error={updateNames.error} />}
      <ModalActionRow>
        <ModalCancelButton />
        <ActionButton
          onClick={handleDone}
          disabled={updateNames.loading}
          loading={updateNames.loading}
          icon={faCheck}
          labelTranslationKey="actions.done"
        />
      </ModalActionRow>
    </Modal>
  );
}
