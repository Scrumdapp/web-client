import Checkpoint from "../../components/checkins/Checkpoint.tsx";
import { toScrumdappDate } from "../../js/utils/scrumdappDate.ts";
import { faAdd } from "@fortawesome/free-solid-svg-icons";
import { ScrumdappApi } from "../../js/hooks/api/scrumdappApi.ts";
import { LoadScreen } from "../../components/generic/LoadScreen.tsx";
import { useApi } from "../../js/hooks/api/useApi.ts";
import { useUser } from "../../js/context/user/useUser.ts";
import { ErrorScreen } from "../../components/generic/ErrorScreen.tsx";
import { CreateGroupCheckpointSessionModal } from "../../components/modals/CreateGroupCheckpointSessionModal.tsx";
import { ShowIf } from "../../components/utility/Conditional.tsx";
import { Group } from "../../js/models/group.ts";
import { ModalState } from "../../js/hooks/useModalState.ts";
import { useTranslation } from "react-i18next";
import ActionButton from "../../components/generic/buttons/ActionButton.tsx";
import DaySwitcher from "../../components/checkins/checkpointcomponents/DaySwitcher.tsx";

export function GroupCheckpointPage({
  group,
  date,
  currentDate,
  modal,
}: {
  group: Group;
  date: string;
  currentDate: string;
  modal: ModalState;
}) {
  const { t } = useTranslation();

  const prev = new Date(date);
  prev.setDate(prev.getDate() - 1);
  const prevDate = toScrumdappDate(prev);

  const next = new Date(date);
  next.setDate(next.getDate() + 1);
  const nextDate = toScrumdappDate(next);

  const currentUser = useUser();

  const getGroupUsers = useApi(ScrumdappApi.getGroupUsers(), {
    fetchOnCreated: [group.id],
  });

  const getCheckpointSessions = useApi(ScrumdappApi.getCheckpointSessions(), {
    fetchOnCreated: [group.id, { date }],
  });

  if (getGroupUsers.loading || getCheckpointSessions.loading) {
    return <LoadScreen />;
  }

  if (getGroupUsers.error != null) {
    return <ErrorScreen error={getGroupUsers.error} />;
  }

  if (getCheckpointSessions.error != null) {
    return <ErrorScreen error={getCheckpointSessions.error} />;
  }

  const checkpointSessions = getCheckpointSessions.data!;
  const groupUsers = getGroupUsers.data!.filter((it) => !it.is_ghost);

  const groupCreated = () => {
    getCheckpointSessions.runCommand(group.id, { date });
  };

  return (
    <div className="space-y-3">
      <title>{group.name ? `${group.name} | Scrumdapp` : "Scrumdapp"}</title>
      <div className="px-2 card flex justify-between w-full min-h-19 items-center sm:px-4">
        <DaySwitcher
          date={date}
          currentDate={currentDate}
          previousUrl={`/groups/${group.id}?date=${prevDate}`}
          nextUrl={`/groups/${group.id}?date=${nextDate}`}
        />
        <ShowIf condition={currentDate == date}>
          <ActionButton
            onClick={modal.open}
            labelTranslationKey="checkpoint.create"
            icon={faAdd}
          />
        </ShowIf>
      </div>
      {checkpointSessions?.length > 0 ? (
        [...checkpointSessions].reverse().map((session, index) => (
          <div key={session.id} className="w-full">
            <Checkpoint
              groupId={group.id}
              key={session.id}
              name={session.name}
              startTime={new Date(session.startTime).getTime()}
              duration={session.duration * 60_000}
              sessionId={session.id}
              users={groupUsers}
              currentUser={currentUser}
              ownerId={session.ownerId}
              isMostRecent={index === 0}
            />
          </div>
        ))
      ) : currentDate == date ? (
        <div className="py-4 flex flex-col items-center text-center justify-center gap-2">
          <h2>{t("checkpoint.nocheckpoint.today")}</h2>
          <p className="text-center">
            {t("checkpoint.nocheckpoint.todaydescription")}
          </p>
        </div>
      ) : (
        <div className="py-4 flex flex-col items-center text-center justify-center gap-2">
          <h2>{t("checkpoint.nocheckpoint.past")}</h2>
          <p className="text-center">
            {t("checkpoint.nocheckpoint.pastdescription")}
          </p>
        </div>
      )}
      <CreateGroupCheckpointSessionModal
        groupId={group.id}
        state={modal}
        onCreated={groupCreated}
      />
    </div>
  );
}
