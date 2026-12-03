import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";
import { cn } from "../../../js/utils/tw";
import { faHourglass } from "@fortawesome/free-solid-svg-icons";

/*

aria label props required

*/

const IconButton = ({
  onClick,
  labelTranslationKey,
  icon,
  type = "button",
  formId,
  disabled = false,
  loading = false,
  className = "",
  iconClassName = "",
}: {
  onClick?: () => void;
  labelTranslationKey?: string;
  icon?: IconProp | null;
  type?: "submit" | "button";
  formId?: string;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  iconClassName?: string;
}) => {
  const { t } = useTranslation();
  const iconOnly = labelTranslationKey === undefined && icon;
  const isSecondaryButton = className.includes("btn-secondary");

  return (
    <button
      onClick={onClick}
      form={formId}
      type={type}
      disabled={disabled}
      className={cn(
        "btn border",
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
