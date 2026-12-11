import ChangelogList, { ChangelogItem } from "./ChangeLogList.tsx";
import { useTranslation } from "react-i18next";

const items: ChangelogItem[] = [
  { type: "feature", key: "personalTrends" },
  {
    type: "feature",
    key: "WCAG",
    link: "https://www.w3.org/WAI/fundamentals/accessibility-intro/",
  },
  { type: "feature", key: "exportTrends" },
  { type: "feature", key: "realtimeCheckpoints" },
  { type: "feature", key: "snow" },
  { type: "enrichment", key: "betterCheckpoints" },
  { type: "enrichment", key: "betterTranslations" },
  { type: "enrichment", key: "reworkInvites" },
  { type: "enrichment", key: "uiChanges" },
  { type: "bugfix", key: "minorBugs" },
];

export default function ChangelogV1_3() {
  const { t } = useTranslation();
  return (
    <div className="my-4">
      <h2 className="my-4">V1.3 ({t("calendar.date.fri")} 2026-12-11) </h2>
      <ChangelogList prefix="changelogs.v1_3" items={items} />
    </div>
  );
}
