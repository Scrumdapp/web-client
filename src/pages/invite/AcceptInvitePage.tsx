import { useTranslation } from "react-i18next";
import { ApiError } from "../../js/hooks/api/apiError.ts";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserPlus } from "@fortawesome/free-solid-svg-icons";
import { PasswordInput } from "../../components/generic/PasswordInput.tsx";
import { useState } from "react";

export default function AcceptInvitePage({
  inviteType,
  handleSubmit,
  isLoading,
  error,
}: {
  inviteType: "group" | "tribe";
  handleSubmit: (password: string) => void;
  isLoading: boolean;
  error: ApiError | null;
}) {
  const { t } = useTranslation();

  const [password, setPassword] = useState("");

  return (
    <div className="app-container">
      <title>{t("title.acceptInvite")}</title>
      <div className="card flex flex-col">
        <h1>{t("settings.invite.accept.header", { type: inviteType })}</h1>
        <p>{t("settings.invite.accept.text")}</p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            handleSubmit(password);
          }}
        >
          <div className="py-3">
            <PasswordInput
              label={t("generic.password")}
              placeholder={t("generic.password")}
              className="w-full!"
              inputClassName="write-section w-full!"
              aria-invalid={error != null || undefined}
              aria-describedby={
                error != null ? "invite-password-error" : undefined
              }
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div>
            <button
              type="submit"
              className="btn btn-secondary border flex float-right"
              disabled={isLoading}
            >
              <FontAwesomeIcon icon={faUserPlus} />
              {t("actions.join")}
            </button>
            {error != null && (
              <p id={"invite.password-error"} role="alert" className="text-red">
                {t(error.descriptionTranslationKey)}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
