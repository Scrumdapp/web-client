import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { parseWeekDay, parseWeekDayMobile } from "../../../js/utils/timeUtils";
import { parseScrumdappDate } from "../../../js/utils/scrumdappDate";
import { memo } from "react";

export default memo(function DaySwitcher({
  date,
  prevDate,
  nextDate,
  currentDate,
  previousUrl,
  nextUrl,
}: {
  date: string;
  prevDate: string;
  nextDate: string;
  currentDate: string;
  previousUrl: string;
  nextUrl: string;
}) {
  const { t } = useTranslation();
  return (
    <div className="horizontal items-center sm:gap-2">
      <Link
        to={previousUrl}
        className="btn min-w-6 min-h-6"
        aria-label={`${t("a11y.checkpoint.previousDay")}: ${prevDate}`}
      >
        <FontAwesomeIcon icon={faChevronDown} className="rotate-90" />
      </Link>
      <h2 className="text-xl md:text-2xl w-fit md:w-3xs flex justify-center">
        <span className="md:hidden">
          {t(parseWeekDayMobile(parseScrumdappDate(date).getUTCDay()))}
        </span>
        <span className="hidden md:inline">
          {t(parseWeekDay(parseScrumdappDate(date).getUTCDay()))}
        </span>
        &nbsp;{date}
      </h2>
      {date === currentDate ? (
        <div className={`btn opacity-50 pointer-events-none`}>
          <FontAwesomeIcon icon={faChevronDown} className="rotate-270" />
        </div>
      ) : (
        <Link
          to={nextUrl}
          className="btn min-w-6 min-h-6"
          aria-label={`${t("a11y.checkpoint.nextDay")}: ${nextDate}`}
        >
          <FontAwesomeIcon icon={faChevronDown} className="rotate-270" />
        </Link>
      )}
    </div>
  );
});
