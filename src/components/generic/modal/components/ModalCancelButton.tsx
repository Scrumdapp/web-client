import * as React from "react";
import ModalContext from "./ModalContext.tsx";
import { faRotateLeft } from "@fortawesome/free-solid-svg-icons";
import { IconProp } from "@fortawesome/fontawesome-svg-core";
import IconButton from "../../buttons/IconButton.tsx";

export default function ModalCancelButton({
  icon = faRotateLeft,
  labelTranslationKey = "actions.cancel",
}: {
  icon?: IconProp | null;
  labelTranslationKey?: string;
}) {
  const modal = React.useContext(ModalContext);

  if (!modal) {
    throw new Error("ModalCloseButton must be used inside <Modal>");
  }

  return (
    <IconButton
      icon={icon}
      labelTranslationKey={labelTranslationKey}
      onClick={modal.state.close}
      iconClassName="text-gray"
    />
  );
}
