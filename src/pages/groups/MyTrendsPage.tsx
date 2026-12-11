import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useGroup } from "../../js/context/group/useGroup.ts";
import { StatTile } from "../../components/groups/analytics/StatTile.tsx";
import { AnalyticsCard } from "../../components/groups/analytics/AnalyticsCard.tsx";
import { WeekComparisonDonuts } from "../../components/groups/analytics/WeekComparisonDonuts.tsx";
import {
  AttendanceCalendarBlock,
  CheckpointNameSelector,
} from "../../components/groups/analytics/AttendanceCalendarBlock.tsx";
import { MoodTrendBlock } from "../../components/groups/analytics/MoodTrendBlock.tsx";
import { YearlyAttendanceBlock } from "../../components/groups/analytics/YearlyAttendanceBlock.tsx";
import {
  useAttendanceMonth,
  useFirstDataMonth,
  useMonthNavigation,
  useMoodTrend,
  usePeriodAttendance,
  useTrendSummary,
} from "../../js/hooks/analytics/useMyAnalytics.ts";
import { parseLocalYearMonth } from "../../js/utils/analyticsUtils.ts";
import ActionButton from "../../components/generic/buttons/ActionButton.tsx";
import { faDownload } from "@fortawesome/free-solid-svg-icons";
import { useModalState } from "../../js/hooks/useModalState.ts";
import { ExportAnalyticsModal } from "../../components/modals/ExportAnalyticsModal.tsx";

const monthNavBtn =
  "btn flex-none bg-bg1 rounded-full size-8 p-0 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-bg1 disabled:active:bg-bg1";

export function MyTrendsPage() {
  const { t, i18n } = useTranslation();
  const group = useGroup();
  const exportModalState = useModalState();

  const summary = useTrendSummary(group.id);
  const mood = useMoodTrend(group.id);
  const period = usePeriodAttendance(group.id);

  // Calendar
  const month = useMonthNavigation(useFirstDataMonth(group.id));
  const [selectedCheckpoint, setSelectedCheckpoint] = useState<string | null>(
    null,
  );
  const attendance = useAttendanceMonth(group.id, month.yearMonth);
  const checkpointNames = attendance.data?.checkpointNames ?? [];
  // A month without the selected checkpoint falls back to the first checkpoint of that month
  const checkpoint =
    selectedCheckpoint != null && checkpointNames.includes(selectedCheckpoint)
      ? selectedCheckpoint
      : (checkpointNames[0] ?? null);
  const rawMonthLabel = new Intl.DateTimeFormat(i18n.language, {
    month: "long",
    year: "numeric",
  }).format(parseLocalYearMonth(month.yearMonth));
  // Dutch month names are lowercase by default; capitalise the first letter for the title
  const monthLabel =
    rawMonthLabel.charAt(0).toUpperCase() + rawMonthLabel.slice(1);

  const onTimeNow =
    summary.data && !summary.data.current.empty
      ? summary.data.current.onTime
      : null;
  const starsAverage = summary.data?.starsAverage;

  return (
    <div className="vertical gap-4">
      <title>{t("title.myTrends")}</title>

      <div className="card flex items-center justify-between">
        <h2>{t("analytics.header")}</h2>
        <ActionButton
          onClick={exportModalState.open}
          labelTranslationKey="actions.export"
          icon={faDownload}
        />
      </div>

      {/* The 3 stat tiles at the top of the page */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <StatTile
          label={t("generic.attendance.onTime")}
          value={onTimeNow ?? "–"}
          unit={onTimeNow != null ? "%" : undefined}
          sublabel={t("analytics.stats.onTimeRateTrendSuffix")}
          trend={summary.data?.trend}
          trendValue={summary.data?.value}
        />
        <StatTile
          label={t("analytics.stats.presentThisMonth")}
          value={summary.data?.presentPct ?? "–"}
          unit={summary.data ? "%" : undefined}
          sublabel={
            summary.data &&
            t("analytics.stats.presentThisMonthSublabelLive", {
              present: summary.data.presentThisMonth,
              total: summary.data.totalThisMonth,
            })
          }
        />
        <StatTile
          label={t("analytics.stats.selfReflection")}
          value={starsAverage?.toLocaleString(i18n.language) ?? "–"}
          unit={starsAverage != null ? "★" : undefined}
          sublabel={
            summary.data &&
            (summary.data.starsCount > 0
              ? t("analytics.stats.selfReflectionSublabelLive", {
                  count: summary.data.starsCount,
                })
              : t("generic.noData"))
          }
        />
      </div>

      {/* Doughnut charts */}
      <AnalyticsCard
        title={t("generic.attendance.onTime")}
        subtitle={t("analytics.onTimeSubtitle")}
        state={summary}
      >
        {(data) => <WeekComparisonDonuts {...data} />}
      </AnalyticsCard>

      {/* Each card is at least 20rem wide, so on small screens they wrap below each other */}
      <div className="horizontal gap-3.5 flex-wrap items-stretch *:basis-80">
        {/* Calendar */}
        <AnalyticsCard
          title={
            <>
              <button
                type="button"
                className={monthNavBtn}
                disabled={!month.canPrev}
                onClick={month.prev}
                aria-label={t("calendar.prevMonth")}
              >
                ‹
              </button>
              {/* The title wraps normally; only a long checkpoint name is truncated, so the next-month button stays inside the card */}
              <span className="min-w-0">
                {t("analytics.calendarTitlePrefix")}{" "}
                {checkpoint && (
                  <>
                    <span
                      className="inline-block max-w-full truncate align-bottom"
                      title={checkpoint}
                    >
                      {checkpoint}
                    </span>{" "}
                  </>
                )}
                {monthLabel}
              </span>
              <button
                type="button"
                className={monthNavBtn}
                disabled={!month.canNext}
                onClick={month.next}
                aria-label={t("calendar.nextMonth")}
              >
                ›
              </button>
            </>
          }
          subtitle={t("analytics.calendarSubtitle")}
          actions={
            checkpoint && (
              <CheckpointNameSelector
                value={checkpoint}
                options={checkpointNames}
                onChange={setSelectedCheckpoint}
              />
            )
          }
          state={attendance}
        >
          {(data) => (
            <AttendanceCalendarBlock {...data} checkpoint={checkpoint} />
          )}
        </AnalyticsCard>

        {/* Mood chart */}
        <AnalyticsCard
          title={t("analytics.mood")}
          subtitle={t("analytics.moodSubtitle")}
          state={mood}
        >
          {(data) => <MoodTrendBlock {...data} />}
        </AnalyticsCard>
      </div>

      {/* Attendance chart */}
      <AnalyticsCard
        title={t("analytics.yearly")}
        subtitle={t("analytics.yearlySubtitle")}
        state={period}
      >
        {(data) => <YearlyAttendanceBlock {...data} />}
      </AnalyticsCard>
      {exportModalState.isOpen && (
        <ExportAnalyticsModal state={exportModalState} groupId={group.id} />
      )}
    </div>
  );
}
