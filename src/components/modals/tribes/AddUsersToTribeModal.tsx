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
import {
  faCheck,
  faChevronDown,
  faCopy,
} from "@fortawesome/free-solid-svg-icons";
import useTempState from "../../../js/hooks/useTempState";
import IconButton from "../../generic/buttons/IconButton";
import { cn } from "../../../js/utils/tw";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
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
  const [showAllInvites, setShowAllInvites] = useState<boolean>(false);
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

  const renderInvite = (invite: InviteResponse, idx: number) => (
    <li
      key={invite.id}
      inert={!showAllInvites && idx >= 2}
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
                <h4>{t("invite.open")}</h4>
                <div className="mt-2 flex justify-between text-fg4 px-2">
                  <span>{t("invite.expire")}</span>
                  <span>{t("invite.modal.copy")}</span>
                </div>

                <ul
                  className={cn(
                    "transition-[max-height] duration-300 ease-in-out",
                    showAllInvites
                      ? "max-h-48 overflow-y-auto"
                      : "max-h-26 overflow-hidden",
                  )}
                >
                  {invites.map((invite, idx) => renderInvite(invite, idx))}
                </ul>

                {invites.length > 2 && (
                  <button
                    className="w-1/3 mx-auto btn bg-bg1 hover:bg-bg2 text-sm mt-2"
                    onClick={() => setShowAllInvites((s) => !s)}
                  >
                    {showAllInvites
                      ? t("invite.showLess")
                      : t("invite.showMore", { count: invites.length - 2 })}
                    <FontAwesomeIcon
                      icon={faChevronDown}
                      className={cn(
                        "transition-transform duration-300",
                        showAllInvites && "rotate-180",
                      )}
                    />
                  </button>
                )}
              </div>
            ) : null}
            <div>
              <h4>{t("invite.new")}</h4>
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
                    ? "invite.modal.copied"
                    : "invite.modal.copy"
                }
                onClick={() => handleCopyInviteLink(createdInvite)}
              />
              <ModalCancelButton
                icon={null}
                labelTranslationKey="invite.modal.done"
              />
            </>
          ) : (
            <>
              <ModalCancelButton />
              <ActionButton
                type="submit"
                formId={FORM_ID}
                icon={faCheck}
                labelTranslationKey="invite.modal.create"
              />
            </>
          )}
        </ModalActionRow>
      </div>
    </Modal>
  );
};

export default AddUsersToTribeModal;
