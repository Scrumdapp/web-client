import { faCalendarDays } from "@fortawesome/free-regular-svg-icons";
import { useGroup } from "../../js/context/group/useGroup.ts";
import { Link } from "react-router";
import {
  faChartLine,
  faChartSimple,
  faGear,
  faHouse,
} from "@fortawesome/free-solid-svg-icons";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconProp } from "@fortawesome/fontawesome-svg-core";

export function GroupSidebar() {
  const group = useGroup();
  const { t } = useTranslation();

  return (
    <nav
      id="groupmenu"
      tabIndex={-1}
      aria-label={t("a11y.nav.group")}
      className="card vertical gap-1"
    >
      <SidebarLink
        to={`/groups/${group.id}`}
        translationKey="actions.navigation.today"
        icon={faHouse}
        className="text-blue"
      />
      <hr className="text-gray" />
      <SidebarLink
        to={`/groups/${group.id}/calendar`}
        translationKey="actions.navigation.calendar"
        icon={faCalendarDays}
        className="text-green"
      />
      <SidebarLink
        to={`/groups/${group.id}/trends`}
        translationKey="actions.navigation.trends"
        icon={faChartSimple}
        className="text-yellow"
      />
      <SidebarLink
        to={`/groups/${group.id}/my-trends`}
        translationKey="actions.navigation.myTrends"
        icon={faChartLine}
        className="text-purple"
      />
      <SidebarLink
        to={`/groups/${group.id}/settings`}
        translationKey="actions.navigation.settings"
        icon={faGear}
        className="text-red-dim"
      />
    </nav>
  );
}

function SidebarLink({
  to,
  translationKey,
  icon,
  className,
}: {
  to: string;
  translationKey: string;
  icon: IconProp;
  className: string;
}) {
  const { t } = useTranslation();

  return (
    <Link to={to} className="btn justify-start">
      <FontAwesomeIcon icon={icon} className={className} />
      {t(translationKey)}
    </Link>
  );
}
