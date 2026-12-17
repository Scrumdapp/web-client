import { ModalState } from "../../../js/hooks/useModalState.ts";
import { Tribe } from "../../../js/models/tribe.ts";
import { useTranslation } from "react-i18next";
import Modal from "../../generic/modal/Modal.tsx";
import ModalHeadText from "../../generic/modal/components/ModalHeadText.tsx";
import { TribeCoachInviteResponse } from "../../../js/models/invites.tsx";
import { useState } from "react";
import ModalActionRow from "../../generic/modal/components/ModalActionRow.tsx";
import ModalCancelButton from "../../generic/modal/components/ModalCancelButton.tsx";
import {
  CopyFeedback,
  InviteCreationForm,
  InviteLinkResult,
} from "../../groups/settings/invites/CreateInviteForm.tsx";
import { ScrumdappApi } from "../../../js/hooks/api/scrumdappApi.ts";
import { inviteLink } from "../../../js/utils/invite.ts";
import ActionButton from "../../generic/buttons/ActionButton.tsx";
import { faCheck, faCopy } from "@fortawesome/free-solid-svg-icons";
import { useCopyInvite } from "../../../js/hooks/useCopyInvite.ts";

export default function InviteTribeCoachModal({
  state,
  tribe,
}: {
  state: ModalState;
  tribe: Tribe;
}) {
  const { t } = useTranslation();

  const FORM_ID = `tribe-${tribe.id}-invites`;

  const [createdInvite, setCreatedInvite] =
    useState<TribeCoachInviteResponse | null>(null);
  const handleInviteCreate = (invite: TribeCoachInviteResponse) =>
    setCreatedInvite(invite);

  const { copy, isCopied } = useCopyInvite();

  return (
    <Modal state={state}>
      <div>
        <ModalHeadText>
          {t("actions.addCoachToTribe", { tribeName: tribe.name })}
        </ModalHeadText>
        {createdInvite ? (
          <InviteLinkResult
            inviteLink={inviteLink("tribes", tribe.id, createdInvite.token)}
            expiresAt={createdInvite.expires_at}
          />
        ) : (
          <>
            <div>
              <h3>{t("actions.newInvite")}</h3>
              <InviteCreationForm
                createInvite={ScrumdappApi.createTribeCoachInvite()}
                formId={FORM_ID}
                targetId={tribe.id}
                onCreated={handleInviteCreate}
              />
            </div>
          </>
        )}
        <ModalActionRow>
          {createdInvite ? (
            <>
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
              <ModalCancelButton
                icon={null}
                labelTranslationKey="actions.close"
              />
            </>
          ) : (
            <>
              <ModalCancelButton />
              <ActionButton
                type="submit"
                formId={FORM_ID}
                icon={faCheck}
                labelTranslationKey="actions.create"
              />
            </>
          )}
        </ModalActionRow>
      </div>
    </Modal>
  );
}
