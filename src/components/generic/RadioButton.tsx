import { ComponentProps } from "react";
import { cn } from "../../js/utils/tw";

export function Radio({ className, ...props }: ComponentProps<"input">) {
  return (
    <span className={cn("checkbox", className)}>
      <input {...props} type="radio" />
      <span className="checkbox-mark" aria-hidden>
        <span className="size-2 rounded-full bg-current" />
      </span>
    </span>
  );
}
