import { useCallback } from "react";
import { GroupCheckpoint } from "../../js/models/checkpoint";
import { useGroupUsers } from "../../utility/groupUsers/useGroupUsers";

export type SessionCheckpointRow = GroupCheckpoint & {
  first_name: string;
  last_name: string;
};

export function useCreateCheckpointUserMapper(): (
  checkpoints: GroupCheckpoint[],
) => SessionCheckpointRow[] {
  const users = useGroupUsers({ ignoreGhosts: true });

  const cb = useCallback(
    (checkpoints: GroupCheckpoint[]) =>
      users.map((user) => {
        const checkpoint = checkpoints.find(
          (cp) => user.user_id == cp.groupUser,
        );
        return {
          ...checkpoint,
          first_name: user.first_name,
          last_name: user.last_name,
          groupUser: user.user_id,
        } as SessionCheckpointRow;
      }),
    [JSON.stringify(users)],
  );

  return cb;
}
