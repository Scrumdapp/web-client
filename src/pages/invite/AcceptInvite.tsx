import { useNavigate } from "react-router-dom";
import { ScrumdappApi } from "../../js/hooks/api/scrumdappApi.ts";
import { useTranslation } from "react-i18next";
import { useApi } from "../../js/hooks/api/useApi.ts";
import { LoadScreen } from "../../components/generic/LoadScreen.tsx";
import { useState } from "react";
import { InviteResponse } from "../../js/models/invites.tsx";
import { faUserPlus } from "@fortawesome/free-solid-svg-icons";
import ActionButton from "../../components/generic/buttons/ActionButton.tsx";

export default function AcceptInvite({ invite }: { invite: InviteResponse }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");

  const acceptInviteRequest = useApi(ScrumdappApi.AcceptInvite());

  const handleAcceptInvite = () => {
    acceptInviteRequest
      .runCommand(invite.id, invite.token, password)
      .then(() => navigate(`/groups/${invite.groupId}`))
      .catch((e) => console.error(e));
  };

  if (acceptInviteRequest.loading) {
    return (
      <div className="app-container">
        <LoadScreen />
      </div>
    );
  }

  return (
    <div className="app-container">
      <title>{t("title.acceptInvite")}</title>
      <div className="card flex flex-col">
        <h1>
          {t("settings.invite.accept.header")} {invite.groupId}!
        </h1>
        <p>{t("settings.invite.accept.text")}</p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleAcceptInvite();
          }}
        >
          <div className="py-3">
            <label className="sr-only" htmlFor="invite-password">
              {t("invite.password")}
            </label>
            <input
              id="invite-password"
              type="password"
              autoComplete="current-password"
              className="write-section w-full!"
              placeholder={t("settings.invite.password")}
              alt={t("settings.invite.password")}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              aria-invalid={acceptInviteRequest.error != null || undefined}
              aria-describedby={
                acceptInviteRequest.error != null
                  ? "invite-password-error"
                  : undefined
              }
            />
          </div>
          <div>
            <ActionButton
              type="submit"
              loading={acceptInviteRequest.loading}
              disabled={acceptInviteRequest.loading}
              className="float-right"
              labelTranslationKey="actions.join"
              icon={faUserPlus}
            />
            {acceptInviteRequest.error != null && (
              <p id="invite-password-error" role="alert" className="text-red">
                {acceptInviteRequest.error.message}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
