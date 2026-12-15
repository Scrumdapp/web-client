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

export const TribeCalendar = ({ tribeId }: { tribeId: number }) => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const ymParam = searchParams.get("month") ?? "";
  const currentYearMonth = isYearMonth(ymParam)
    ? ymParam
    : getYearMonth(new Date());
  const yearMonth = isYearMonth(ymParam) ? ymParam : getYearMonth(new Date());
  const yearMonthDate = parseYearMonth(currentYearMonth);

  const getMonths = useApi(ScrumdappApi.getTribeCheckpointMonths(), {
    fetchOnCreated: [tribeId],
  });
  const getDates = useApi(ScrumdappApi.getTribeCheckpointDatesInMonth(), {
    fetchOnCreated: [tribeId, yearMonth],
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
            `/tribes/${tribeId}/calendar?month=${month}`
          }
          yearMonthDate={yearMonthDate}
          currentYearMonth={currentYearMonth}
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
            `/tribes/${tribeId}?date=${date}`
          }
        />
      ) : (
        <p className="mt-5 text-fg3 text-center">{t("calendar.noDates")}</p>
      )}
    </div>
  );
};
