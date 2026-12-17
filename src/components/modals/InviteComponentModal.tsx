import Modal from "../generic/modal/Modal.tsx";
import ModalActionRow from "../generic/modal/components/ModalActionRow.tsx";
import ModalCancelButton from "../generic/modal/components/ModalCancelButton.tsx";
import ActionButton from "../generic/buttons/ActionButton.tsx";
import { faCheck, faCopy } from "@fortawesome/free-solid-svg-icons";
import { ModalState } from "../../js/hooks/useModalState.ts";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { GroupInviteResponse } from "../../js/models/invites.tsx";
import {
  CopyFeedback,
  InviteCreationForm,
  InviteLinkResult,
} from "../groups/settings/invites/CreateInviteForm.tsx";
import { useCopyInvite } from "../../js/hooks/useCopyInvite.ts";
import ModalHeadText from "../generic/modal/components/ModalHeadText.tsx";
import { ScrumdappApi } from "../../js/hooks/api/scrumdappApi.ts";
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
  const [createdInvite, setCreatedInvite] =
    useState<GroupInviteResponse | null>(null);
  const FORM_ID = `group-${groupId}-invite`;

  const handleCreated = (invite: GroupInviteResponse) => {
    setCreatedInvite(invite);
    onCreated();
  };

  const { copy, isCopied } = useCopyInvite<GroupInviteResponse>();

  return (
    <Modal state={modal} backgroundClickClose={false}>
      {createdInvite ? (
        <>
          <ModalHeadText>{t("settings.invite.modal.header")}</ModalHeadText>
          <InviteLinkResult
            inviteLink={inviteLink("groups", groupId, createdInvite.token)}
            expiresAt={createdInvite.token}
          />
          <ModalActionRow>
            <CopyFeedback copied={isCopied(createdInvite)} />
            <ActionButton
              icon={isCopied(createdInvite) ? faCheck : faCopy}
              labelTranslationKey={
                isCopied(createdInvite)
                  ? "settings.invite.modal.copied"
                  : "actions.copy"
              }
              onClick={() => copy(createdInvite)}
            />
            <ModalCancelButton icon={null} labelTranslationKey="actions.done" />
          </ModalActionRow>
        </>
      ) : (
        <>
          <ModalHeadText>{t("settings.invite.createPassword")}</ModalHeadText>
          <InviteCreationForm
            createInvite={ScrumdappApi.createGroupInvite()}
            formId={FORM_ID}
            targetId={groupId}
            onCreated={handleCreated}
          />
          <ModalActionRow>
            <ModalCancelButton />
            <ActionButton
              type="submit"
              formId={FORM_ID}
              icon={faCheck}
              labelTranslationKey="actions.create"
            />
          </ModalActionRow>
        </>
      )}
    </Modal>
  );
}
