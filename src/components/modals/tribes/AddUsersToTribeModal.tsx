import { ModalState } from "../../../js/hooks/useModalState";
import Modal from "../../generic/modal/Modal";
import ModalHeadText from "../../generic/modal/components/ModalHeadText";
import ModalActionRow from "../../generic/modal/components/ModalActionRow";
import ModalCancelButton from "../../generic/modal/components/ModalCancelButton";
import { useTranslation } from "react-i18next";
import {
  CopyFeedback,
  InviteCreationForm,
  InviteLinkResult,
} from "../../groups/settings/invites/CreateInviteForm";
import { useApi } from "../../../js/hooks/api/useApi";
import { ScrumdappApi } from "../../../js/hooks/api/scrumdappApi";
import { useEffect, useState } from "react";
import { LoadScreen } from "../../generic/LoadScreen";
import { GroupInviteResponse } from "../../../js/models/invites";
import { faCheck, faCopy } from "@fortawesome/free-solid-svg-icons";
import IconButton from "../../generic/buttons/IconButton";
import ActionButton from "../../generic/buttons/ActionButton";
import { useCopyInvite } from "../../../js/hooks/useCopyInvite";
import { TribeGroup } from "../../../js/models/tribe";
import { inviteLink } from "../../../js/utils/invite.ts";

const AddUsersToTribeModal = ({
  state,
  group,
}: {
  state: ModalState;
  group: TribeGroup;
}) => {
  const { t } = useTranslation();
  const [createdInvite, setCreatedInvite] =
    useState<GroupInviteResponse | null>(null);
  const FORM_ID = `tribe-group-${group.id}-invites`;

  const getGroupInvites = useApi(ScrumdappApi.getGroupInvites());

  useEffect(() => {
    getGroupInvites.runCommand(group.id);
  }, [group.id]);

  const { copy, isCopied } = useCopyInvite();

  const invites =
    getGroupInvites.data?.filter(
      (inv) => new Date(inv.expires_at) > new Date(),
    ) ?? [];

  const renderInvite = (invite: GroupInviteResponse) => (
    <li
      key={invite.id}
      className="flex items-center justify-between h-13 border-b border-bg2 px-2"
    >
      <span>{new Date(invite.expires_at).toLocaleString()}</span>
      <IconButton
        ariaLabel={t("a11y.invite.copy", {
          date: new Date(invite.expires_at).toLocaleString(),
        })}
        onClick={() => copy(invite)}
        icon={isCopied(invite) ? faCheck : faCopy}
        iconClassName={isCopied(invite) ? "text-green" : "text-blue"}
      />
    </li>
  );

  const handleInviteCreated = (invite: GroupInviteResponse) => {
    setCreatedInvite(invite);
  };

  return (
    <Modal state={state}>
      <div>
        <ModalHeadText>
          {t("actions.addMembersToGroup", { groupName: group.name })}
        </ModalHeadText>
        {createdInvite ? (
          <InviteLinkResult
            inviteLink={inviteLink("groups", group.id, createdInvite.token)}
            expiresAt={createdInvite.expires_at}
          />
        ) : (
          <>
            {getGroupInvites.loading ? (
              <LoadScreen />
            ) : invites?.length > 0 ? (
              <div className="mt-5">
                <h3>{t("settings.invite.header")}</h3>
                <div className="mt-2 text-fg4 px-2">
                  <span>{t("settings.invite.expire")}</span>
                </div>

                <ul className="max-h-32 overflow-y-auto">
                  {invites.map(renderInvite)}
                </ul>
              </div>
            ) : null}
            <div className="mt-5">
              <h3>{t("actions.newInvite")}</h3>
              <InviteCreationForm
                createInvite={ScrumdappApi.createGroupInvite()}
                formId={FORM_ID}
                targetId={group.id}
                onCreated={handleInviteCreated}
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
                labelTranslationKey="actions.done"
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
};

export default AddUsersToTribeModal;
