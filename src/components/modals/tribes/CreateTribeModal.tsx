import { useState } from "react";
import { ScrumdappApi } from "../../../js/hooks/api/scrumdappApi";
import { useApi } from "../../../js/hooks/api/useApi";
import { ModalState } from "../../../js/hooks/useModalState";
import ModalActionRow from "../../generic/modal/components/ModalActionRow";
import ModalHeadText from "../../generic/modal/components/ModalHeadText";
import Modal from "../../generic/modal/Modal";
import ModalCancelButton from "../../generic/modal/components/ModalCancelButton";
import { LoadScreen } from "../../generic/LoadScreen";
import { useTranslation } from "react-i18next";
import {
  FieldApiErrorMessage,
  hasFieldError,
} from "../../generic/FieldApiErrorMessage";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

export function CreateTribeModal({ state }: { state: ModalState }) {
  const { t } = useTranslation();
  const [name, setName] = useState("");
  const createTribeCommand = useApi(ScrumdappApi.createTribe());

  const nameErrorId = "create-tribe-name-error";
  const hasNameError = hasFieldError(createTribeCommand.error?.errors, "name");
  return (
    <Modal state={state} className="mx-auto max-w-xs">
      <ModalHeadText>{t("actions.newTribe")}</ModalHeadText>
      <form
        id="create-tribe-form"
        onSubmit={(e) => {
          e.preventDefault();

          if (createTribeCommand.loading) return;

          createTribeCommand.runCommand({ name }).then(() => {
            state.close();
          });
        }}
      >
        <label className="sr-only" htmlFor="create-tribe-name">
          {t("tribes.createTribePlaceholder")}
        </label>
        <input
          id="create-tribe-name"
          type="text"
          aria-invalid={hasNameError || undefined}
          aria-describedby={hasNameError ? nameErrorId : undefined}
          placeholder={t("tribes.createTribePlaceholder")}
          alt={t("tribes.createTribePlaceholder")}
          className="write-section mb-4 w-full!"
          value={name}
          maxLength={30}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <FieldApiErrorMessage
          id={nameErrorId}
          errors={createTribeCommand.error?.errors ?? null}
          field="name"
        />
      </form>

      <ModalActionRow>
        <ModalCancelButton />
        <button
          type="submit"
          form="create-tribe-form"
          disabled={!name}
          className="btn border btn-secondary"
        >
          {createTribeCommand.loading ? (
            <LoadScreen />
          ) : (
            <>
              <FontAwesomeIcon icon={faCheck} /> {t("actions.create")}
            </>
          )}
        </button>
      </ModalActionRow>
    </Modal>
  );
}
