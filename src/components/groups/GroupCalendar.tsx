import { ScrumdappApi } from "../../js/hooks/api/scrumdappApi";
import { useSearchParams } from "react-router-dom";
import {
  getYearMonth,
  isYearMonth,
  parseYearMonth,
} from "../../js/utils/timeUtils";
import { useTranslation } from "react-i18next";
import { useApi } from "../../js/hooks/api/useApi";
import { LoadScreen } from "../generic/LoadScreen";
import { Calendar } from "../calendar/Calendar";
import { CalendarSelector } from "../calendar/CalendarSelector";
import { ErrorScreen } from "../generic/ErrorScreen";

export const GroupCalendar = ({ groupId }: { groupId: number }) => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const ymParam = searchParams.get("month") ?? "";
  const yearMonth = isYearMonth(ymParam) ? ymParam : getYearMonth(new Date());
  const yearMonthDate = parseYearMonth(yearMonth);

  const getMonths = useApi(ScrumdappApi.getCheckpointMonths(), {
    fetchOnCreated: [groupId],
  });
  const getDates = useApi(ScrumdappApi.getGroupCheckpointDatesInMonth(), {
    fetchOnCreated: [groupId, yearMonth],
  });

  const months = getMonths.data ?? [];
  const dates = getDates.data;

  const error = getMonths.error ?? getDates.error;

  if (error) {
    return (
      <div className="card p-1 md:p-4">
        <ErrorScreen error={error} />
      </div>
    );
  }

  return (
    <div className="card p-1 md:p-4">
      {getMonths.loading ? (
        <LoadScreen />
      ) : (
        <CalendarSelector
          formatUrl={(month: string) =>
            `/groups/${groupId}/calendar?month=${month}`
          }
          yearMonthDate={yearMonthDate}
          currentYearMonth={yearMonth}
          months={months}
        />
      )}
      {getDates.loading ? (
        <LoadScreen />
      ) : dates ? (
        <Calendar
          yearMonth={yearMonth}
          dates={dates}
          formatCalendarDateUrl={(date: string) =>
            `/groups/${groupId}?date=${date}`
          }
        />
      ) : (
        <p className="mt-5 text-fg3 text-center">{t("calendar.noDates")}</p>
      )}
    </div>
  );
};
