import { IconProp } from "@fortawesome/fontawesome-svg-core";
import IconButton from "./IconButton";
import { cn } from "../../../js/utils/tw";

/*

aria label props required

*/

const ActionButton = ({
  labelTranslationKey,
  onClick,
  icon,
  disabled = false,
  loading = false,
  type = "button",
  formId,
  className,
}: {
  labelTranslationKey: string;
  onClick?: () => void;
  icon?: IconProp;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  formId?: string;
  type?: "submit" | "button";
}) => {
  return (
    <IconButton
      labelTranslationKey={labelTranslationKey}
      type={type}
      icon={icon}
      formId={formId}
      onClick={onClick}
      disabled={disabled}
      loading={loading}
      className={cn("btn-secondary min-h-10 min-w-20", className)}
    />
  );
};

export default ActionButton;
