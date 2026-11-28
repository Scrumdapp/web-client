import Invites from "../../components/groups/settings/invites/InviteComponent.tsx";
import { BackgroundSelector } from "../../components/groups/settings/background/GroupBackgroundSelector.tsx";
import { ShowIf } from "../../components/utility/Conditional.tsx";
import { useGroup } from "../../js/context/group/useGroup.ts";
import { useTranslation } from "react-i18next";
import { useUser } from "../../js/context/user/useUser.ts";
import { hasRole, Role } from "../../js/utils/userPermissions.ts";
import { UsersTable } from "../../components/groups/settings/users/UsersTable.tsx";
import CheckpointNames from "../../components/groups/settings/checkpoint/CheckpointNames.tsx";

export function SettingsPage() {
  const { t } = useTranslation();
  const group = useGroup();
  const user = useUser();

  return (
    <div className="vertical gap-4">
      <title>{t("settings.title")}</title>
      <a className="skip-link" href="#members">
        {t("a11y.skipToContentMembers")}
      </a>
      <a className="skip-link" href="#checkpointnames">
        {t("a11y.skipToContentCheckpointNames")}
      </a>
      <ShowIf condition={hasRole(user, Role.Coach)}>
        <a className="skip-link" href="#invites">
          {t("a11y.skipToContentInvites")}
        </a>
      </ShowIf>
      <a className="skip-link" href="#backgrounds">
        {t("a11y.skipToContentBackgrounds")}
      </a>
      <div className="card">
        <h2>{t("settings.header")}</h2>
      </div>
      <UsersTable />
      <CheckpointNames />
      <ShowIf condition={hasRole(user, Role.Coach)}>
        <Invites groupId={group.id} />
      </ShowIf>
      <BackgroundSelector />
    </div>
  );
}
