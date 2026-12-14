import { PartialTribe } from "../../../js/models/tribe.ts";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRotateLeft } from "@fortawesome/free-solid-svg-icons";

export function InTribe({ tribe }: { tribe: PartialTribe }) {
  const { t } = useTranslation();

  return (
    <div className="app-container">
      <div className="card">
        <h1>{t("settings.invite.inTribe.header")}</h1>
        <p>{t("settings.invite.inTribe.text", { tribe: tribe.name })}</p>
        <div className="flex justify-end gap-md">
          <Link className="btn border" to={`/tribes/${tribe.id}`}>
            <FontAwesomeIcon icon={faRotateLeft} className="text-gray" />
            {t("actions.toTribe")}
          </Link>
        </div>
      </div>
    </div>
  );
}
