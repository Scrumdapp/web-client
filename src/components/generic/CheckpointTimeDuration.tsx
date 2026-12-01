import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { useEffect, useState } from "react";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";

type CheckpointTimeDurationDropdownMenuProps = {
  value?: number | null;
  onChange?: (value: number | null) => void;
};

const minutesPerUnit: Record<string, number> = {
  "time.minute": 1,
  "time.hour": 60,
  "time.day": 24 * 60,
  "time.week": 7 * 24 * 60,
  "time.month": 30 * 24 * 60,
};

export const CheckpointTimeDuration = [
  { labelKey: "time.minute", count: 5 },
  { labelKey: "time.minute", count: 10 },
  { labelKey: "time.minute", count: 15 },
  { labelKey: "time.minute", count: 20 },
  { labelKey: "time.minute", count: 30 },
  { labelKey: "time.hour", count: 1 },
].map((opt) => ({ ...opt, minutes: minutesPerUnit[opt.labelKey] * opt.count }));

export function CheckpointTimeDurationDropdownMenu({
  value,
  onChange,
}: CheckpointTimeDurationDropdownMenuProps) {
  const { t } = useTranslation();
  const [localValue, setLocalValue] = useState<number | null>(value ?? null);

  const updateValue = (value: number | null) => {
    setLocalValue(value);
    onChange?.(value);
  };

  useEffect(() => {
    setLocalValue(value ?? null);
  }, [value]);

  const currentOption =
    CheckpointTimeDuration.find((opt) => opt.minutes === localValue) ??
    CheckpointTimeDuration[0];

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
          {CheckpointTimeDuration.map((opt) => (
            <MenuItem
              key={opt.minutes}
              as="button"
              type="button"
              onClick={() => updateValue(opt.minutes)}
              className="btn-attendance-dropdown py-1"
            >
              {t(opt.labelKey, { count: opt.count })}
            </MenuItem>
          ))}
        </div>
      </MenuItems>
    </Menu>
  );
}
