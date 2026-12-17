import { useTranslation } from "react-i18next";
import { TribeCoachInvites } from "../../components/tribes/TribeCoachInvites.tsx";

export default function TribeSettingsPage() {
  const { t } = useTranslation();

  return (
    <div className="vertical gap-4">
      <title>{t("title.settings")}</title>
      <div className="horizontal items-center flex-wrap gap-2">
        <h2>{t("settings.header")}</h2>
        <a className="skip-link-tribe-settings" href="#invites">
          {t("a11y.skipToContentInvites")}
        </a>
      </div>
      <TribeCoachInvites />
    </div>
  );
}
