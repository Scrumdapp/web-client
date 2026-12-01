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

export default function Footer() {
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
    <footer className="mb-2 mx-2 card horizontal items-center justify-between gap-2">
      <span className="flex-1">
        {t("generic.rights", { year: new Date().getFullYear() })}
      </span>
      <div className="horizontal flex gap-4">
        {links.map((link, i) => (
          <Link
            key={i}
            to={link.to}
            target={link.target}
            className="btn justify-start"
          >
            {link.text}
          </Link>
        ))}
        <button className="btn" onClick={modal.open}>
          {t("changelogs.title")}
        </button>
        <ChangeLogModal modal={modal} />
      </div>
      <div className="flex-1 grid grid-rows-1 grid-flow-col gap-2 items-center justify-end">
        <Link
          to="https://www.linkedin.com/company/scrumdapp"
          target="_blank"
          className="border btn aspect-square text-xl"
        >
          <FontAwesomeIcon icon={faLinkedinIn} />
        </Link>
        <Link
          to="https://x.com/scrumdapp"
          target="_blank"
          className="border btn aspect-square text-xl"
        >
          <FontAwesomeIcon icon={faXTwitter} />
        </Link>
        <Link
          to="https://www.instagram.com/scrumdapp/"
          target="_blank"
          className="border btn aspect-square text-xl"
        >
          <FontAwesomeIcon icon={faInstagram} />
        </Link>
        <Link
          to="https://www.youtube.com/@Scrumdapp"
          target="_blank"
          className="border btn aspect-square text-xl"
        >
          <FontAwesomeIcon icon={faYoutube} />
        </Link>
        <Link
          to="https://github.com/Scrumdapp"
          target="_blank"
          className="border btn aspect-square text-xl"
        >
          <FontAwesomeIcon icon={faGithub} />
        </Link>
      </div>
    </footer>
  );
}
