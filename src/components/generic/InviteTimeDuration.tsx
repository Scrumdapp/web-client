import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { useEffect, useState } from "react";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";

type TimeDurationDropdownMenuProps = {
  value?: number | null;
  onChange?: (value: number | null) => void;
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
}: TimeDurationDropdownMenuProps) {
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
    InviteTimeDuration.find((opt) => opt.hours === localValue) ??
    InviteTimeDuration[0];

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
  );
}
