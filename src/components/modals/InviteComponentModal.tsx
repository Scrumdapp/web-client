import Modal from "../generic/modal/Modal.tsx";
import ModalActionRow from "../generic/modal/components/ModalActionRow.tsx";
import ModalCancelButton from "../generic/modal/components/ModalCancelButton.tsx";
import ActionButton from "../generic/buttons/ActionButton.tsx";
import { faCheck, faCopy } from "@fortawesome/free-solid-svg-icons";
import { ModalState } from "../../js/hooks/useModalState.ts";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import useTempState from "../../js/hooks/useTempState.ts";
import { InviteResponse } from "../../js/models/invites.tsx";
import {
  CreateInviteForm,
  InviteLinkResult,
} from "../groups/settings/invites/CreateInviteForm.tsx";
import { inviteLink } from "../../js/utils/invite.ts";

type InviteComponentModalProps = {
  modal: ModalState;
  groupId: number;
  onCreated: () => void | Promise<void>;
};

export default function InviteComponentModal({
  modal,
  groupId,
  onCreated,
}: InviteComponentModalProps) {
  const { t } = useTranslation();
  const [createdInvite, setCreatedInvite] = useState<InviteResponse | null>(
    null,
  );
  const [copied, setCopied] = useTempState(false);
  const FORM_ID = `group-${groupId}-invite`;

  const handleCreated = (invite: InviteResponse) => {
    setCreatedInvite(invite);
    onCreated();
  };

  const handleCopy = () => {
    if (!createdInvite) return;
    navigator.clipboard.writeText(inviteLink(createdInvite));
    setCopied(true);
  };

  return (
    <Modal state={modal}>
      {createdInvite ? (
        <>
          <h1>{t("settings.invite.createPassword")}</h1>
          <InviteLinkResult invite={createdInvite} />
          <ModalActionRow>
            <ActionButton
              icon={copied ? faCheck : faCopy}
              labelTranslationKey={
                copied ? "invite.modal.copied" : "invite.modal.copy"
              }
              onClick={handleCopy}
            />
            <ModalCancelButton
              icon={null}
              labelTranslationKey="invite.modal.done"
            />
          </ModalActionRow>
        </>
      ) : (
        <>
          <h1>{t("invite.createPassword")}</h1>
          <CreateInviteForm
            formId={FORM_ID}
            groupId={groupId}
            onCreated={handleCreated}
          />
          <ModalActionRow>
            <ModalCancelButton />
            <ActionButton
              type="submit"
              formId={FORM_ID}
              icon={faCheck}
              labelTranslationKey="invite.modal.create"
            />
          </ModalActionRow>
        </>
      )}
    </Modal>
  );
}
