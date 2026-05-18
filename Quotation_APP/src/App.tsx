import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import QuotationsPage from "./pages/QuotationsPage";
import QuotationEntryPage from "./pages/QuotationEntryPage";
import ProjectCreatePage from "./pages/ProjectCreatePage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/login" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="quotations" element={<QuotationsPage />} />
          <Route path="quotation-entry/:id" element={<QuotationEntryPage />} />
          <Route path="project-create" element={<ProjectCreatePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
