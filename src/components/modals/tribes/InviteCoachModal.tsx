import {ModalState} from "../../../js/hooks/useModalState.ts";
import {Tribe} from "../../../js/models/tribe.ts";
import {useTranslation} from "react-i18next";
import Modal from "../../generic/modal/Modal.tsx";
import ModalHeadText from "../../generic/modal/components/ModalHeadText.tsx";
import {TribeInviteResponse} from "../../../js/models/invites.tsx";
import {useState} from "react";
import ModalActionRow from "../../generic/modal/components/ModalActionRow.tsx";
import ModalCancelButton from "../../generic/modal/components/ModalCancelButton.tsx";

export default function InviteCoachModal({ state, tribe }: {
    state: ModalState,
    tribe: Tribe
}) {
    const { t } = useTranslation();

    const [createdInvite, setCreatedInvite] = useState<TribeInviteResponse | null>(null);

    return (
        <Modal state={state}>
            <div>
                <ModalHeadText>
                    {t("actions.addCoachToTribe", { tribeName: tribe.name})}
                </ModalHeadText>
                {createdInvite ? (
                    <div></div>
                ) : (
                    <>
                        <div>
                            <h3>{t("actions.newInvite")}</h3>

                        </div>
                        <ModalActionRow>
                            <ModalCancelButton
                                icon={null}
                                labelTranslationKey="actions.done"
                            />
                        </ModalActionRow>
                    </>
                )}
            </div>
        </Modal>
    )
}