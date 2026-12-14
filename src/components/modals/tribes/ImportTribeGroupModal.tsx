import { useTranslation } from "react-i18next";
import Modal from "../../generic/modal/Modal.tsx";
import ModalHeadText from "../../generic/modal/components/ModalHeadText.tsx";
import ModalActionRow from "../../generic/modal/components/ModalActionRow.tsx";
import ModalCancelButton from "../../generic/modal/components/ModalCancelButton.tsx";
import { ModalState } from "../../../js/hooks/useModalState.ts";
import { ScrumdappApi } from "../../../js/hooks/api/scrumdappApi.ts";
import { useApi } from "../../../js/hooks/api/useApi.ts";
import { Tribe } from "../../../js/models/tribe.ts";
import { useApiComponent } from "../../../js/hooks/api/useApiComponent.tsx";
import { useEffect, useState } from "react";
import { ApiErrorMessage } from "../../generic/FieldApiErrorMessage.tsx";
import ActionButton from "../../generic/buttons/ActionButton.tsx";
import { faFileImport } from "@fortawesome/free-solid-svg-icons";
import { cn } from "../../../js/utils/tw.ts";
import { Checkbox } from "../../generic/Checkbox.tsx";

export default function ImportTribeGroupModal({
  state,
  tribe,
  tribeGroupIds,
}: {
  state: ModalState;
  tribe: Tribe;
  tribeGroupIds: number[];
}) {
  const { t } = useTranslation();

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const GetGroupsComponent = useApiComponent(ScrumdappApi.getGroups());
  const addGroups = useApi(ScrumdappApi.addGroupsToTribe());

  const toggle = (groupId: number, checked: boolean) => {
    setSelectedIds((prev) =>
      checked ? [...prev, groupId] : prev.filter((it) => it !== groupId),
    );
  };

  const handleApply = () => {
    addGroups
      .runCommand(selectedIds, tribe.id)
      .then(() => state.accept())
      .catch(() => {});
  };

  useEffect(() => {
    if (!state.isOpen) setSelectedIds([]);
  }, [state.isOpen]);

  return (
    <Modal state={state}>
      <div className="space-y-5">
        <ModalHeadText>
          {t("groupManagement.import.header", { tribeName: tribe.name })}
        </ModalHeadText>
        <GetGroupsComponent input={[]}>
          {(groups) => {
            const available = groups.filter(
              (it) => !tribeGroupIds.includes(it.id),
            );
            if (available.length === 0)
              return (
                <p className="text-fg3">
                  {t("groupManagement.import.noGroups")}
                </p>
              );

            return (
              <>
                <fieldset>
                  <legend className="mb-2">
                    {t("groupManagement.import.description")}
                  </legend>
                  <ul className="flex flex-col">
                    {available.map((group, idx) => (
                      <li
                        key={group.id}
                        className={cn(
                          "h-12 p-1 transition-colors hover:bg-bg2",
                          idx + 1 !== available.length
                            ? "border-b border-b-bg2"
                            : "",
                        )}
                      >
                        <label className="flex items-center gap-3 py-1 h-full">
                          <Checkbox
                            name={`group_${group.id}`}
                            checked={selectedIds.includes(group.id)}
                            onChange={(e) => toggle(group.id, e.target.checked)}
                          />
                          <span className="flex flex-1 justify-between">
                            <span>{group.name}</span>
                            <span className="text-sm text-fg3">
                              {t("generic.userCount", {
                                count: group.user_count,
                              })}
                            </span>
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </fieldset>
              </>
            );
          }}
        </GetGroupsComponent>
        <ApiErrorMessage error={addGroups.error} />

        <ModalActionRow>
          <ModalCancelButton />
          <ActionButton
            onClick={handleApply}
            disabled={addGroups.loading || selectedIds.length === 0}
            labelTranslationKey="actions.import"
            icon={faFileImport}
          />
        </ModalActionRow>
      </div>
    </Modal>
  );
}
