import { InviteTimeDurationDropdownMenu } from "../../../generic/InviteTimeDuration.tsx";
import {
  FieldApiErrorMessage,
  FieldApiErrorMessageList,
} from "../../../generic/FieldApiErrorMessage.tsx";
import { FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";
import { useApi } from "../../../../js/hooks/api/useApi.ts";
import {
  InviteResponse,
} from "../../../../js/models/invites.tsx";
import { RequestProcessor } from "../../../../js/hooks/api/apiUtils.ts";
import { PasswordInput } from "../../../generic/PasswordInput.tsx";

type InviteCreationFormProps<TInvite extends InviteResponse> = {
  createInvite: RequestProcessor<[number, Date, string], TInvite>;
  formId: string;
  targetId: number;
  onCreated: (invite: TInvite) => void;
}

export function InviteCreationForm<TInvite extends InviteResponse>({
  createInvite,
  formId,
  targetId, // Either group_id or tribe_id
  onCreated,
}: InviteCreationFormProps<TInvite>) {
  const {t} = useTranslation();

  const [password, setPassword] = useState("");
  const [expireHours, setExpireHours] = useState(12);
  const [validationWarning, setValidationWarning] = useState(false);

  const inviteRequest = useApi(createInvite);

  const handleSubmit = (e: FormEvent) => {
      e.preventDefault();
      const expiresAt = new Date(Date.now() + expireHours * 3600 * 1000);
      inviteRequest
        .runCommand(targetId, expiresAt, password)
        .then(onCreated)
  };

  return (
    <form id={formId} onSubmit={handleSubmit}>
      <div className="flex justify-between py-2">
        <PasswordInput
          label={t("generic.password")}
          placeholder={t("generic.password")}
          className="mr-2 flex-5"
          inputClassName="write-section w-full! h-10.5!"
          value={password}
          maxLength={32}
          onChange={(e) => {
            setValidationWarning(
              !/^[a-zA-Z0-9 !@#$%^&]{1,32}$/.test(e.target.value),
            );
            setPassword(e.target.value);
          }}
          invalid={validationWarning}
          describedBy={validationWarning ? "invite-password-error" : undefined}
          required
        />
        <div className="flex flex-3">
          <InviteTimeDurationDropdownMenu
            label={t("a11y.invite.duration")}
            onChange={(e) => setExpireHours(e ?? 12)}
          />
        </div>
      </div>
      {validationWarning && (
        <p id="invite-password-error" role="alert" className="text-red text-sm">
          {t("settings.invite.modal.error")}
        </p>
      )}
      {inviteRequest.error?.errors && inviteRequest.error.errors.length > 1 ? (
        <FieldApiErrorMessageList errors={inviteRequest.error.errors} />
      ) : (
        <FieldApiErrorMessage
          errors={inviteRequest.error?.errors ?? null}
          field={inviteRequest.error?.errors?.[0]?.field ?? ""}
        />
      )}
    </form>
  );
}

export function InviteLinkResult({ inviteLink, expiresAt }: {
  inviteLink: string
  expiresAt: string
}) {
  const { t } = useTranslation();
  return (
    <div className="space-y-3 my-3 sm:my-3">
      <p>{t("settings.invite.modal.text")}</p>
      <span className="write-section block p-2! truncate">{inviteLink}</span>
      <p className="text-xs text-fg4">
        {t("settings.invite.modal.expires", {
          date: new Date(expiresAt).toLocaleString(),
        })}
      </p>
    </div>
  );
}

export function CopyFeedback({ copied }: { copied: boolean }) {
  const { t } = useTranslation();
  return (
    <div className="mr-auto">
      <p
        aria-live="polite"
        className="sr-only sm:not-sr-only text-sm text-green"
      >
        {copied && t("settings.invite.modal.success")}
      </p>
    </div>
  );
}
