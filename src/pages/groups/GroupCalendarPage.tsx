import { useTranslation } from "react-i18next";
import { GroupCalendar } from "../../components/groups/GroupCalendar";
import { useGroup } from "../../js/context/group/useGroup";

export function GroupCalendarPage() {
  const { t } = useTranslation();
  const group = useGroup();

  return (
    <div className="vertical gap-4">
      <title>{t("title.calendar")}</title>
      <h2>{t("calendar.header")}</h2>
      <GroupCalendar groupId={group.id} />
    </div>
  );
}
