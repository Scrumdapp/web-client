import { TribeCalendar } from "../../components/tribes/TribeCalendar";
import { useTranslation } from "react-i18next";
import { useTribe } from "../../js/context/tribe/useTribe";

export default function TribeCalendarPage() {
  const { t } = useTranslation();
  const tribe = useTribe();

  return (
    <div className="vertical gap-4">
      <title>{t("title.calendar")}</title>
      <h2>{t("calendar.header")}</h2>
      <TribeCalendar tribeId={tribe.id} />
    </div>
  );
}
