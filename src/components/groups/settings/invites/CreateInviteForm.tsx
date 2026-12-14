import { InviteTimeDurationDropdownMenu } from "../../../generic/InviteTimeDuration.tsx";
import {
  FieldApiErrorMessage,
  FieldApiErrorMessageList,
} from "../../../generic/FieldApiErrorMessage.tsx";
import { FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";
import { useApi } from "../../../../js/hooks/api/useApi.ts";
import { ScrumdappApi } from "../../../../js/hooks/api/scrumdappApi.ts";
import { GroupInviteResponse } from "../../../../js/models/invites.tsx";
import { inviteLink } from "../../../../js/utils/invite.ts";
import { Input } from "../../../generic/Input.tsx";

type CreateInviteProps = {
  groupId: number;
  formId: string;
  onCreated: (invite: GroupInviteResponse) => void;
};

export const CreateInviteForm = ({
  groupId,
  formId,
  onCreated,
}: CreateInviteProps) => {
  const { t } = useTranslation();
  const [password, setPassword] = useState("");
  const [expireHours, setExpireHours] = useState(12);
  const [showWarning, setShowWarning] = useState(false);
  const createInvite = useApi(ScrumdappApi.createGroupInvite());

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (createInvite.loading) return;
    const expiresAt = new Date(Date.now() + expireHours * 60 * 60 * 1000);
    createInvite
      .runCommand(groupId, expiresAt, password)
      .then(onCreated)
      .catch(() => {});
  };

  const passwordErrorId = "invite-password-error";

  return (
    <form id={formId} onSubmit={handleSubmit}>
      <div className="flex justify-between py-2">
        <Input
          label={t("settings.invite.password")}
          placeholder={t("settings.invite.password")}
          className="mr-2 flex-5"
          inputClassName="write-section w-full! h-10.5!"
          value={password}
          maxLength={32}
          onChange={(e) => {
            setShowWarning(!/^[a-zA-Z0-9 !@#$%^&]{1,32}$/.test(e.target.value));
            setPassword(e.target.value);
          }}
          invalid={showWarning}
          describedBy={showWarning ? passwordErrorId : undefined}
          required
        />
        <div className="flex flex-3">
          <InviteTimeDurationDropdownMenu
            label={t("a11y.invite.duration")}
            onChange={(v) => setExpireHours(v ?? 12)}
          />
        </div>
      </div>
      {showWarning && (
        <p id={passwordErrorId} role="alert" className="text-red text-sm">
          {t("settings.invite.modal.error")}
        </p>
      )}
      {createInvite.error?.errors && createInvite.error.errors.length > 1 ? (
        <FieldApiErrorMessageList errors={createInvite.error.errors} />
      ) : (
        <FieldApiErrorMessage
          errors={createInvite.error?.errors ?? null}
          field={createInvite.error?.errors?.[0]?.field ?? ""}
        />
      )}
    </form>
  );
};

export function InviteLinkResult({ invite }: { invite: GroupInviteResponse }) {
  const { t } = useTranslation();
  return (
    <div className="space-y-3 my-3 sm:my-3">
      <p>{t("settings.invite.modal.text")}</p>
      <span className="write-section block p-2! truncate">
        {inviteLink("groups", invite.group_id, invite.token)}
      </span>
      <p className="text-xs text-fg4">
        {t("settings.invite.modal.expires", {
          date: new Date(invite.expires_at).toLocaleString(),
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
