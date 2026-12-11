import { useTranslation } from "react-i18next";
import { SessionCheckpointRow } from "./checkpointUserMapper";
import { CheckpointRow } from "./CheckpointRow";
import { useUser } from "../../js/context/user/useUser";
import { GroupCheckpointSession } from "../../js/models/checkpoint";
import { useEditableApiData } from "../../utility/hooks/useEditableApiData";
import { StompdappApi } from "../../utility/stomp/stompdappApi";
import { useStompdappSubscription } from "../../utility/stomp/useStompdappSubscription";

export function CheckpointTable({
  session,
  locked,
  checkpoints: apiCheckpoints,
}: {
  session: GroupCheckpointSession;
  locked: boolean;
  checkpoints: SessionCheckpointRow[];
}) {
  const { t } = useTranslation();
  const user = useUser();

  const [checkpoints, setCheckpoints] = useEditableApiData(apiCheckpoints);

  useStompdappSubscription(
    StompdappApi.checkpointUpdated(session.groupId),
    (msg) => {
      setCheckpoints((it) => {
        const cp = it.find((it) => it.groupUser == msg.groupUser);
        if (!cp) return it;
        cp.stars = msg.stars;
        cp.comment = msg.comment;
        cp.presence = msg.presence;
        cp.impediment = msg.impediment;
        return it;
      });
    },
  );

  useStompdappSubscription(
    StompdappApi.checkpointUpdated(session.groupId),
    (msg) => {
      setCheckpoints((it) => {
        const cp = it.find((it) => it.id == msg.id);
        if (!cp) return it;
        cp.stars = msg.stars;
        cp.comment = msg.comment;
        cp.presence = msg.presence;
        cp.impediment = msg.impediment;
        return it;
      });
    },
  );

  const isSessionmaster = user.id === session.ownerId;

  return (
    <table className="table-fixed w-full">
      <thead>
        <tr>
          <th scope="col" className="p-1 md:p-2 text-left w-16 md:w-32">
            {t("checkpoint.name")}
          </th>
          <th scope="col" className="p-2 items-center w-10 md:w-16 truncate">
            {t("checkpoint.stars")}
          </th>
          <th
            scope="col"
            className="p-1 md:p-2 text-left hidden sm:table-cell sm:w-24 md:w-36 truncate"
          >
            {t("checkpoint.notes")}
          </th>
          <th
            scope="col"
            className="p-1 md:p-2 text-left hidden lg:table-cell md:w-36 truncate"
          >
            {t("checkpoint.obstacle")}
          </th>
          <th
            scope="col"
            className="p-1 md:p-2 pl-0 text-right w-12 md:w-20 truncate"
          >
            {t("checkpoint.actions")}
          </th>
        </tr>
      </thead>
      <tbody>
        {checkpoints.map((item) => (
          <CheckpointRow
            key={item.groupUser}
            checkpoint={item}
            canEdit={!locked && (isSessionmaster || item.groupUser == user.id)}
          />
        ))}
      </tbody>
    </table>
  );
}
