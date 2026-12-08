import { useEffect, useState } from "react";
import { ModalState } from "../../js/hooks/useModalState";
import ModalActionRow from "../generic/modal/components/ModalActionRow";
import ModalHeadText from "../generic/modal/components/ModalHeadText";
import Modal from "../generic/modal/Modal";
import ModalCancelButton from "../generic/modal/components/ModalCancelButton";
import { LoadScreen } from "../generic/LoadScreen";
import { useTranslation } from "react-i18next";
import { FieldApiErrorMessage } from "../generic/FieldApiErrorMessage";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { CreateGroup } from "../../js/models/group";
import { ApiError } from "../../js/hooks/api/apiError";

export function CreateGroupModalShell({
  state,
  onSubmit,
  loading,
  error,
}: {
  state: ModalState;
  onSubmit: (group: CreateGroup) => Promise<unknown>;
  loading: boolean;
  error: ApiError | null;
}) {
  const { t } = useTranslation();
  const [name, setName] = useState("");

  useEffect(() => {
    if (!state.isOpen) setName("");
  }, [state.isOpen]);

  return (
    <Modal state={state}>
      <ModalHeadText>{t("actions.newGroup")}</ModalHeadText>
      <form
        id="create-group-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (loading) return;
          onSubmit({ name })
            .then(() => state.accept())
            .catch(() => {});
        }}
      >
        <input
          type="text"
          placeholder={t("groups.createGroup")}
          alt={t("groups.createGroup")}
          className="write-section mb-4 w-full!"
          value={name}
          maxLength={30}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <FieldApiErrorMessage errors={error?.errors ?? null} field="name" />
      </form>

      <ModalActionRow>
        <ModalCancelButton />
        <button
          type="submit"
          form="create-group-form"
          disabled={!name}
          className="btn border btn-secondary"
        >
          {loading ? (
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
