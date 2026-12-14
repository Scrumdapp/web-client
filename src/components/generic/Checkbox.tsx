import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ComponentProps } from "react";
import { cn } from "../../js/utils/tw";

export function Checkbox({ className, ...props }: ComponentProps<"input">) {
  return (
    <span className={cn("checkbox", className)}>
      <input {...props} type="checkbox" />
      <span className="checkbox-mark" aria-hidden>
        <FontAwesomeIcon icon={faCheck} />
      </span>
    </span>
  );
}
