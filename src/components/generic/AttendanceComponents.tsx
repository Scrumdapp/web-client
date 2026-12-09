import { Fragment, memo } from "react";
import { useTranslation } from "react-i18next";
import {
  attendanceOptions,
  getAttendanceLabelKey,
  getAttendanceOption,
} from "../../js/utils/colorUtils";
import { cn } from "../../js/utils/tw";
import { TribeCheckpointPresence } from "../../js/models/tribe";

const ATTENDANCE_ORDER = attendanceOptions.map((opt) => opt.value);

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

export const AttendanceCircleBar = memo(
  ({
    groupName,
    presences,
  }: {
    groupName: string;
    presences: TribeCheckpointPresence[];
  }) => {
    const { t } = useTranslation();
    const sorted = [...presences].sort(
      (a, b) =>
        ATTENDANCE_ORDER.indexOf(a.presence) -
        ATTENDANCE_ORDER.indexOf(b.presence),
    );

    const tooltipRows = attendanceOptions
      .map((opt) => ({
        ...opt,
        names: presences
          .filter((p) => p.presence === opt.value)
          .map((r) => r.name),
      }))
      .filter((row) => row.names.length > 0);

    const summary = tooltipRows
      .map(
        (row) =>
          `${t(row.labelKey)} (${row.names.length}): ${row.names.join(", ")}`,
      )
      .join("; ");

    return (
      <div
        tabIndex={0}
        role="img"
        aria-label={`${groupName}: ${summary}`}
        onKeyDown={(e) => e.key === "Escape" && e.currentTarget.blur()}
        className="attendance-bar w-fit flex flex-wrap items-center justify-center gap-1 p-2 rounded-lg outline-none transition-colors hover:bg-bg2 focus-visible:bg-bg2"
      >
        {sorted.map((p, i) => (
          <AttendanceCircle key={i} value={p.presence} />
        ))}
        <div
          className="attendance-tooltip w-64 p-3 bg-bg border border-fg4 rounded-lg shadow-lg text-sm text-fg"
          aria-hidden
        >
          <span className="block font-bold mb-1.5">{groupName}</span>
          <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-2.5">
            {tooltipRows.map((row) => (
              <Fragment key={row.labelKey}>
                <AttendanceCircle value={row.value} />
                <span>{t(row.labelKey)}</span>
                <span className="font-bold">{row.names.length}</span>

                <span className="col-start-2 col-span-2 mb-1.5 leading-snug text-fg3">
                  {row.names.join(", ")}
                </span>
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    );
  },
);
