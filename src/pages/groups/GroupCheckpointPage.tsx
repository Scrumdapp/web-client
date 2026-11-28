import Checkpoint from "../../components/checkins/Checkpoint.tsx";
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
import { useUser } from "../../js/context/user/useUser.ts";
import { ErrorScreen } from "../../components/generic/ErrorScreen.tsx";
import { CreateGroupCheckpointSessionModal } from "../../components/modals/CreateGroupCheckpointSessionModal.tsx";
import { ShowIf } from "../../components/utility/Conditional.tsx";
import { parseWeekDay, parseWeekDayMobile } from "../../js/utils/timeUtils.ts";
import { Group } from "../../js/models/group.ts";
import { ModalState } from "../../js/hooks/useModalState.ts";
import { useTranslation } from "react-i18next";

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

  const isCurrent = date === currentDate;

  return (
    <div className="space-y-3">
      <title>{group.name ? `${group.name} | Scrumdapp` : "Scrumdapp"}</title>
      <a className="skip-link" href="#groupmenu">
        {t("a11y.skipToContentGroupMenu")}
      </a>
      <a className="skip-link" href="#recent">
        {t("a11y.skipToContentRecent")}
      </a>
      <a className="skip-link" href="#checkpoint">
        {t("a11y.skipToContentCheckpoint")}
      </a>
      <div className="flex justify-between card w-full md:h-20 bg-bg_h border rounded-lg p-1 md:p-2 items-center">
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
          <button
            type="button"
            className="btn border p-1 md:p-2"
            onClick={modal.open}
          >
            <FontAwesomeIcon icon={faPlus} className="text-blue" />{" "}
            {t("checkpoint.create")}
          </button>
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
