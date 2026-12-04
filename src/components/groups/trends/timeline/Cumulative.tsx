import { GroupUser } from "../../../../js/models/group";
import {
  GroupPresenceTrends,
  PresenceTrendItem,
} from "../../../../js/models/trends";
import { getAttendanceLabelKeyTrends } from "../../../../js/utils/colorUtils";
import { HideIf } from "../../../utility/Conditional";
import { HideIfNotFullyVisible } from "../../../utility/Text";
import { useTranslation } from "react-i18next";

type TrendSegment = {
  id: string | null;
  color: string;
  fill?: string;
  children: { id: string; color: string; fill?: string }[];
};

export function RenderCumulativeGraph({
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
      <caption className="sr-only">{t("a11y.trends.cumulativeTable")}</caption>
      <thead>
        <tr>
          <th scope="col">
            <span className="sr-only">{t("a11y.trends.name")}</span>
          </th>
          <th scope="col">
            <div
              className="relative"
              style={{
                height: "16px",
                marginLeft: "2px",
                marginRight: "2px",
                marginBottom: "4px",
              }}
            >
              {[0, 20, 40, 60, 80, 100].map((pct) => (
                <span
                  key={pct}
                  className="text-fg3 absolute"
                  style={{
                    left: `${pct}%`,
                    transform:
                      pct === 0
                        ? "translateX(0%)"
                        : pct === 100
                          ? "translateX(-100%)"
                          : "translateX(-50%)",
                  }}
                >
                  {pct}%
                </span>
              ))}
            </div>
            <div
              className="relative"
              style={{ height: "4px", marginLeft: "2px", marginRight: "2px" }}
            >
              {[0, 20, 40, 60, 80, 100].map((pct) => (
                <div
                  key={pct}
                  className="bg-fg3 absolute"
                  style={{
                    left: `${pct}%`,
                    width: "1px",
                    height: "4px",
                    transform:
                      pct === 0
                        ? "translateX(0%)"
                        : pct === 100
                          ? "translateX(-100%)"
                          : "translateX(-50%)",
                  }}
                />
              ))}
            </div>
            <hr className="text-fg3" />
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
              <RenderCumulativeTrend
                trend={data.trends.find((it) => it.userId == user.user_id)!}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function RenderCumulativeTrend({
  trend: trends,
}: {
  trend: PresenceTrendItem;
}) {
  const { t } = useTranslation();

  const map: TrendSegment[] = [
    {
      id: "ON_TIME",
      color: "bg-green",
      children: [{ id: "ONLINE", color: "bg-purple" }],
    },
    {
      id: "VERIFIED_LATE",
      color: "bg-orange",
      children: [
        { id: "LATE", color: "bg-orange-dim", fill: "bg-orange-deep" },
      ],
    },
    {
      id: "VERIFIED_ABSENT",
      color: "bg-red",
      children: [{ id: "ABSENT", color: "bg-red-dim", fill: "bg-red-deep" }],
    },
    { id: "SICK", color: "bg-blue", children: [] },
    { id: null, color: "bg-gray-dim", children: [] },
  ];

  let total = 0;
  const presenceData = new Map<string | null, number>();

  for (const day of trends.days) {
    for (const presence of day.presences) {
      presenceData.set(
        presence.presence,
        (presenceData.get(presence.presence) ?? 0) + 1,
      );
      total++;
    }
  }

  return (
    <div className="horizontal w-full flex-1">
      {map.map((item, i) => {
        let selfTotal = presenceData.get(item.id) ?? 0;
        const selfCount = selfTotal;

        for (const child of item.children) {
          if ((presenceData.get(child.id) ?? 0) == 0) {
            continue;
          }
          selfTotal += presenceData.get(child.id) ?? 0;
        }

        if (selfTotal == 0) {
          return null;
        }

        const accessibleCounts = [item.id, ...item.children.map(({ id }) => id)]
          .filter((id) => (presenceData.get(id) ?? 0) > 0)
          .map(
            (id) =>
              `${t(getAttendanceLabelKeyTrends(id))}: ${presenceData.get(id)}`,
          )
          .join(", ");

        return (
          <div
            role="img"
            aria-label={accessibleCounts}
            className={`timeline-item dropdown relative ${item.color} hover:outline`}
            key={i}
            style={{
              width: `calc(${(selfTotal / total) * 100}% - 4px)`,
              marginLeft: "2px",
              marginRight: "2px",
              paddingLeft: "4px",
            }}
          >
            <div
              aria-hidden="true"
              className="absolute bottom-0 top-0 left-0 right-0 flex"
            >
              <div style={{ width: `${(selfCount / selfTotal) * 100}%` }}></div>
              {item.children
                .filter((it) => (presenceData.get(it.id) ?? 0) != 0)
                .map((it) => (
                  <div
                    key={it.id}
                    className={it.fill ?? it.color}
                    style={{
                      width: `calc(${((presenceData.get(it.id) ?? 0) / selfTotal) * 100}%)`,
                    }}
                  />
                ))}
            </div>
            <HideIf condition={selfTotal == 0}>
              <span aria-hidden="true" className="absolute inset-0">
                <HideIfNotFullyVisible
                  className={`absolute bg-inherit pl-1 font-bold ${selfCount == 0 ? "text-fg" : "text-bg_h"}`}
                >
                  {selfTotal}x
                </HideIfNotFullyVisible>
              </span>
            </HideIf>
            <div aria-hidden="true" className="dropdown-content font-bold">
              <HideIf condition={selfCount == 0}>
                <div>
                  {t(getAttendanceLabelKeyTrends(item.id))}:{" "}
                  <span className={item.color + " rounded-md text-bg_h px-1"}>
                    {selfCount}x
                  </span>
                </div>
              </HideIf>
              {item.children
                .filter((it) => (presenceData.get(it.id) ?? 0) != 0)
                .map((it) => (
                  <div key={it.id}>
                    {t(getAttendanceLabelKeyTrends(it.id))}:{" "}
                    <span
                      className={`${it.fill ?? it.color} rounded-md px-1 ${it.fill ? "text-fg" : "text-bg_h"}`}
                    >
                      {presenceData.get(it.id)}x
                    </span>
                  </div>
                ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
