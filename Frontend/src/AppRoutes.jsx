import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ActivitiesPage from "./pages/ActivitiesPage";
import FocusDetailPage from "./pages/FocusDetailPage";
import TeamPage from "./pages/TeamPage";
import PartnerPage from "./pages/PartnerPage";
import DonatePage from "./pages/DonatePage";
import ContactPage from "./pages/ContactPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/activities" element={<ActivitiesPage />} />
      <Route path="/activities/:slug" element={<FocusDetailPage />} />
      <Route path="/team" element={<TeamPage />} />
      <Route path="/partner" element={<PartnerPage />} />
      <Route path="/donate" element={<DonatePage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
