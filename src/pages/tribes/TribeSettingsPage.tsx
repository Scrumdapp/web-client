import {useEffect} from "react";
import {useTribe} from "../../js/context/tribe/useTribe.ts";
import {useApi} from "../../js/hooks/api/useApi.ts";
import {ScrumdappApi} from "../../js/hooks/api/scrumdappApi.ts";
import {GroupInviteResponse, TribeInviteResponse} from "../../js/models/invites.tsx";
import IconButton from "../../components/generic/buttons/IconButton.tsx";
import {faCheck, faCopy} from "@fortawesome/free-solid-svg-icons";
import {useCopyInvite} from "../../js/hooks/useCopyInvite.ts";
import {useTranslation} from "react-i18next";

export default function TribeSettingsPage() {
    const { t } = useTranslation();

    return (
        <div className="vertical gap-4">
            <title>{t("title.settings")}</title>
            <div className="horizontal items-center flex-wrap gap-2">
                <h2>{t("settings.header")}</h2>
                <a className="skip-link-tribe-settings" href="#invites">
                    {t("a11y.skipToContentInvites")}
                </a>
            </div>
            <TribeInvites />
        </div>
    )
}

function TribeInvites() {
    const { t } = useTranslation();
    const tribe = useTribe();

    const { copy, isCopied } = useCopyInvite<GroupInviteResponse>()

    const getTribeInvites = useApi(ScrumdappApi.getGroupInvites())

    useEffect(() => {
        getTribeInvites.runCommand(tribe.id)
    }, [tribe.id]);

    const invites = getTribeInvites.data?.filter(
        (i) => new Date(i.expires_at) > new Date()
    ) ?? [];

    const inviteRow = (invite: GroupInviteResponse  ) => (
        <li key={invite.id}
            className="flex items-center justify-between border-b border-bg2 px-2 py-2"
        >
            <span>{new Date(invite.expires_at).toLocaleString()}</span>
            <IconButton
                ariaLabel={t("a11y.invite.copy", {
                    date: new Date(invite.expires_at).toLocaleString(),
                })}
                onClick={() => copy(invite)}
                icon={isCopied(invite) ? faCheck : faCopy}
                iconClassName={isCopied(invite) ? "text-green" : "text-blue"}
            />
        </li>
    )
    return (
        <div id="invites" className="card flex flex-col items-center gap-2">
            <div className="horizontal w-full justify-center items-center py-3">
                <h3>{t("settings.invite.header")}</h3>
            </div>
            <ul className="w-full">
                {invites.map(inviteRow)}
            </ul>
        </div>
    )
}