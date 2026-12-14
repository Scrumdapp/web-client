import { Route, Routes } from "react-router-dom";
import { ErrorScreen } from "../components/generic/ErrorScreen.tsx";
import { ApiError } from "../js/hooks/api/apiError.ts";
import { TrendsPage } from "../pages/groups/TrendsPage.tsx";
import { GroupCalendarPage } from "../pages/groups/GroupCalendarPage.tsx";
import { MyTrendsPage } from "../pages/groups/MyTrendsPage.tsx";
import { GroupSettingsPage } from "../pages/groups/GroupSettingsPage.tsx";
import { GroupCheckpointPageWrapper } from "../pages/groups/GroupCheckpointPageWrapper.tsx";

export function GroupRouter() {
  return (
    <Routes>
      <Route index element={<GroupCheckpointPageWrapper />} />
      <Route path="trends" element={<TrendsPage />} />
      <Route path="calendar" element={<GroupCalendarPage />} />
      <Route path="my-trends" element={<MyTrendsPage />} />
      <Route path="settings" element={<GroupSettingsPage />} />
      <Route
        path="*"
        element={
          <ErrorScreen
            error={
              new ApiError(404, {
                status: 404,
                code: "PAGE_NOT_FOUND",
                titleTranslationKey: "title.noPage",
                descriptionTranslationKey:
                  "errors.generic.notFound.description",
              })
            }
          />
        }
      />
    </Routes>
  );
}
