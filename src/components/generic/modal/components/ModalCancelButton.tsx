import * as React from "react";
import ModalContext from "./ModalContext.tsx";
import { faRotateLeft } from "@fortawesome/free-solid-svg-icons";
import IconButton from "../../buttons/IconButton.tsx";

export default function ModalCancelButton() {
  const modal = React.useContext(ModalContext);

  if (!modal) {
    throw new Error("ModalCloseButton must be used inside <Modal>");
  }

  return (
    <IconButton
      icon={faRotateLeft}
      iconClassName="text-gray"
      labelTranslationKey="actions.cancel"
      className="min-h-10 min-w-20"
      onClick={modal.state.close}
    />
  );
}
