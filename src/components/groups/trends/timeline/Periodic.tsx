import { GroupUser } from "../../../../js/models/group";
import {
  GroupPresenceTrends,
  PresenceTrendItem,
} from "../../../../js/models/trends";
import {
  getAttendanceBackgroundColor,
  getAttendanceColorScrummaster,
  getAttendanceLabelKeyTrends,
  isVerifiedAttendance,
} from "../../../../js/utils/colorUtils";
import {
  parseScrumdappDate,
  toScrumdappDate,
} from "../../../../js/utils/scrumdappDate";
import {
  getWeekNumber,
  getWeekStart,
  parseWeekDay,
} from "../../../../js/utils/timeUtils";
import { useTranslation } from "react-i18next";
import { cn } from "../../../../js/utils/tw.ts";

export function RenderTimelineGraph({
  users,
  data,
}: {
  users: GroupUser[];
  data: GroupPresenceTrends;
}) {
  const length = data.trends[0].days.length;
  const { t } = useTranslation();

  if (length == 0) {
    return <div className="center">{t("generic.noData")}</div>;
  }

  return (
    <table className="text-sm md:text-base">
      <caption className="sr-only">{t("a11y.trends.periodicTable")}</caption>
      <thead>
        <tr>
          <th scope="col">
            <span className="sr-only">{t("a11y.trends.name")}</span>
          </th>
          <th scope="col">
            <TimelineWeekDisplays trends={data.trends[0]} />
          </th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.user_id}>
            <th scope="row" className="w-24 md:w-48 pr-2 text-left">
              {user.first_name} {user.last_name}
            </th>
            <td className="py-1">
              <RenderTimelineTrend
                trend={data.trends.find((it) => it.userId == user.user_id)!}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function RenderTimelineTrend({ trend: trends }: { trend: PresenceTrendItem }) {
  const { t } = useTranslation();

  return (
    <div className="horizontal gap-0.5 w-full flex-1">
      {trends.days.map((trend, i) => (
        <div
          role="img"
          aria-label={`${t(parseWeekDay(parseScrumdappDate(trend.date).getUTCDay()))} ${trend.date}: ${trend.presences
            .map(
              (presence) =>
                `${presence.name}: ${t(getAttendanceLabelKeyTrends(presence.presence))}`,
            )
            .join(", ")}`}
          className={cn(
            "timeline-item flex-1 dropdown hover:outline",
            getAttendanceBackgroundColor(trend.presences[0].presence),
            isVerifiedAttendance(trend.presences[0].presence) &&
              "timeline-verified",
          )}
          key={i}
        >
          <div aria-hidden="true" className="dropdown-content">
            <p>
              {t(parseWeekDay(parseScrumdappDate(trend.date).getUTCDay()))}{" "}
              {trend.date}
            </p>
            <hr className="mt-1 mb-2 text-gray" />
            <table>
              <tbody>
                {trend.presences.map((it, i) => (
                  <tr key={i}>
                    <td className="text-nowrap pr-2">{it.name}</td>
                    <td
                      className={`text-nowrap ${getAttendanceColorScrummaster(it.presence)}`}
                    >
                      {t(getAttendanceLabelKeyTrends(it.presence))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}

function TimelineWeekDisplays({ trends }: { trends: PresenceTrendItem }) {
  const data: { size: number; date: Date }[] = [];

  let currWeekStart = getWeekStart(parseScrumdappDate(trends.days[0].date));
  let size = 1;
  let totalSize = 1;

  for (let i = 1; i < trends.days.length; i++) {
    const day = trends.days[i];
    const date = getWeekStart(parseScrumdappDate(day.date));
    totalSize++;
    if (toScrumdappDate(date) == toScrumdappDate(currWeekStart)) {
      size++;
    } else {
      data.push({ size, date: currWeekStart });
      currWeekStart = date;
      size = 1;
    }
  }

  data.push({ size, date: currWeekStart });

  return (
    <div className="horizontal">
      {data.map((it, i) => (
        <div
          key={i}
          className="text-fg3"
          style={{
            width: `calc(${(it.size / totalSize) * 100}% - 4px)`,
            marginLeft: "2px",
            marginRight: "2px",
          }}
        >
          <span className="text-xs">W{getWeekNumber(it.date)}</span>
          <hr className="text-fg3" />
        </div>
      ))}
    </div>
  );
}
