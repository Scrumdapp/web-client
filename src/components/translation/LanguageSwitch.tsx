import { useTranslation } from "react-i18next";

const lngs = {
  en: { nativeName: "English", flag: "🇬🇧" },
  nl: { nativeName: "Nederlands", flag: "🇳🇱" },
} satisfies Record<string, { nativeName: string; flag: string }>;

type LngKey = keyof typeof lngs;

function LanguageSwitch() {
  const { i18n, t } = useTranslation();

  return (
    <div
      role="group"
      aria-label={t("generic.language")}
      className="flex horizontal gap-4 justify-center items-center mb-2"
    >
      {(Object.keys(lngs) as LngKey[]).map((lng) => {
        const isActive = i18n.resolvedLanguage === lng;
        return (
          <button
            key={lng}
            lang={lng}
            aria-pressed={isActive}
            className={`hover:cursor-pointer p-2 rounded-lg transition duration-200 ease-in-out ${
              isActive ? "bg-bg2 scale-115" : "hover:bg-bg1"
            }`}
            type="button"
            aria-label={lngs[lng].nativeName}
            title={lngs[lng].nativeName}
            onClick={() => i18n.changeLanguage(lng)}
          >
            <span aria-hidden="true">{lngs[lng].flag}</span>
          </button>
        );
      })}
    </div>
  );
}

export default LanguageSwitch;
