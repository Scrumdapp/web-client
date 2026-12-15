import { Routes, Route, Navigate } from "react-router-dom";

import About from "../pages/About.tsx";
import Privacy from "../pages/Privacy.tsx";
import ErrorPage from "../pages/ErrorPage.tsx";
import Groups from "../pages/Groups.tsx";
import Tribes from "../pages/Tribes.tsx";
import { GroupLayout } from "../components/groups/GroupLayout.tsx";
import { TribeLayout } from "../components/tribes/TribeLayout.tsx";
import { GroupInviteRouter } from "../pages/invite/groups/GroupInviteRouter.tsx";
import { TribeCoachInviteRouter } from "../pages/invite/tribes/TribeCoachInviteRouter.tsx";
// ^^^ Add new pages here ^^^

export default function AppRouter() {
  return (
    <Routes>
      <Route path="" element={<Navigate to="/groups" replace />} />
      <Route path="/groups" element={<Groups />} />
      <Route path="/tribes" element={<Tribes />} />
      <Route path="/groups/:groupId/*" element={<GroupLayout />} />
      <Route path="/tribes" element={<Tribes />} />
      <Route path="/tribes/:tribeId/*" element={<TribeLayout />} />
      <Route path="/about" element={<About />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route
        path="/invites/groups/:groupId/accept/:token"
        element={<GroupInviteRouter />}
      />
      <Route
        path="/invites/tribes/:tribeId/accept/:token"
        element={<TribeCoachInviteRouter />}
      />
      <Route path="*" element={<ErrorPage />} />
    </Routes>
  );
}
