import { Link } from "react-router-dom";
import { useGroup } from "../../js/context/group/useGroup";
import { ScrumdappApi } from "../../js/hooks/api/scrumdappApi";
import { useApiComponent } from "../../js/hooks/api/useApiComponent";
import { useTranslation } from "react-i18next";

export function GroupSidebarDates() {
  const { t } = useTranslation();
  const group = useGroup();
  const GetDatesApiComponent = useApiComponent(
    ScrumdappApi.getRecentCheckpointDates(),
  );

  return (
    <div
      id="recent"
      tabIndex={-1}
      aria-label={t("a11y.nav.recentDates")}
      className="card vertical gap-1 text-center"
    >
      <span>{t("checkpoint.sidebar.recent")}</span>
      <hr className="text-gray my-2" />
      <GetDatesApiComponent input={[group.id, 5]}>
        {(dates) =>
          dates.dates.map((date) => (
            <Link
              key={date.date}
              to={`/groups/${group.id}?date=${date.date}`}
              className="btn text-gray! py-1!"
            >
              {date.date}
            </Link>
          ))
        }
      </GetDatesApiComponent>
    </div>
  );
}
