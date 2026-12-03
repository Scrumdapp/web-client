import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXTwitter,
  faYoutube,
  faInstagram,
  faLinkedinIn,
  faGithub,
} from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ChangeLogModal from "../modals/ChangeLogModal.tsx";
import { useModalState } from "../../js/hooks/useModalState.ts";

export default function FooterMobile() {
  const { t } = useTranslation();

  const links = [
    { to: "/about", text: t("actions.navigation.about"), target: "_self" },
    { to: "/privacy", text: t("actions.navigation.privacy"), target: "_self" },
    {
      to: "https://scrumdapp.com/#Contact",
      text: t("actions.navigation.support"),
      target: "_blank",
    },
  ];

  const modal = useModalState();

  return (
    <footer className="m-2 md:mt-0 card vertical items-center justify-between gap-2">
      <div className="horizontal gap-2">
        {links.map((link, i) => (
          <Link
            key={i}
            to={link.to}
            target={link.target}
            className="btn justify-start text-lg"
          >
            {link.text}
          </Link>
        ))}
      </div>
      <button className="btn mb-2 text-lg" onClick={modal.open}>
        {t("changelogs.title")}
      </button>
      <ChangeLogModal modal={modal} />
      <div className="flex-1 horizontal gap-2 items-center justify-end">
        <Link
          to="https://www.linkedin.com/company/scrumdapp"
          target="_blank"
          className="border btn aspect-square"
        >
          <FontAwesomeIcon icon={faLinkedinIn} />
        </Link>
        <Link
          to="https://x.com/scrumdapp"
          target="_blank"
          className="border btn aspect-square"
        >
          <FontAwesomeIcon icon={faXTwitter} />
        </Link>
        <Link
          to="https://www.instagram.com/scrumdapp/"
          target="_blank"
          className="border btn aspect-square"
        >
          <FontAwesomeIcon icon={faInstagram} />
        </Link>
        <Link
          to="https://www.youtube.com/@Scrumdapp"
          target="_blank"
          className="border btn aspect-square"
        >
          <FontAwesomeIcon icon={faYoutube} />
        </Link>
        <Link
          to="https://github.com/Scrumdapp"
          target="_blank"
          className="border btn aspect-square"
        >
          <FontAwesomeIcon icon={faGithub} />
        </Link>
      </div>
      <span className="flex-1 text-sm mt-2">
        {t("generic.rights", { year: new Date().getFullYear() })}
      </span>
    </footer>
  );
}
