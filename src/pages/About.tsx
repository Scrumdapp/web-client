import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

import { Link } from "react-router-dom";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { useTranslation } from "react-i18next";

export default function About() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col">
      <div className="hidden md:block">
        <div className="mx-0">
          <div className="app-container mx-auto card horizontal gap-3 mb-4">
            <title>{t("title.about")}</title>
            <div>
              <h2 className="pb-3">{t("about.header")}</h2>
              <h3 className="py-3">{t("about.subheader")}</h3>
              <p className="py-3 wrap-break-word">{t("about.text")}</p>
              <h3 className="py-3">{t("about.contributors")}</h3>
              <div>
                <Link
                  to="https://www.linkedin.com/in/luc-van-ogtrop"
                  target="_blank"
                >
                  Luc van Ogtrop
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/luc-van-ogtrop"
                  target="_blank"
                  className="underline"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                <Link to="https://daan.meijneken.nl/" target="_blank">
                  Daan Meijneken
                </Link>{" "}
                <Link to="https://daan.meijneken.nl/" target="_blank">
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/daan-meijneken"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                <Link
                  to="https://www.linkedin.com/in/never-gonna-give-you-up-never-gonna-let-you-down/"
                  target="_blank"
                >
                  Steven Hoekstra
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/never-gonna-give-you-up-never-gonna-let-you-down/"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                <Link
                  to="https://www.linkedin.com/in/ian-vd-werf/"
                  target="_blank"
                >
                  Ian van der Werf
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/ian-vd-werf/"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                <Link
                  to="https://www.linkedin.com/in/thomas-middelbos/"
                  target="_blank"
                >
                  Thomas Middelbos
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/thomas-middelbos/"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                <Link to="https://www.jeroenvdg.com/" target="_blank">
                  Jeroen van de Geest{" "}
                </Link>
                <Link to="https://www.jeroenvdg.com" target="_blank">
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/jeroen-van-de-geest"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>{" "}
                <Link
                  to="https://github.com/JeroenoBoy"
                  target="_blank"
                  className="underline"
                >
                  <FontAwesomeIcon icon={faGithub} />
                </Link>
                <br />
                <Link
                  to="https://www.linkedin.com/in/nick-veltheer/"
                  target="_blank"
                >
                  Nick Veltheer
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/nick-veltheer/"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                <Link
                  to="https://www.linkedin.com/in/jisse-brus/"
                  target="_blank"
                >
                  Jisse Brus
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/jisse-brus/"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                <Link
                  to="https://www.linkedin.com/in/jaymohabier/"
                  target="_blank"
                >
                  Jay Mohabier
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/jaymohabier/"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                <Link
                  to="https://www.linkedin.com/in/lilyleewis/"
                  target="_blank"
                >
                  Lily Leewis
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/lilyleewis/"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                <Link
                  to="https://www.linkedin.com/in/ashraf-vanrooijen/"
                  target="_blank"
                >
                  Ashraf van Rooijen
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/ashraf-vanrooijen/"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                Jasper
              </div>
            </div>
            <div className="my-auto">
              <img
                src={`/ScrumdappLogoTransparent.webp`}
                alt={t("about.logo")}
                className="mx-auto max-w-full"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="block md:hidden">
        <div className="mx-2">
          <div className="app-container mx-2 text-sm card vertical gap-3 mb-4">
            <title>{t("title.about")}</title>
            <div className="flex justify-between items-center">
              <h2 className="pb-3">{t("about.header")}</h2>
              <img
                src={`/ScrumdappLogoTransparent.webp`}
                alt={t("about.logo")}
                className="max-w-20"
              />
            </div>
            <div>
              <h3 className="py-3">{t("about.subheader")}</h3>
              <p className="py-3 wrap-break-word">{t("about.text")}</p>
              <h3 className="py-3">{t("about.contributors")}</h3>
              <div>
                <Link
                  to="https://www.linkedin.com/in/luc-van-ogtrop"
                  target="_blank"
                >
                  Luc van Ogtrop
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/luc-van-ogtrop"
                  target="_blank"
                  className="underline"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                <Link to="https://daan.meijneken.nl/" target="_blank">
                  Daan Meijneken
                </Link>{" "}
                <Link to="https://daan.meijneken.nl/" target="_blank">
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/daan-meijneken"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                <Link
                  to="https://www.linkedin.com/in/never-gonna-give-you-up-never-gonna-let-you-down/"
                  target="_blank"
                >
                  Steven Hoekstra
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/never-gonna-give-you-up-never-gonna-let-you-down/"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                <Link
                  to="https://www.linkedin.com/in/ian-vd-werf/"
                  target="_blank"
                >
                  Ian van der Werf
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/ian-vd-werf/"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                <Link
                  to="https://www.linkedin.com/in/thomas-middelbos/"
                  target="_blank"
                >
                  Thomas Middelbos
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/thomas-middelbos/"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                <Link to="https://www.jeroenvdg.com/" target="_blank">
                  Jeroen van de Geest{" "}
                </Link>
                <Link to="https://www.jeroenvdg.com" target="_blank">
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/jeroen-van-de-geest"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>{" "}
                <Link
                  to="https://github.com/JeroenoBoy"
                  target="_blank"
                  className="underline"
                >
                  <FontAwesomeIcon icon={faGithub} />
                </Link>
                <br />
                <Link
                  to="https://www.linkedin.com/in/nick-veltheer/"
                  target="_blank"
                >
                  Nick Veltheer
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/nick-veltheer/"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                <Link
                  to="https://www.linkedin.com/in/jisse-brus/"
                  target="_blank"
                >
                  Jisse Brus
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/jisse-brus/"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                <Link
                  to="https://www.linkedin.com/in/jaymohabier/"
                  target="_blank"
                >
                  Jay Mohabier
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/jaymohabier/"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                <Link
                  to="https://www.linkedin.com/in/lilyleewis/"
                  target="_blank"
                >
                  Lily Leewis
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/lilyleewis/"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                <Link
                  to="https://www.linkedin.com/in/ashraf-vanrooijen/"
                  target="_blank"
                >
                  Ashraf van Rooijen
                </Link>{" "}
                <Link
                  to="https://www.linkedin.com/in/ashraf-vanrooijen/"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </Link>
                <br />
                Jasper
                <br />
                {t("about.others")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
