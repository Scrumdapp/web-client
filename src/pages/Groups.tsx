import { useModalState } from "../js/hooks/useModalState.ts";
import { faPlus, faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { ScrumdappApi } from "../js/hooks/api/scrumdappApi.ts";
import { GroupCard } from "../components/groups/GroupCard.tsx";
import { useApiComponent } from "../js/hooks/api/useApiComponent.tsx";
import { Link } from "react-router-dom";
import { IconInput } from "../components/generic/IconInput.tsx";
import { useUser } from "../js/context/user/useUser.ts";
import { ShowIf } from "../components/utility/Conditional.tsx";
import { hasRole, Role } from "../js/utils/userPermissions.ts";
import { useTranslation } from "react-i18next";
import { CreateGroupModal } from "../components/modals/CreateGroupModals.tsx";

export default function Groups() {
  const { t } = useTranslation();

  const user = useUser();
  const modal = useModalState();
  const [search, setSearch] = useState("");
  const GetGroupsComponent = useApiComponent(ScrumdappApi.getGroups());

  useEffect(() => {
    modal.onAccepted(() => {
      console.log("closed");
      GetGroupsComponent.refresh();
    });
    modal.onClosed(() => {
      console.log("closed");
      GetGroupsComponent.refresh();
    });
  }, []);

  return (
    <div className="app-container vertical gap-8 px-2! md:px-4 pt-0! md:pt-4">
      <title>{t("title.groups")}</title>
      <div className="gap-4 vertical md:horizontal justify-between">
        <div className="flex flex-wrap justify-between gap-2 md:grid md:grid-cols-3">
          <div className="basis-full">
            <h1 className="sr-only md:not-sr-only">{t("groups.pageTitle")}</h1>
          </div>
          <div className="flex-1 md:col-start-2">
            <div className="flex justify-start md:justify-center align-top w-fit md:w-full">
              <IconInput
                icon={faMagnifyingGlass}
                type="text"
                placeholder={t("groups.searchPlaceholder")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                alt={t("groups.searchAlt")}
                className="bg-bg_h truncate w-full"
              />
            </div>
          </div>
          <div className="md:col-start-3 md:justify-self-end">
            <ShowIf condition={hasRole(user, Role.Coach)}>
              <button
                className="btn btn-red border max-h-fit"
                onClick={modal.open}
              >
                {t("actions.newGroup")}
                <FontAwesomeIcon icon={faPlus} />
              </button>
            </ShowIf>
          </div>
        </div>
      </div>
      <GetGroupsComponent input={[]}>
        {(groups) => {
          const filteredGroups = groups.filter((group) =>
            group.name.toLowerCase().includes(search.toLowerCase().trim()),
          );
          const noGroups = filteredGroups.length === 0;
          return (
            <ul className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 justify-center">
              {filteredGroups.length === 0 && t("groups.noGroups")}
              {filteredGroups.map((group) => (
                <li key={group.id}>
                  <Link to={`/groups/${group.id}`} className="block">
                    <GroupCard group={group} />
                  </Link>
                </li>
              ))}
            </ul>
            <>
              <p role="status" className="sr-only">
                {noGroups
                  ? t("groups.noGroups")
                  : t("groups.searchResults", {
                      count: filteredGroups.length,
                    })}
              </p>
              {noGroups ? (
                <p aria-hidden="true">{t("groups.noGroups")}</p>
              ) : (
                <ul className="grid gap-2 md:gap-4 grid-cols-2 md:grid-cols-3 justify-center">
                  {filteredGroups.map((group) => (
                    <li key={group.id}>
                      <Link to={`/groups/${group.id}`} className="block">
                        <GroupCard group={group} />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </>
          );
        }}
      </GetGroupsComponent>
      <ShowIf condition={hasRole(user, Role.Coach)}>
        <CreateGroupModal state={modal} />
      </ShowIf>
    </div>
  );
}
