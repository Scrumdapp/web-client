import { useId, type ComponentPropsWithoutRef } from "react";
import { cn } from "../../js/utils/tw.ts";
import {
  FieldApiErrorMessage,
  hasFieldError,
  type FieldError,
} from "./FieldApiErrorMessage.tsx";

type TextFieldProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "id" | "className" | "aria-invalid" | "aria-describedby"
> & {
  label: string;
  field: string;
  errors: FieldError[] | null | undefined;
  hideLabel?: boolean;
  labelClassName?: string;
  inputClassName?: string;
};

export function TextField({
  label,
  field,
  errors,
  hideLabel = false,
  labelClassName,
  inputClassName = "write-section",
  ...inputProps
}: TextFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const invalid = hasFieldError(errors, field);

  return (
    <>
      <label
        htmlFor={id}
        className={cn(hideLabel && "sr-only", labelClassName)}
      >
        {label}
      </label>
      <input
        id={id}
        className={inputClassName}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? errorId : undefined}
        {...inputProps}
      />
      <FieldApiErrorMessage
        errors={errors ?? null}
        field={field}
        id={errorId}
      />
    </>
  );
}
