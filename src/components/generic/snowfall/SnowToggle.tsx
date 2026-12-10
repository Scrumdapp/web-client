import { useState } from "react";
import Snowfall from "./Snowfall";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSnowflake } from "@fortawesome/free-solid-svg-icons";
import { cn } from "../../../js/utils/tw";

const STORAGE_KEY = "snow";

const isSnowSeason = () => {
  const month = new Date().getMonth();

  return month === 11 || month === 0;
};

const SnowToggle = () => {
  const { t } = useTranslation();

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const [enabled, setEnabled] = useState(
    () => localStorage.getItem(STORAGE_KEY) !== "false",
  );

  const toggle = () => {
    setEnabled((prev) => {
      localStorage.setItem(STORAGE_KEY, String(!prev));
      return !prev;
    });
  };

  if (reduceMotion || !isSnowSeason()) return null;

  return (
    <>
      {enabled && <Snowfall />}
      <button
        type="button"
        onClick={toggle}
        aria-pressed={enabled}
        aria-label={t("a11y.snow.toggle")}
        title={t("a11y.snow.toggle")}
        className={cn(
          "fixed bottom-4 left-4 z-[60] size-10 flex items-center justify-center rounded-full border cursor-pointer transition hover:brightness-125",
          enabled ? "bg-blue-deep" : "bg-bg2",
        )}
      >
        <FontAwesomeIcon icon={faSnowflake} aria-hidden={true} />
      </button>
    </>
  );
};

export default SnowToggle;
