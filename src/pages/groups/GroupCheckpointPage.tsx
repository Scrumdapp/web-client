import { CheckpointSession } from "../../components/checkins/CheckpointSession.tsx";
import { Link } from "react-router-dom";
import {
  parseScrumdappDate,
  toScrumdappDate,
} from "../../js/utils/scrumdappDate.ts";
import { faChevronDown, faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ScrumdappApi } from "../../js/hooks/api/scrumdappApi.ts";
import { LoadScreen } from "../../components/generic/LoadScreen.tsx";
import { useApi } from "../../js/hooks/api/useApi.ts";
import { ErrorScreen } from "../../components/generic/ErrorScreen.tsx";
import { CreateGroupCheckpointSessionModal } from "../../components/modals/CreateGroupCheckpointSessionModal.tsx";
import { ShowIf } from "../../components/utility/Conditional.tsx";
import { parseWeekDay, parseWeekDayMobile } from "../../js/utils/timeUtils.ts";
import { useModalState } from "../../js/hooks/useModalState.ts";
import { useTranslation } from "react-i18next";
import { useGroup } from "../../js/context/group/useGroup.ts";
import ActionButton from "../../components/generic/buttons/ActionButton.tsx";
import { useEditableApiData } from "../../utility/hooks/useEditableApiData.ts";
import { useStompdappSubscription } from "../../utility/stomp/useStompdappSubscription.ts";
import { StompdappApi } from "../../utility/stomp/stompdappApi.tsx";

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
      if (toScrumdappDate(new Date(msg.start_time)) != date) {
        return;
      }
      setCheckpointSessions((it) => {
        if (it == null) return it;
        if (it.find((s) => s.id == msg.id)) return it;
        return [...it, {
          id: msg.id,
          groupId: msg.groupId,
          name: msg.name,
          startTime: msg.start_time,
          ownerId: msg.ownerId,
          duration: msg.duration
        }];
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

  const isCurrent = date === currentDate;

  return (
    <div className="space-y-3">
      <title>{group.name ? `${group.name} | Scrumdapp` : "Scrumdapp"}</title>
      <div
        id="checkpoint"
        tabIndex={-1}
        className="flex justify-between card w-full md:h-20 bg-bg_h border rounded-lg p-1 md:p-2 items-center"
      >
        <div className="horizontal items-center">
          <Link
            to={`/groups/${group.id}?date=${prevDate}`}
            className="btn min-w-6 min-h-6"
            aria-label={`${t("a11y.checkpoint.previousDay")}: ${prevDate}`}
          >
            <FontAwesomeIcon icon={faChevronDown} className="rotate-90" />
          </Link>
          <h2 className="text-xl md:text-2xl w-fit md:w-3xs flex justify-center px-0 md:px-2">
            <span className="md:hidden">
              {t(parseWeekDayMobile(parseScrumdappDate(date).getUTCDay()))}
            </span>
            <span className="hidden md:inline">
              {t(parseWeekDay(parseScrumdappDate(date).getUTCDay()))}
            </span>
            &nbsp;{date}
          </h2>
          <span
            className={
              isCurrent ? "cursor-not-allowed inline-block" : "contents"
            }
          >
            <Link
              to={`/groups/${group.id}?date=${nextDate}`}
              className={`btn ${isCurrent ? "opacity-50 pointer-events-none" : ""}`}
              aria-disabled={isCurrent}
              aria-label={`${t("a11y.checkpoint.nextDay")}: ${nextDate}`}
              tabIndex={isCurrent ? -1 : undefined}
              onClick={(e) => {
                if (isCurrent) e.preventDefault();
              }}
            >
              <FontAwesomeIcon icon={faChevronDown} className="rotate-270" />
            </Link>
          </span>
        </div>
        <ShowIf condition={currentDate == date}>
          <ActionButton
            icon={faPlus}
            labelTranslationKey="actions.newCheckpoint"
            onClick={modal.open}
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
