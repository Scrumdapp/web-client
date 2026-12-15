import { CheckpointSession } from "../../components/checkins/CheckpointSession.tsx";
import { toScrumdappDate } from "../../js/utils/scrumdappDate.ts";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { ScrumdappApi } from "../../js/hooks/api/scrumdappApi.ts";
import { LoadScreen } from "../../components/generic/LoadScreen.tsx";
import { useApi } from "../../js/hooks/api/useApi.ts";
import { ErrorScreen } from "../../components/generic/ErrorScreen.tsx";
import { CreateGroupCheckpointSessionModal } from "../../components/modals/CreateGroupCheckpointSessionModal.tsx";
import { ShowIf } from "../../components/utility/Conditional.tsx";
import { useModalState } from "../../js/hooks/useModalState.ts";
import { useTranslation } from "react-i18next";
import { useGroup } from "../../js/context/group/useGroup.ts";
import { useEditableApiData } from "../../utility/hooks/useEditableApiData.ts";
import { useStompdappSubscription } from "../../utility/stomp/useStompdappSubscription.ts";
import { StompdappApi } from "../../utility/stomp/stompdappApi.tsx";
import ActionButton from "../../components/generic/buttons/ActionButton.tsx";
import DaySwitcher from "../../components/checkins/checkpointcomponents/DaySwitcher.tsx";

export function GroupCheckpointPage({
  date,
  currentDate,
}: {
  date: string;
  currentDate: string;
}) {
  const { t } = useTranslation();
  const group = useGroup();
  const modal = useModalState();

  const prev = new Date(date);
  prev.setDate(prev.getDate() - 1);
  const prevDate = toScrumdappDate(prev);

  const next = new Date(date);
  next.setDate(next.getDate() + 1);
  const nextDate = toScrumdappDate(next);

  const getCheckpointSessions = useApi(ScrumdappApi.getCheckpointSessions(), {
    fetchOnCreated: [group.id, { date }],
  });

  const [checkpointSessions, setCheckpointSessions] = useEditableApiData(
    getCheckpointSessions.data,
  );

  useStompdappSubscription(
    StompdappApi.checkpointSessionCreated(group.id),
    (msg) => {
      if (toScrumdappDate(new Date(msg.startTime)) !== date) {
        return;
      }
      setCheckpointSessions((it) => {
        if (it == null) return null;
        if (it.find((s) => s.id == msg.id)) return it; // already in list
        return [...it, msg];
      });
    },
  );

  if (getCheckpointSessions.error != null) {
    return <ErrorScreen error={getCheckpointSessions.error} />;
  }

  if (getCheckpointSessions.loading || checkpointSessions == null) {
    return <LoadScreen />;
  }

  const groupCreated = () => {
    getCheckpointSessions.runCommand(group.id, { date });
  };

  return (
    <div className="space-y-3">
      <title>{group.name ? `${group.name} | Scrumdapp` : "Scrumdapp"}</title>
      <div
        id="checkpoint"
        tabIndex={-1}
        className="px-2 card flex justify-between w-full min-h-19 items-center sm:px-4"
      >
        <DaySwitcher
          date={date}
          prevDate={prevDate}
          nextDate={nextDate}
          currentDate={currentDate}
          previousUrl={`/groups/${group.id}?date=${prevDate}`}
          nextUrl={`/groups/${group.id}?date=${nextDate}`}
        />
        <ShowIf condition={currentDate == date}>
          <ActionButton
            onClick={modal.open}
            labelTranslationKey="actions.newCheckpoint"
            icon={faPlus}
          />
        </ShowIf>
      </div>
      {checkpointSessions!.length > 0 ? (
        [...checkpointSessions!].reverse().map((session, index) => (
          <div key={session.id} className="w-full">
            <CheckpointSession
              key={session.id}
              session={session}
              isMostRecent={index === 0}
            />
          </div>
        ))
      ) : currentDate == date ? (
        <div className="py-4 flex flex-col items-center text-center justify-center gap-2">
          <h2>{t("checkpoint.noCheckpoint.today")}</h2>
          <p className="text-center">
            {t("checkpoint.noCheckpoint.todayDescription")}
          </p>
        </div>
      ) : (
        <div className="py-4 flex flex-col items-center text-center justify-center gap-2">
          <h2>{t("checkpoint.noCheckpoint.past")}</h2>
          <p className="text-center">
            {t("checkpoint.noCheckpoint.pastDescription")}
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
