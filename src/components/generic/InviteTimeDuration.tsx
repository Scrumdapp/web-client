import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Select, SelectOption } from "./Select.tsx";

type TimeDurationDropdownMenuProps = {
  value?: number | null;
  onChange?: (value: number | null) => void;
  label?: string;
  hideLabel?: boolean;
};

const hoursPerUnit: Record<string, number> = {
  "time.hour": 1,
  "time.day": 24,
  "time.week": 7 * 24,
  "time.month": 30 * 24,
};

const hoursPerUnit: Record<string, number> = {
  "time.hour": 1,
  "time.day": 24,
  "time.week": 7 * 24,
  "time.month": 30 * 24,
};

export const InviteTimeDuration = [
  { labelKey: "time.hour", count: 12 },
  { labelKey: "time.day", count: 1 },
  { labelKey: "time.day", count: 2 },
  { labelKey: "time.day", count: 3 },
  { labelKey: "time.week", count: 1 },
].map((opt) => ({ ...opt, hours: hoursPerUnit[opt.labelKey] * opt.count }));

export function InviteTimeDurationDropdownMenu({
  value,
  onChange,
  label,
  hideLabel,
}: TimeDurationDropdownMenuProps) {
  const { t } = useTranslation();
  const [localValue, setLocalValue] = useState<number>(
    value ?? InviteTimeDuration[0].hours,
  );

  const updateValue = (value: number) => {
    setLocalValue(value);
    onChange?.(value);
  };

  useEffect(() => {
    setLocalValue(value ?? InviteTimeDuration[0].hours);
  }, [value]);

  return (
    <Menu as="div" className="relative w-full">
      <MenuButton className="btn-attendance border cursor-pointer h-10.5!">
        <span className="text-left">
          {t(currentOption.labelKey, { count: currentOption.count })}
        </span>
        <FontAwesomeIcon icon={faChevronDown} className="shrink-0" />
      </MenuButton>
      <MenuItems
        transition
        className="absolute z-10 mt-2 border rounded-md bg-bg w-full py-1"
      >
        <div>
          {InviteTimeDuration.map((opt) => (
            <MenuItem
              key={opt.hours}
              as="button"
              type="button"
              onClick={() => updateValue(opt.hours)}
              className="btn-attendance-dropdown py-1"
            >
              {t(opt.labelKey, { count: opt.count })}
            </MenuItem>
          ))}
        </div>
      </MenuItems>
    </Menu>
    <Select
      label={label ?? t("a11y.checkpointModal.duration")}
      hideLabel={hideLabel}
      value={localValue}
      onChange={updateValue}
      buttonClassName="h-10.5!"
    >
      {InviteTimeDuration.map((opt) => (
        <SelectOption key={opt.hours} value={opt.hours}>
          {t(opt.labelKey)}
        </SelectOption>
      ))}
    </Select>
  );
}
