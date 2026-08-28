import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ToastProvider } from "./context/ToastContext.jsx";
import { FavoritesProvider } from "./context/FavoritesContext.jsx";
import { ModalProvider } from "./context/ModalContext.jsx";

// Common Components
import Preloader from "./components/common/Preloader.jsx";
import Header from "./components/common/Header.jsx";
import Footer from "./components/common/Footer.jsx";

// Modals
import ScheduleVisitModal from "./components/modals/ScheduleVisitModal.jsx";
import LeadModal from "./components/modals/LeadModal.jsx";
import LifestyleMatchModal from "./components/modals/LifestyleMatchModal.jsx";
import ComparisonDrawer from "./components/modals/ComparisonDrawer.jsx";

// Public Pages
import HomePage from "./pages/Home/HomePage.jsx";
import PropertyExplorer from "./pages/Properties/PropertyExplorer.jsx";
import PropertyDetailPage from "./pages/PropertyDetail/PropertyDetailPage.jsx";
import FavoritesPage from "./pages/Favorites/FavoritesPage.jsx";
import ComparePage from "./pages/Compare/ComparePage.jsx";

// Admin Broker OS Pages
import AdminLayout from "./pages/Admin/AdminLayout.jsx";
import DashboardOverview from "./pages/Admin/DashboardOverview.jsx";
import PropertiesManager from "./pages/Admin/PropertiesManager.jsx";
import PropertyEditor from "./pages/Admin/PropertyEditor.jsx";
import LeadsManager from "./pages/Admin/LeadsManager.jsx";
import VisitsManager from "./pages/Admin/VisitsManager.jsx";
import PipelineManager from "./pages/Admin/PipelineManager.jsx";
import ClientsManager from "./pages/Admin/ClientsManager.jsx";

function AppLayout() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <div className="aurea-app">
      {!isAdmin && <Preloader />}
      {!isAdmin && <Header />}

      <main className={`aurea-main-content ${isAdmin ? "admin-mode" : ""}`}>
        <Routes>
          {/* Public Routes (Strictly Preserved) */}
          <Route path="/" element={<HomePage />} />
          <Route path="/properties" element={<PropertyExplorer />} />
          <Route path="/property/:slug" element={<PropertyDetailPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/compare" element={<ComparePage />} />

          {/* Admin Broker OS Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<DashboardOverview />} />
            <Route path="properties" element={<PropertiesManager />} />
            <Route path="properties/new" element={<PropertyEditor />} />
            <Route path="properties/:id/edit" element={<PropertyEditor />} />
            <Route path="leads" element={<LeadsManager />} />
            <Route path="visits" element={<VisitsManager />} />
            <Route path="pipeline" element={<PipelineManager />} />
            <Route path="clients" element={<ClientsManager />} />
          </Route>

          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      {!isAdmin && <Footer />}

      {/* Global Interactive Modals & Drawers */}
      <ScheduleVisitModal />
      <LeadModal />
      <LifestyleMatchModal />
      <ComparisonDrawer />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <FavoritesProvider>
        <ModalProvider>
          <BrowserRouter>
            <AppLayout />
          </BrowserRouter>
        </ModalProvider>
      </FavoritesProvider>
    </ToastProvider>
  );
}
