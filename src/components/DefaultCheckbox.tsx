import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { DetailedHTMLProps, InputHTMLAttributes } from "react";
import { cn } from "../js/utils/tw";

interface CheckboxProps {
  label?: string;
  subLabel?: string;
}

export function DefaultCheckbox({
  className,
  checked,
  onChange,
  label,
  subLabel,
  ...inputProps
}: DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement> &
  CheckboxProps) {
  return (
    <label className={cn("default-checkbox", className)}>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        {...inputProps}
      />
      <span className="default-checkmark" aria-hidden={true}>
        {checked && <FontAwesomeIcon icon={faCheck} />}
      </span>
      {label && (
        <span className="flex flex-1 items-center justify-between">
          <span>{label}</span>
          {subLabel && <span className="text-sm text-fg3">{subLabel}</span>}
        </span>
      )}
    </label>
  );
}
