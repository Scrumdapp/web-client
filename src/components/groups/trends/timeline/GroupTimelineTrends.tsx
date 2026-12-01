import { memo, useEffect } from "react";
import { useGroup } from "../../../../js/context/group/useGroup";
import { ScrumdappApi } from "../../../../js/hooks/api/scrumdappApi";
import { useApi } from "../../../../js/hooks/api/useApi";
import { GroupUser } from "../../../../js/models/group";
import { LoadScreen } from "../../../generic/LoadScreen";
import { ErrorScreen } from "../../../generic/ErrorScreen";
import {
  attendanceOptions,
  isVerifiedAttendance,
} from "../../../../js/utils/colorUtils";
import { RenderCumulativeGraph } from "./Cumulative";
import { RenderTimelineGraph } from "./Periodic";
import { ApiError } from "../../../../js/hooks/api/apiError";
import { useTranslation } from "react-i18next";
import { cn } from "../../../../js/utils/tw.ts";

export enum GroupTimelineDisplayType {
  Periodic,
  Cumulative,
}

export interface GroupTimelineTrendsProps {
  users: GroupUser[];
  from: string;
  to: string;
  display: GroupTimelineDisplayType;
}

export function getGroupTimelineHeight(users: GroupUser[]) {
  return users.length * 2 + 2.5 + "rem";
}

export const GroupTimelineTrends = memo(
  ({ users, from, to, display }: GroupTimelineTrendsProps) => {
    const { t } = useTranslation();
    const getGroupTimelineTrends = useApi(
      ScrumdappApi.getGroupTimelineTrends(),
    );
    const group = useGroup();

    useEffect(() => {
      getGroupTimelineTrends.runCommand(group.id, from, to);
    }, [group.id, from, to]);

    let component = null;

    if (getGroupTimelineTrends.loading) {
      component = <LoadScreen />;
    } else if (getGroupTimelineTrends.error) {
      component = <ErrorScreen error={getGroupTimelineTrends.error} />;
    } else if (getGroupTimelineTrends.data == null) {
      component = <LoadScreen />;
    } else if (getGroupTimelineTrends.data.trends.length == 0) {
      component = (
        <ErrorScreen error={new ApiError(999, t("generic.noData"))} />
      );
    } else if (display == GroupTimelineDisplayType.Cumulative) {
      component = (
        <RenderCumulativeGraph
          users={users}
          data={getGroupTimelineTrends.data}
        />
      );
    } else {
      component = (
        <RenderTimelineGraph users={users} data={getGroupTimelineTrends.data} />
      );
    }

    return (
      <>
        <div
          className="vertical"
          style={{ height: getGroupTimelineHeight(users) }}
        >
          {component}
        </div>
        <div className="horizontal gap-4 flex-wrap border border-gray! rounded-md mt-2 p-2 w-full justify-evenly text-sm md:text-base">
          {attendanceOptions.map((it) => (
            <div className="horizontal gap-2 items-center">
              <div
                className={cn(
                  "w-4 h-4 rounded-sm",
                  it.background,
                  isVerifiedAttendance(it.value) && "timeline-verified",
                )}
              ></div>
              <p className="text-fg2 text-sm md:text-base">
                {t(it.labelKey) === "---"
                  ? t("generic.noData")
                  : t(it.labelKey)}
              </p>
            </div>
          ))}
        </div>
      </>
    );
  },
);
