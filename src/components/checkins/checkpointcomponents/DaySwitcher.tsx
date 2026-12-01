import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { parseWeekDay, parseWeekDayMobile } from "../../../js/utils/timeUtils";
import { parseScrumdappDate } from "../../../js/utils/scrumdappDate";
import { memo } from "react";

const DaySwitcher = memo(
  ({
    date,
    currentDate,
    previousUrl,
    nextUrl,
  }: {
    date: string;
    currentDate: string;
    previousUrl: string;
    nextUrl: string;
  }) => {
    const { t } = useTranslation();
    return (
      <div className="horizontal items-center gap-2">
        <Link
          to={previousUrl}
          className="btn rounded-md border bg-bg_h hover:bg-bg2"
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
          <div
            className={`bg-bg_h btn rounded-md border hover:bg-bg2 opacity-50 pointer-events-none`}
          >
            <FontAwesomeIcon icon={faChevronDown} className="rotate-270" />
          </div>
        ) : (
          <Link
            to={nextUrl}
            className="bg-bg_h btn rounded-md border hover:bg-bg2"
          >
            <FontAwesomeIcon icon={faChevronDown} className="rotate-270" />
          </Link>
        )}
      </div>
    );
  },
);

export default DaySwitcher;
