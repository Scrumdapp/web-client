import { useTranslation } from "react-i18next";
import Modal from "../../generic/modal/Modal.tsx";
import ModalHeadText from "../../generic/modal/components/ModalHeadText.tsx";
import ModalActionRow from "../../generic/modal/components/ModalActionRow.tsx";
import ModalCancelButton from "../../generic/modal/components/ModalCancelButton.tsx";
import { ModalState } from "../../../js/hooks/useModalState.ts";
import { ScrumdappApi } from "../../../js/hooks/api/scrumdappApi.ts";
import { useApi } from "../../../js/hooks/api/useApi.ts";
import { TribeGroup } from "../../../js/models/tribe.ts";
import { useState } from "react";
import { ApiErrorMessage } from "../../generic/FieldApiErrorMessage.tsx";
import ActionButton from "../../generic/buttons/ActionButton.tsx";
import { cn } from "../../../js/utils/tw.ts";
import { Radio } from "../../generic/RadioButton.tsx";
import { PartialGroupUser } from "../../../js/models/group.ts";
import { faArrowRightArrowLeft } from "@fortawesome/free-solid-svg-icons";

export default function MoveTribeUserModal({
  state,
  tribeId,
  groups,
  groupUser,
  onUserMoved,
}: {
  state: ModalState;
  tribeId: number;
  groups: TribeGroup[];
  groupUser: PartialGroupUser;
  onUserMoved: () => void;
}) {
  const { t } = useTranslation();

  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
  const moveTribeUser = useApi(ScrumdappApi.moveTribeUser());

  const handleApply = () => {
    if (!selectedGroupId) return;
    moveTribeUser
      .runCommand(tribeId, {
        user_id: groupUser.user_id,
        current_group: groupUser.group_id,
        target_group: selectedGroupId,
      })
      .then(() => {
        state.close();
        onUserMoved();
      })
      .catch(() => {});
  };

  const availableGroups = groups.filter(
    (group) =>
      group.users.find((user) => user.user_id === groupUser.user_id) ===
      undefined,
  );

  return (
    <Modal state={state}>
      <div className="space-y-5">
        <ModalHeadText>
          {t("groupManagement.moveUser.header", {
            userName: groupUser.first_name,
          })}
        </ModalHeadText>
        {availableGroups.length === 0 ? (
          <p className="text-fg3">
            {t("groupManagement.moveUser.noGroups", {
              userName: groupUser.first_name,
            })}
          </p>
        ) : (
          <>
            <fieldset>
              <legend className="mb-2">
                {t("groupManagement.moveUser.description", {
                  userName: groupUser.first_name,
                })}
              </legend>
              <ul className="flex flex-col">
                {availableGroups.map((group, idx) => (
                  <li
                    key={group.id}
                    className={cn(
                      "h-12 p-1 transition-colors hover:bg-bg2",
                      group.id === selectedGroupId ? "bg-bg2" : "",
                      idx + 1 !== availableGroups.length
                        ? "border-b border-b-bg2"
                        : "",
                    )}
                  >
                    <label className="flex items-center gap-3 py-1 h-full">
                      <Radio
                        name="target_group"
                        value={group.id}
                        checked={group.id === selectedGroupId}
                        onChange={() => setSelectedGroupId(group.id)}
                      />
                      <span className="flex flex-1 justify-between">
                        <span>{group.name}</span>
                        <span className="text-sm text-fg3">
                          {t("generic.userCount", {
                            count: group.users.length,
                          })}
                        </span>
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
          </>
        )}
        <ApiErrorMessage error={moveTribeUser.error} />

        <ModalActionRow>
          <ModalCancelButton />
          <ActionButton
            onClick={handleApply}
            disabled={moveTribeUser.loading || !selectedGroupId}
            labelTranslationKey="actions.move"
            icon={faArrowRightArrowLeft}
          />
        </ModalActionRow>
      </div>
    </Modal>
  );
}
