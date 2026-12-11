import {
  getAttendanceOption,
} from "../../js/utils/colorUtils";
import { cn } from "../../js/utils/tw";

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
