import ChangelogList, { ChangelogItem } from "./ChangeLogList.tsx";
import { useTranslation } from "react-i18next";

const items: ChangelogItem[] = [
  { type: "feature", key: "newStars" },
  { type: "feature", key: "newTime" },
  { type: "feature", key: "groupBackgrounds" },
  { type: "enrichment", key: "uiChanges" },
  { type: "enrichment", key: "betterInvites" },
  { type: "enrichment", key: "landingPage" },
  { type: "enrichment", key: "sessionLoss" },
  { type: "enrichment", key: "databaseQueries" },
  { type: "bugfix", key: "minorBugs" },
];

export default function ChangelogV1_1() {
  const { t } = useTranslation();
  return (
    <div className="my-4">
      <h2 className="my-4">V1.1 ({t("calendar.date.sun")} 2026-09-20) </h2>
      <ChangelogList prefix="changelogs.v1_1" items={items} />
    </div>
  );
}
