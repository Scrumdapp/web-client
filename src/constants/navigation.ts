import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { faCalendarDays } from "@fortawesome/free-regular-svg-icons";
import {
  faChartSimple,
  faGear,
  faHouse,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";

export type SidebarScope = "group" | "tribe";

export type SidebarLinkConfig = {
  path: string;
  labelKey: string;
  icon: IconProp;
  color: string;
  end?: boolean;
  dividerAfter?: boolean;
  scopes?: SidebarScope[];
};

export const SIDEBAR_LINKS: SidebarLinkConfig[] = [
  {
    path: "",
    labelKey: "actions.navigation.today",
    icon: faHouse,
    color: "text-blue",
    end: true,
    dividerAfter: true,
  },
  {
    path: "/calendar",
    labelKey: "actions.navigation.calendar",
    icon: faCalendarDays,
    color: "text-green",
  },
  {
    path: "/trends",
    labelKey: "actions.navigation.trends",
    icon: faChartSimple,
    color: "text-yellow",
    scopes: ["group"],
  },
  {
    path: "/groups",
    labelKey: "actions.navigation.groups",
    icon: faUsers,
    color: "text-orange",
    scopes: ["tribe"],
  },
  {
    path: "/settings",
    labelKey: "actions.navigation.settings",
    icon: faGear,
    color: "text-red",
  },
];
