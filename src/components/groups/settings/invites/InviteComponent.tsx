import { useModalState } from "../../../../js/hooks/useModalState.ts";
import { useEffect, useState } from "react";
import { ScrumdappApi } from "../../../../js/hooks/api/scrumdappApi.ts";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faPlus } from "@fortawesome/free-solid-svg-icons";
import { faCopy } from "@fortawesome/free-regular-svg-icons";
import { useApi } from "../../../../js/hooks/api/useApi.ts";
import { GroupInviteResponse } from "../../../../js/models/invites.tsx";
import useTempState from "../../../../js/hooks/useTempState.ts";
import { useTranslation } from "react-i18next";
import InviteComponentModal from "../../../modals/InviteComponentModal.tsx";
import ActionButton from "../../../generic/buttons/ActionButton.tsx";

interface InvitesProps {
  groupId: number;
}

export default function Invites({ groupId }: InvitesProps) {
  const { t } = useTranslation();
  const modal = useModalState();
  const [modalKey, setModalKey] = useState(0);
  const getGroupInvites = useApi(ScrumdappApi.getGroupInvites());
  const [copiedId, setCopiedId] = useTempState<number>(null);

  const invites = getGroupInvites.data ?? [];

  const handleCopyInvite = (invite: GroupInviteResponse) => {
    const link = `${window.location.origin}/invites/groups/${invite.group_id}/accept/${invite.token}`;
    navigator.clipboard.writeText(link);
    setCopiedId(invite.id);
  };

  const refreshInvites = async () => {
    await getGroupInvites.runCommand(groupId);
  };

  useEffect(() => {
    getGroupInvites.runCommand(groupId);
  }, [groupId]);

  function handleOpenModal() {
    setModalKey((k) => k + 1);
    modal.open();
  }

  return (
    <>
      <div
        id="invites"
        tabIndex={-1}
        className="card flex flex-col items-center gap-2"
      >
        <div className="flex flex-row w-full justify-between items-center py-3">
          <h3>{t("settings.invite.header")}</h3>
          <ActionButton
            onClick={handleOpenModal}
            labelTranslationKey="actions.newInvite"
            icon={faPlus}
          />
        </div>
        <div className="w-full">
          {invites.length === 0 ? (
            <p>{t("settings.invite.noInvites")}</p>
          ) : (
            <table className="table">
              <caption className="sr-only">{t("invite.header")}</caption>
              <thead>
                <tr>
                  <th scope="col" className="p-2 text-left">
                    {t("settings.invite.expire")}
                  </th>
                  <th scope="col">
                    <span className="sr-only">{t("a11y.invite.actions")}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {invites.map((invite) => {
                  const expired = new Date(invite.expires_at) < new Date();
                  return (
                    <tr key={invite.id}>
                      <th scope="row" className="p-2 text-left">
                        {new Date(invite.expires_at).toLocaleString()}
                      </th>
                      <td>
                        <button
                          type="button"
                          onClick={() => handleCopyInvite(invite)}
                          className="btn btn-secondary border my-1 float-right"
                          disabled={expired}
                        >
                          {!expired && (
                            <FontAwesomeIcon
                              icon={copiedId === invite.id ? faCheck : faCopy}
                            />
                          )}
                          {copiedId === invite.id
                            ? t("settings.invite.modal.copied")
                            : expired
                              ? t("settings.invite.expired")
                              : t("actions.copy")}
                        </button>
                        {copiedId === invite.id && (
                          <span role="status" className="sr-only">
                            {t("a11y.invite.copied")}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
      <InviteComponentModal
        key={modalKey}
        modal={modal}
        groupId={groupId}
        onCreated={refreshInvites}
      />
    </>
  );
}
