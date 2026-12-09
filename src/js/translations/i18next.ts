import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import actions from "./components/actions";
import changelog from "./components/changelogs";
import error from "./components/errors.ts";
import generic from "./components/generic";
import login from "./components/login.ts";
import timeAndCalendar from "./components/time-and-calendar.ts";
import titles from "./components/titles";
import about from "./pages/about";
import analytics from "./pages/analytics";
import checkpoint from "./pages/checkpoint";
import groups from "./pages/groups";
import privacy from "./pages/privacy";
import settings from "./pages/settings";
import trends from "./pages/trends";
import a11y from "./pages/a11y";
import tribes from "./pages/tribes";
import groupManagement from "./pages/groupManagement";

type TranslationStrings = Record<string, unknown>;
type PageModule = Record<string, TranslationStrings>;
type Resources = Record<string, { translation: TranslationStrings }>;

const pages: PageModule[] = [
  actions,
  changelog,
  error,
  generic,
  login,
  timeAndCalendar,
  titles,
  about,
  analytics,
  checkpoint,
  groups,
  privacy,
  settings,
  trends,
  a11y,
  tribes,
  groupManagement,
];

const resources = pages.reduce<Resources>((acc, page) => {
  Object.entries(page).forEach(([lang, strings]) => {
    acc[lang] = acc[lang] || { translation: {} };
    Object.assign(acc[lang].translation, strings);
  });
  return acc;
}, {});

const titleSuffix = " | Scrumdapp";
Object.values(resources).forEach(({ translation }) => {
  const titles = translation.title as Record<string, string> | undefined;
  if (titles) {
    for (const key of Object.keys(titles)) {
      titles[key] += titleSuffix;
    }
  }
});

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: true,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false,
    },
    resources,
  });

export default i18n;

const syncDocumentLanguage = (lng?: string) => {
  if (typeof document !== "undefined" && lng) {
    document.documentElement.lang = lng.split("-")[0];
  }
};
i18n.on("languageChanged", syncDocumentLanguage);
syncDocumentLanguage(i18n.resolvedLanguage ?? i18n.language);
