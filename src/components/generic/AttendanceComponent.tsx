import { useTranslation } from "react-i18next";
import {
  attendanceOptions,
  getAttendanceLabelKey,
  getAttendanceOption,
} from "../../js/utils/colorUtils";
import { cn } from "../../js/utils/tw";

export const AttendanceLegend = () => {
  const { t } = useTranslation();
  return (
    <div className="card p-4 space-y-2">
      <p>{t("checkpoint.attendance")}:</p>
      <ul className="grid grid-cols-1 sm:grid-cols-3 md:flex items-center flex-wrap gap-3 text-fg3 text-sm">
        {attendanceOptions.map((option) => (
          <li key={option.value} className="flex items-center gap-2">
            <AttendanceCircle value={option.value} />
            <span>{t(getAttendanceLabelKey(option.value, true))}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const AttendanceCircle = ({
  value,
}: {
  value: string | null | undefined;
}) => {
  const option = getAttendanceOption(value);
  return option.value === null ? (
    <div
      className={cn("size-3 rounded-full bg-bg2 border", option.border)}
      aria-hidden
    />
  ) : (
    <div className={cn("size-3 rounded-full", option.background)} aria-hidden />
  );
};
