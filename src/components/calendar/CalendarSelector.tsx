import { memo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getYearMonth,
  nextMonth,
  parseMonthText,
  parseYearMonth,
  previousMonth,
} from "../../js/utils/timeUtils";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";
import { Select, SelectOption } from "../generic/Select";

export const CalendarSelector = memo(
  ({
    yearMonthDate,
    currentYearMonth,
    formatUrl,
    months = [],
  }: {
    yearMonthDate: Date;
    currentYearMonth: string;
    formatUrl: (url: string) => string;
    months: string[];
  }) => {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const monthLabel = (date: Date) => {
      const key = parseMonthText(date.getMonth());
      return key ? t(key) : "";
    };

    const goToMonth = (month: string | null) => {
      if (month != null) {
        const url = formatUrl(month);
        navigate(url);
      }
    };

    return (
      <div className="horizontal">
        <div className="flex-1 flex justify-start">
          {months.some(
            (it) => it == getYearMonth(previousMonth(yearMonthDate)),
          ) ? (
            <Link
              className="btn"
              to={formatUrl(getYearMonth(previousMonth(yearMonthDate)))}
            >
              <FontAwesomeIcon icon={faArrowLeft} className="text-blue" />
              {monthLabel(previousMonth(yearMonthDate))}
            </Link>
          ) : (
            <span className="inline-block cursor-not-allowed">
              <span className="btn pointer-events-none text-gray!">
                <FontAwesomeIcon icon={faArrowLeft} />
                {monthLabel(previousMonth(yearMonthDate))}
              </span>
            </span>
          )}
        </div>

        <div className="flex-1 flex justify-center items-center">
          <Select
            label={t("calendar.month")}
            hideLabel
            value={currentYearMonth}
            onChange={goToMonth}
            buttonContent={<span>{monthLabel(yearMonthDate)}</span>}
          >
            {months.map((m) => (
              <SelectOption key={m} value={m}>
                {monthLabel(parseYearMonth(m))}
              </SelectOption>
            ))}
          </Select>
        </div>

        <div className="flex-1 flex justify-end">
          {months.some((it) => it == getYearMonth(nextMonth(yearMonthDate))) ? (
            <Link
              className="btn"
              to={formatUrl(getYearMonth(nextMonth(yearMonthDate)))}
            >
              {monthLabel(nextMonth(yearMonthDate))}
              <FontAwesomeIcon icon={faArrowRight} className="text-blue" />
            </Link>
          ) : (
            <span className="inline-block cursor-not-allowed">
              <span className="btn pointer-events-none text-gray!">
                {monthLabel(nextMonth(yearMonthDate))}
                <FontAwesomeIcon icon={faArrowRight} />
              </span>
            </span>
          )}
        </div>
      </div>
    );
  },
);
