import * as React from "react";
import { useModalState } from "../../../../js/hooks/useModalState.ts";

export interface ModalContextValue {
  state: ReturnType<typeof useModalState>;
  titleId: string;
}

const ModalContext = React.createContext<ModalContextValue | null>(null);

export default ModalContext;
