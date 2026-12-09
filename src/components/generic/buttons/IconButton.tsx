import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";
import { cn } from "../../../js/utils/tw";
import { faHourglass } from "@fortawesome/free-solid-svg-icons";

type IconButtonLabel =
  | { labelTranslationKey: string; ariaLabel?: string }
  | { labelTranslationKey?: undefined; ariaLabel: string };

type IconButtonProps = IconButtonLabel & {
  onClick?: () => void;
  icon?: IconProp | null;
  type?: "submit" | "button";
  formId?: string;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  iconClassName?: string;
  ariaExpanded?: boolean;
  ariaControls?: string;
};

const IconButton = ({
  onClick,
  labelTranslationKey,
  ariaLabel,
  ariaExpanded,
  ariaControls,
  icon,
  type = "button",
  formId,
  disabled = false,
  loading = false,
  className = "",
  iconClassName = "",
}: IconButtonProps) => {
  const { t } = useTranslation();
  const iconOnly = labelTranslationKey === undefined && icon;
  const isSecondaryButton = className.includes("btn-secondary");

  return (
    <button
      onClick={onClick}
      form={formId}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
      aria-busy={loading || undefined}
      className={cn(
        "btn border min-h-6 min-w-6",
        className,
        !isSecondaryButton && "bg-bg_h hover:bg-bg2 active:bg-bg3",
        iconOnly && "aspect-square",
      )}
    >
      {icon && !loading && (
        <FontAwesomeIcon icon={icon} className={cn("icon", iconClassName)} />
      )}
      {loading ? (
        <FontAwesomeIcon icon={faHourglass} className="loading-spinner" />
      ) : labelTranslationKey ? (
        t(labelTranslationKey)
      ) : null}
    </button>
  );
};

export default IconButton;
