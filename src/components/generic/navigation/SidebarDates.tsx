import { Link, useSearchParams } from "react-router-dom";
import { ScrumdappApi } from "../../../js/hooks/api/scrumdappApi";
import { useApiComponent } from "../../../js/hooks/api/useApiComponent";
import { useTranslation } from "react-i18next";
import { SessionDates } from "../../../js/models/checkpoint";
import { PropsWithChildren } from "react";

function SidebarDatesShell({ children }: PropsWithChildren) {
  const { t } = useTranslation();
  return (
    <nav
      id="recent"
      tabIndex={-1}
      aria-label={t("a11y.nav.recentDates")}
      className="card vertical gap-1 text-center"
    >
      <span>{t("actions.navigation.recent")}</span>
      <hr className="text-gray my-2" />
      {children}
    </nav>
  );
}

function SidebarDateLinks({
  dates,
  basePath,
}: {
  dates: SessionDates;
  basePath: string;
}) {
  const [searchParams] = useSearchParams();
  const activeDate = searchParams.get("date");

  return dates.dates.map(({ date }) => (
    <Link
      key={date}
      to={`${basePath}?date=${date}`}
      aria-current={date === activeDate ? "date" : undefined}
      className="btn text-gray! py-1! aria-[current=date]:text-fg! aria-[current=date]:font-bold"
    >
      {date}
    </Link>
  ));
}

export function GroupSidebarDates({ groupId }: { groupId: number }) {
  const GetDates = useApiComponent(
    ScrumdappApi.getRecentGroupCheckpointDates(),
  );
  return (
    <SidebarDatesShell>
      <GetDates input={[groupId, 5]}>
        {(dates) => (
          <SidebarDateLinks dates={dates} basePath={`/groups/${groupId}`} />
        )}
      </GetDates>
    </SidebarDatesShell>
  );
}

export function TribeSidebarDates({ tribeId }: { tribeId: number }) {
  const GetDates = useApiComponent(
    ScrumdappApi.getRecentTribeCheckpointDates(),
  );
  return (
    <SidebarDatesShell>
      <GetDates input={[tribeId, 5]}>
        {(dates) => (
          <SidebarDateLinks dates={dates} basePath={`/tribes/${tribeId}`} />
        )}
      </GetDates>
    </SidebarDatesShell>
  );
}
