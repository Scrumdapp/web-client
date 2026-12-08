import { useTranslation } from "react-i18next";
import { useTribe } from "../../js/context/tribe/useTribe";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileImport, faPlus } from "@fortawesome/free-solid-svg-icons";
import { useModalState } from "../../js/hooks/useModalState";
import { CreateTribeGroupModal } from "../../components/modals/CreateGroupModals.tsx";
import TribeGroupList from "../../components/tribes/TribeGroupList";
import ActionButton from "../../components/generic/buttons/ActionButton";
import { useCallback, useEffect } from "react";
import ImportTribeGroupModal from "../../components/modals/tribes/ImportTribeGroupModal";
import { useApi } from "../../js/hooks/api/useApi";
import { ScrumdappApi } from "../../js/hooks/api/scrumdappApi";
import { LoadScreen } from "../../components/generic/LoadScreen";

/*

Arialabels not done yet

*/

export function TribeGroupManagementPage() {
  const { t } = useTranslation();
  const tribe = useTribe();
  const createGroupModalState = useModalState();
  const importGroupsModalState = useModalState();
  const getTribeGroups = useApi(ScrumdappApi.getTribeGroups(), {
    fetchOnCreated: [tribe.id],
  });

  const refreshTribeGroups = useCallback(() => {
    getTribeGroups.runCommand(tribe.id).catch(() => {});
  }, [getTribeGroups.runCommand, tribe.id]);

  useEffect(() => {
    createGroupModalState.onAccepted(refreshTribeGroups);
    importGroupsModalState.onAccepted(refreshTribeGroups);
  }, [refreshTribeGroups]);

  useEffect(refreshTribeGroups, [refreshTribeGroups]);

  const groups = getTribeGroups.data ?? [];

  if (getTribeGroups.loading && !getTribeGroups.data) return <LoadScreen />;

  return (
    <div className="vertical gap-4">
      <title>{t("titles.groupManagement")}</title>
      <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
        <h2>{t("groupManagement.header")}</h2>
        <div className="w-full flex items-center gap-2 sm:w-fit">
          <button
            onClick={importGroupsModalState.open}
            className="w-1/2 sm:w-fit btn bg-bg_h hover:bg-bg2 border max-h-fit"
          >
            <FontAwesomeIcon icon={faFileImport} />

            {t("actions.importGroups")}
          </button>
          <ActionButton
            labelTranslationKey="actions.newGroup"
            icon={faPlus}
            onClick={createGroupModalState.open}
            className="w-1/2 sm:w-fit"
          />
        </div>
      </div>
      {groups && groups.length > 0 ? (
        <div className="card p-4">
          <div className="flex justify-between">
            <h2>{t("groupManagement.list.header")}</h2>
            <span className="text-fg3 text-sm">
              {t("generic.groupCount", { count: groups.length })}
            </span>
          </div>
          <hr className="mt-2 mr-0" />
          <TribeGroupList
            tribeId={tribe.id}
            groups={groups}
            onGroupChanged={refreshTribeGroups}
          />
        </div>
      ) : (
        <div className="py-4 flex flex-col items-center text-center justify-center gap-2">
          <h2>{t("groupManagement.noResults.title")}</h2>
          <p className="text-center">
            {t("groupManagement.noResults.description")}
          </p>
        </div>
      )}
      <CreateTribeGroupModal state={createGroupModalState} tribeId={tribe.id} />
      <ImportTribeGroupModal
        state={importGroupsModalState}
        tribe={tribe}
        tribeGroupIds={groups.map((it) => it.id)}
      />
    </div>
  );
}
