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

export function GroupSidebarMobile({
  onNavigate,
}: {
  onNavigate?: () => void;
}) {
  const group = useGroup();

  const { t } = useTranslation();

  return (
    <nav aria-label={t("a11y.nav.group")} className="vertical gap-1">
      <SidebarLink
        to={`/groups/${group.id}`}
        translationKey="actions.navigation.today"
        icon={faHouse}
        className="text-blue"
        onClick={onNavigate}
      />
      <hr className="text-gray" />
      <SidebarLink
        to={`/groups/${group.id}/calendar`}
        translationKey="actions.navigation.calendar"
        icon={faCalendarDays}
        className="text-green"
        onClick={onNavigate}
      />
      <SidebarLink
        to={`/groups/${group.id}/trends`}
        translationKey="actions.navigation.trends"
        icon={faChartSimple}
        className="text-yellow"
        onClick={onNavigate}
      />
      <SidebarLink
        to={`/groups/${group.id}/my-trends`}
        translationKey="actions.navigation.myTrends"
        icon={faChartLine}
        className="text-purple"
        onClick={onNavigate}
      />
      <SidebarLink
        to={`/groups/${group.id}/settings`}
        translationKey="actions.navigation.settings"
        icon={faGear}
        className="text-red-dim"
        onClick={onNavigate}
      />
    </nav>
  );
}

function SidebarLink({
  to,
  translationKey,
  icon,
  className,
  onClick,
}: {
  to: string;
  translationKey: string;
  icon: IconProp;
  className: string;
  onClick?: () => void;
}) {
  const { t } = useTranslation();

  return (
    <Link to={to} className="btn justify-start" onClick={onClick}>
      <FontAwesomeIcon icon={icon} className={className} />
      {t(translationKey)}
    </Link>
  );
}
