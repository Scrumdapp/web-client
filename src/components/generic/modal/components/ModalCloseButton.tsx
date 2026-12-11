import { useContext } from "react";
import ModalContext from "./ModalContext.tsx";
import IconButton from "../../buttons/IconButton.tsx";

export default function ModalCloseButton({
  onClose,
}: {
  onClose?: () => void;
}) {
  const modal = useContext(ModalContext);
  if (!modal) throw new Error("ModalCloseButton must be used inside <Modal>");

  return (
    <IconButton
      labelTranslationKey="actions.close"
      className="min-h-10 min-w-20"
      onClick={() => {
        modal.state.close();
        onClose?.();
      }}
    />
  );
}
