import { ScrumdappApi } from "../../js/hooks/api/scrumdappApi";
import { useApi } from "../../js/hooks/api/useApi";
import { ModalState } from "../../js/hooks/useModalState";
import { CreateGroupModalShell } from "./CreateGroupModal";

export function CreateGroupModal({ state }: { state: ModalState }) {
  const createGroup = useApi(ScrumdappApi.createGroup());
  return (
    <CreateGroupModalShell
      state={state}
      onSubmit={(group) => createGroup.runCommand(group)}
      loading={createGroup.loading}
      error={createGroup.error}
    />
  );
}

export function CreateTribeGroupModal({
  state,
  tribeId,
}: {
  state: ModalState;
  tribeId: number;
}) {
  const createGroup = useApi(ScrumdappApi.createTribeGroup());
  return (
    <CreateGroupModalShell
      state={state}
      onSubmit={(group) => createGroup.runCommand(group, tribeId)}
      loading={createGroup.loading}
      error={createGroup.error}
    />
  );
}
