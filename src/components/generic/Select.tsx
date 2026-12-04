import {
  Field,
  Label,
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import {
  Children,
  createContext,
  isValidElement,
  useContext,
  ReactElement,
  ReactNode,
} from "react";
import { cn } from "../../js/utils/tw.ts";

const OptionClassNameContext = createContext<string | undefined>(undefined);

export function SelectOption<T>({
  value,
  className,
  children,
}: {
  value: T;
  className?: string;
  children: ReactNode;
}) {
  const optionClassName = useContext(OptionClassNameContext);
  return (
    <ListboxOption
      value={value}
      className={cn(
        "btn-attendance-dropdown py-1.5",
        optionClassName,
        className,
      )}
    >
      {children}
    </ListboxOption>
  );
}

type OptionElement<T> = ReactElement<{
  value: T;
  className?: string;
  children?: ReactNode;
}>;

interface SelectProps<T> {
  label: string;
  hideLabel?: boolean;
  labelClassName?: string;
  value: T;
  onChange: (value: T) => void;
  children: ReactNode;
  buttonContent?: ReactNode;
  buttonClassName?: string;
  optionsClassName?: string;
  optionClassName?: string;
  className?: string;
  chevronClassName?: string;
  disabled?: boolean;
  describedBy?: string;
  invalid?: boolean;
}

export function Select<T>({
  label,
  hideLabel = false,
  labelClassName,
  value,
  onChange,
  children,
  buttonContent,
  buttonClassName,
  optionsClassName,
  optionClassName,
  className,
  chevronClassName,
  disabled,
  describedBy,
  invalid,
}: SelectProps<T>) {
  const optionElements = Children.toArray(children).filter(
    isValidElement,
  ) as unknown as OptionElement<T>[];
  const selected = optionElements.find(
    (option) => option.props.value === value,
  );

  return (
    <Field disabled={disabled} className={cn("relative w-full", className)}>
      <Label
        className={cn(hideLabel ? "sr-only" : "block mb-1", labelClassName)}
      >
        {label}
      </Label>
      <OptionClassNameContext.Provider value={optionClassName}>
        <Listbox value={value} onChange={onChange} disabled={disabled}>
          <ListboxButton
            className={cn(
              "btn-attendance border cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
              buttonClassName,
            )}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
            onKeyDown={(event) => {
              if (event.key !== "Enter") return;
              // Headless UI opens the list from the click Enter produces, but it
              // cancels that click in its own keypress handler and has no Enter
              // case in its keydown handler, so Enter never opens the list.
              // Replay it as Space, which it does handle.
              event.preventDefault();
              event.currentTarget.dispatchEvent(
                new KeyboardEvent("keydown", {
                  key: " ",
                  bubbles: true,
                  cancelable: true,
                }),
              );
            }}
          >
            {buttonContent ?? (
              <span
                className={cn("text-left truncate", selected?.props.className)}
              >
                {selected?.props.children}
              </span>
            )}
            <FontAwesomeIcon
              icon={faChevronDown}
              className={cn("shrink-0", chevronClassName)}
            />
          </ListboxButton>
          <ListboxOptions
            transition
            className={cn(
              "absolute z-10 mt-2 border rounded-md bg-bg_h w-full py-1 focus:outline-none",
              optionsClassName,
            )}
          >
            {children}
          </ListboxOptions>
        </Listbox>
      </OptionClassNameContext.Provider>
    </Field>
  );
}
