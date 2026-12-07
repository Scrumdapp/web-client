import { ModalState } from "../../../js/hooks/useModalState";
import Modal from "../../generic/modal/Modal";
import ModalHeadText from "../../generic/modal/components/ModalHeadText";
import ModalActionRow from "../../generic/modal/components/ModalActionRow";
import ModalCancelButton from "../../generic/modal/components/ModalCancelButton";
import { useTranslation } from "react-i18next";
import { Group } from "../../../js/models/group";
import {
  CreateInviteForm,
  InviteLinkResult,
} from "../../groups/settings/invites/CreateInviteForm";
import { useApi } from "../../../js/hooks/api/useApi";
import { ScrumdappApi } from "../../../js/hooks/api/scrumdappApi";
import { useEffect, useState } from "react";
import { LoadScreen } from "../../generic/LoadScreen";
import { InviteResponse } from "../../../js/models/invites";
import { faCheck, faCopy } from "@fortawesome/free-solid-svg-icons";
import useTempState from "../../../js/hooks/useTempState";
import IconButton from "../../generic/buttons/IconButton";
import ActionButton from "../../generic/buttons/ActionButton";

const AddUsersToTribeModal = ({
  state,
  group,
}: {
  state: ModalState;
  group: Group;
}) => {
  const { t } = useTranslation();
  const [copiedId, setCopiedId] = useTempState<number>(null);
  const [createdInvite, setCreatedInvite] = useState<InviteResponse | null>(
    null,
  );
  const FORM_ID = `tribe-group-${group.id}-invites`;

  const getGroupInvites = useApi(ScrumdappApi.GetGroupInvites());

  useEffect(() => {
    getGroupInvites.runCommand(group.id);
  }, [group.id]);

  const handleCopyInviteLink = (invite: InviteResponse) => {
    const link = `${window.location.origin}/invites/${invite.id}?token=${invite.token}`;
    navigator.clipboard.writeText(link);
    setCopiedId(invite.id);
  };

  const invites =
    getGroupInvites.data?.filter(
      (inv) => new Date(inv.expiresAt) > new Date(),
    ) ?? [];

  const renderInvite = (invite: InviteResponse) => (
    <li
      key={invite.id}
      className="flex items-center justify-between h-13 border-b border-bg2 px-2"
    >
      <span>{new Date(invite.expiresAt).toLocaleString()}</span>
      <IconButton
        onClick={() => handleCopyInviteLink(invite)}
        icon={copiedId === invite.id ? faCheck : faCopy}
        iconClassName={copiedId === invite.id ? "text-green" : "text-blue"}
      />
    </li>
  );

  const handleInviteCreated = (invite: InviteResponse) => {
    setCreatedInvite(invite);
  };

  return (
    <Modal state={state}>
      <div className="space-y-5">
        <ModalHeadText>
          {t("tribes.groups.users.modal.header", { groupName: group.name })}
        </ModalHeadText>
        {createdInvite ? (
          <InviteLinkResult invite={createdInvite} />
        ) : (
          <>
            {getGroupInvites.loading ? (
              <LoadScreen />
            ) : invites?.length > 0 ? (
              <div>
                <h4>{t("settings.invite.header")}</h4>
                <div className="mt-2 text-fg4 px-2">
                  <span>{t("settings.invite.expire")}</span>
                </div>

                <ul className="max-h-32 overflow-y-auto">
                  {invites.map(renderInvite)}
                </ul>
              </div>
            ) : null}
            <div>
              <h4>{t("actions.newInvite")}</h4>
              <CreateInviteForm
                formId={FORM_ID}
                groupId={group.id}
                onCreated={handleInviteCreated}
              />
            </div>
          </>
        )}
        <ModalActionRow>
          {createdInvite ? (
            <>
              <ActionButton
                icon={copiedId === createdInvite.id ? faCheck : faCopy}
                labelTranslationKey={
                  copiedId === createdInvite.id
                    ? "settings.invite.modal.copied"
                    : "actions.copy"
                }
                onClick={() => handleCopyInviteLink(createdInvite)}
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
