import { useSearchParams } from "react-router-dom";
import {
  parseScrumdappDate,
  toScrumdappDate,
} from "../../js/utils/scrumdappDate.ts";
import { GroupCheckpointPage } from "./GroupCheckpointPage";
import { useTranslation } from "react-i18next";
import CustomErrorScreen from "../../components/generic/CustomErrorScreen.tsx";
import { isDateInFuture } from "../../js/utils/timeUtils.ts";

export function GroupCheckpointPageWrapper() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();

  const currentDate = toScrumdappDate(new Date());
  const date = searchParams.get("date") ?? currentDate;

  let parsedDate: Date;
  try {
    parsedDate = parseScrumdappDate(date);
    if (isDateInFuture(parsedDate))
      throw new Error("Date can not be in the future");
  } catch {
    return (
      <CustomErrorScreen
        errorTitle={t("checkpoint.invaliddate.title")}
        errorDescription={t("checkpoint.invaliddate.description")}
      />
    );
  }

  const parsedDateStr = toScrumdappDate(parsedDate);

  return (
    <GroupCheckpointPage
      date={parsedDateStr}
      currentDate={currentDate}
    />
  );
}
