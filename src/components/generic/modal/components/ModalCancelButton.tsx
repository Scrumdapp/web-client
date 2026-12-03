import * as React from "react";
import ModalContext from "./ModalContext.tsx";
import { faRotateLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";
import { IconProp } from "@fortawesome/fontawesome-svg-core";

export default function ModalCancelButton({
  icon = faRotateLeft,
  labelTranslationKey = "actions.cancel",
}: {
  icon?: IconProp | null;
  labelTranslationKey?: string;
}) {
  const { t } = useTranslation();
  const modal = React.useContext(ModalContext);

  if (!modal) {
    throw new Error("ModalCloseButton must be used inside <Modal>");
  }

  return (
    <button onClick={modal.close} className="btn border">
      {icon && <FontAwesomeIcon icon={icon} className="text-gray" />}
      {t(labelTranslationKey)}
    </button>
  );
}
