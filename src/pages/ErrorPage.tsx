import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function ErrorPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="app-container vertical gap-4">
      <title>{t("title.noPage")}</title>
      <h1 className="text-center">{t("errors.generic.notFound.title")}</h1>
      <img
        src="https://http.cat/images/404.jpg"
        alt=""
        aria-hidden="true"
        className="border rounded-2xl mx-auto max-w-full"
      />
      <a
        href=".."
        className="mx-auto bg-bg! card btn text-xl"
        onClick={(e) => {
          e.preventDefault();
          navigate(-1);
        }}
      >
        {t("actions.goBack")}
      </a>
    </div>
  );
}
