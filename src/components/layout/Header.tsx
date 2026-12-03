import { Link, NavLink } from "react-router-dom";
import { LogoutButton } from "../generic/buttons/LogoutButton.tsx";
import { useUser } from "../../js/context/user/useUser.ts";
import LanguageSwitch from "../translation/LanguageSwitch.tsx";
import { useTranslation } from "react-i18next";
import { hasRole, Role } from "../../js/utils/userPermissions.ts";

export default function Header() {
  const { t } = useTranslation();
  const user = useUser();

  const links = [
    { to: "/", label: t("actions.navigation.home"), target: "_self" },
    { to: "/groups", label: t("actions.navigation.groups"), target: "_self" },
    {
      to: "/tribes",
      coachOnly: true,
      label: t("actions.navigation.tribes"),
      target: "_self",
    },
  ].filter((link) => !link.coachOnly || hasRole(user, Role.Coach));

  return (
    <>
      <header className="flex flex-col mx-2 fixed top-0 left-0 right-0 z-50">
        <nav className="bg-bg_h mt-2 flex px-1 rounded-full border shadow-xl w-full justify-between items-center">
          <div className="flex-1 text-fg font-bold">
            <Link
              to="/groups"
              className="horizontal gap-1 items-center max-w-fit text-xl"
            >
              <img
                src={`/ScrumdappLogoTransparent.webp`}
                alt={t("about.logo")}
                className="nav-icon max-w-full"
              />
              Scrumdapp
            </Link>
          </div>

          <div className="horizontal gap-4">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end
                target={link.target}
                className={({ isActive }) =>
                  `btn py-1! ${isActive ? "bg-bg2" : ""}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="flex-1 flex justify-end h-full">
            <div className="nav-dropdown cursor-default min-w-48 h-10">
              <div className="horizontal py-1 justify-end items-center gap-1 absolute right-0 top-0 bottom-0 z-1 bg-bg_h rounded-r-full">
                <span className="text-right text-nowrap truncate break-words">{`${user.first_name} ${user.last_name}`}</span>
                <img
                  src={user.avatar ?? "/Scrumdaddy.png"}
                  alt={t("generic.profileAlt")}
                  className="nav-icon max-w-full"
                />
              </div>
              <div className="nav-dropdown-content -right-[0.04rem]!">
                <div className="my-4 px-1.5 text-center">
                  <LanguageSwitch />
                  <LogoutButton />
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>
      <div className="h-15 md:h-20" />
    </>
  );
}
