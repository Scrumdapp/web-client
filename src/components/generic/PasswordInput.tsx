import { InputProps } from "./Input.tsx";
import { Field, Label, Input as HeadlessInput } from "@headlessui/react";
import { cn } from "../../js/utils/tw.ts";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";

export function PasswordInput({
  label,
  hideLabel = false,
  labelClassName,
  className,
  inputClassName,
  describedBy,
  invalid,
  disabled,
  onChange,
  ...props
}: InputProps) {
  const { t } = useTranslation();
  const [eyeVisible, setEyeVisible] = useState(false);

  return (
    <Field disabled={disabled} className={cn("relative w-full", className)}>
      <Label
        className={cn(hideLabel ? "sr-only" : "block mb-1", labelClassName)}
      >
        {label}
      </Label>
      <div className="relative">
        <HeadlessInput
          {...props}
          disabled={disabled}
          invalid={invalid}
          aria-describedby={describedBy}
          onChange={(event) => {
            setEyeVisible(false);
            onChange?.(event);
          }}
          type={eyeVisible ? "text" : "password"}
          className={cn("disabled:opacity-50 pr-10", inputClassName)}
        />
        <button
          type="button"
          onClick={() => setEyeVisible((visible) => !visible)}
          className="absolute inset-y-0 right-2 flex cursor-pointer items-center"
          aria-label={
            eyeVisible ? t("actions.hidePassword") : t("actions.showPassword")
          }
        >
          <FontAwesomeIcon
            icon={eyeVisible ? faEyeSlash : faEye}
            className="text-fg4 hover:text-fg2"
          />
        </button>
      </div>
    </Field>
  );
}
