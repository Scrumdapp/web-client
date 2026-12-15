import {
  firstDayOfMonth,
  getWeekEnd,
  getWeekNumber,
  getWeeksBetween,
  getWeekStart,
  lastDayOfMonth,
  parseYearMonth,
  WEEK,
} from "../../js/utils/timeUtils";
import { memo } from "react";
import { CalendarDate } from "./CalendarDate";
import { useTranslation } from "react-i18next";
import { SessionDates } from "../../js/models/checkpoint";

export interface CalendarProps {
  yearMonth: string;
  dates: SessionDates;
  formatCalendarDateUrl: (date: string) => string;
}

export const Calendar = memo(
  ({ yearMonth, dates, formatCalendarDateUrl }: CalendarProps) => {
    const { t, i18n } = useTranslation();

    const yearMonthDate = parseYearMonth(yearMonth);
    const monthLabel = new Intl.DateTimeFormat(i18n.resolvedLanguage ?? "en", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(yearMonthDate);
    const monthStart = firstDayOfMonth(yearMonthDate);
    const firstDay = getWeekStart(firstDayOfMonth(monthStart));
    const lastDay = getWeekEnd(lastDayOfMonth(yearMonthDate));
    const weekCount = getWeeksBetween(firstDay, lastDay);

    return (
      <table className="calendar-table">
        <caption className="sr-only">
          {t("calendar.tableCaption", { month: monthLabel })}
        </caption>
        <thead>
          <tr>
            <th scope="col">
              <span className="sr-only">{t("calendar.week")}</span>
            </th>
            <th scope="col">{t("calendar.date.short.mon")}</th>
            <th scope="col">{t("calendar.date.short.tue")}</th>
            <th scope="col">{t("calendar.date.short.wed")}</th>
            <th scope="col">{t("calendar.date.short.thu")}</th>
            <th scope="col">{t("calendar.date.short.fri")}</th>
            <th scope="col">{t("calendar.date.short.sat")}</th>
            <th scope="col">{t("calendar.date.short.sun")}</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: weekCount })
            .map((_, w) => new Date(firstDay.getTime() + w * WEEK))
            .map((weekStart) => (
              <tr key={weekStart.getTime()}>
                <th scope="row" className="text-gray">
                  <span aria-hidden="true">W{getWeekNumber(weekStart)}</span>
                  <span className="sr-only">
                    {t("calendar.weekNumber", {
                      number: getWeekNumber(weekStart),
                    })}
                  </span>
                </th>
                <CalendarDate
                  weekStart={weekStart}
                  offsetDays={0}
                  yearMonth={yearMonth}
                  dates={dates}
                  formatUrl={formatCalendarDateUrl}
                />
                <CalendarDate
                  weekStart={weekStart}
                  offsetDays={1}
                  yearMonth={yearMonth}
                  formatUrl={formatCalendarDateUrl}
                  dates={dates}
                />
                <CalendarDate
                  weekStart={weekStart}
                  offsetDays={2}
                  yearMonth={yearMonth}
                  formatUrl={formatCalendarDateUrl}
                  dates={dates}
                />
                <CalendarDate
                  weekStart={weekStart}
                  offsetDays={3}
                  yearMonth={yearMonth}
                  formatUrl={formatCalendarDateUrl}
                  dates={dates}
                />
                <CalendarDate
                  weekStart={weekStart}
                  offsetDays={4}
                  yearMonth={yearMonth}
                  formatUrl={formatCalendarDateUrl}
                  dates={dates}
                />
                <CalendarDate
                  weekStart={weekStart}
                  offsetDays={5}
                  yearMonth={yearMonth}
                  formatUrl={formatCalendarDateUrl}
                  dates={dates}
                />
                <CalendarDate
                  weekStart={weekStart}
                  offsetDays={6}
                  yearMonth={yearMonth}
                  formatUrl={formatCalendarDateUrl}
                  dates={dates}
                />
              </tr>
            ))}
        </tbody>
      </table>
    );
  },
);
