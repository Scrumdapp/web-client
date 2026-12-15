import { useTranslation } from "react-i18next";
import { useTribe } from "../../js/context/tribe/useTribe.ts";
import { useModalState } from "../../js/hooks/useModalState.ts";
import { useApi } from "../../js/hooks/api/useApi.ts";
import { ScrumdappApi } from "../../js/hooks/api/scrumdappApi.ts";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCopy, faPlus } from "@fortawesome/free-solid-svg-icons";
import InviteTribeCoachModal from "../modals/tribes/InviteTribeCoachModal.tsx";
import { TribeCoachInviteResponse } from "../../js/models/invites.tsx";
import { useCopyInvite } from "../../js/hooks/useCopyInvite.ts";
import IconButton from "../generic/buttons/IconButton.tsx";

export function TribeCoachInvites() {
  const { t } = useTranslation();
  const tribe = useTribe();
  const tribeInviteModal = useModalState();

  const getTribeInvites = useApi(ScrumdappApi.getTribeCoachInvites(), {
    fetchOnCreated: [tribe.id],
  });

  const invites =
    getTribeInvites.data?.filter((i) => new Date(i.expires_at) > new Date()) ??
    [];

  return (
    <>
      <div id="invites" className="card flex flex-col items-center gap-2">
        <div className="horizontal w-full justify-between items-center py-3">
          <h3>{t("settings.invite.header")}</h3>
          <button
            onClick={() => tribeInviteModal.open()}
            className="btn btn-secondary border"
          >
            <FontAwesomeIcon icon={faPlus} />
            {t("actions.newInvite")}
          </button>
        </div>
        <ul className="w-full">
          {invites.map((invite) => (
            <CoachInviteRow invite={invite} />
          ))}
        </ul>
      </div>
      <InviteTribeCoachModal state={tribeInviteModal} tribe={tribe} />
    </>
  );
}

function CoachInviteRow({ invite }: { invite: TribeCoachInviteResponse }) {
  const { t } = useTranslation();
  const { copy, isCopied } = useCopyInvite<TribeCoachInviteResponse>();

  return (
    <li
      key={invite.id}
      className="flex items-center justify-between border-b border-bg2 px-2 py-2"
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
}
