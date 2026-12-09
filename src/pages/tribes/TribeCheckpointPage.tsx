import { toScrumdappDate } from "../../js/utils/scrumdappDate.ts";
import { faArrowsRotate } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ScrumdappApi } from "../../js/hooks/api/scrumdappApi.ts";
import { LoadScreen } from "../../components/generic/LoadScreen.tsx";
import { useApi } from "../../js/hooks/api/useApi.ts";
import { ErrorScreen } from "../../components/generic/ErrorScreen.tsx";
import { Tribe } from "../../js/models/tribe.ts";
import { useTranslation } from "react-i18next";
import TribeCheckpoint from "../../components/tribes/TribeCheckpoint.tsx";
import { AttendanceLegend } from "../../components/generic/AttendanceComponents.tsx";
import { ShowIf } from "../../components/utility/Conditional.tsx";
import DaySwitcher from "../../components/checkins/checkpointcomponents/DaySwitcher.tsx";

export function TribeCheckpointPage({
  tribe,
  date,
  currentDate,
}: {
  tribe: Tribe;
  date: string;
  currentDate: string;
}) {
  const { t } = useTranslation();

  const prev = new Date(date);
  prev.setDate(prev.getDate() - 1);
  const prevDate = toScrumdappDate(prev);

  const next = new Date(date);
  next.setDate(next.getDate() + 1);
  const nextDate = toScrumdappDate(next);

  const getTribeGroups = useApi(ScrumdappApi.getTribeGroups(), {
    fetchOnCreated: [tribe.id],
  });

  const getTribeCheckpoints = useApi(ScrumdappApi.getTribeCheckpoints(), {
    fetchOnCreated: [tribe.id, date],
  });

  if (getTribeCheckpoints.error != null) {
    return <ErrorScreen error={getTribeCheckpoints.error} />;
  }

  const checkpointSessions = getTribeCheckpoints.data!;

  return (
    <div className="space-y-3">
      <title>{tribe.name ? `${tribe.name} | Scrumdapp` : "Scrumdapp"}</title>
      <div className="px-2 card flex justify-between w-full min-h-19 items-center sm:px-4">
        <DaySwitcher
          date={date}
          prevDate={prevDate}
          nextDate={nextDate}
          currentDate={currentDate}
          previousUrl={`/tribes/${tribe.id}?date=${prevDate}`}
          nextUrl={`/tribes/${tribe.id}?date=${nextDate}`}
        />
        <ShowIf condition={currentDate === date}>
          <div className="flex items-center gap-3">
            <button
              className="btn bg-bg_h hover:bg-bg2 border disabled:cursor-not-allowed"
              onClick={() =>
                getTribeCheckpoints
                  .runCommand(tribe.id, date)
                  .catch(console.error)
              }
              disabled={getTribeCheckpoints.loading}
            >
              <FontAwesomeIcon icon={faArrowsRotate} className="text-blue" />{" "}
              {t("checkpoint.refresh")}
            </button>
          </div>
        </ShowIf>
      </div>
      {getTribeCheckpoints.loading ? (
        <div>
          <LoadScreen />
        </div>
      ) : checkpointSessions?.length > 0 ? (
        <>
          {checkpointSessions.map((session, index) => (
            <div key={session.session_name} className="w-full">
              <TribeCheckpoint
                session={session}
                groupCount={tribe.group_count}
                userCount={tribe.user_count}
                isMostRecent={index === 0}
                groups={getTribeGroups.data ?? []}
              />
            </div>
          ))}
          <AttendanceLegend />
        </>
      ) : currentDate == date ? (
        <div className="py-4 flex flex-col items-center text-center justify-center gap-2">
          <h2>{t("checkpoint.noCheckpoint.today")}</h2>
          <p className="text-center">
            {t("checkpoint.noCheckpoint.todayDescription")}
          </p>
        </div>
      ) : (
        <div className="py-4 flex flex-col items-center text-center justify-center gap-2">
          <h2>{t("checkpoint.noCheckpoint.past")}</h2>
          <p className="text-center">
            {t("checkpoint.noCheckpoint.pastDescription")}
          </p>
        </div>
      )}
    </div>
  );
}
