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

// Pages
import HomePage from "./pages/Home/HomePage.jsx";
import PropertyExplorer from "./pages/Properties/PropertyExplorer.jsx";
import PropertyDetailPage from "./pages/PropertyDetail/PropertyDetailPage.jsx";
import FavoritesPage from "./pages/Favorites/FavoritesPage.jsx";
import ComparePage from "./pages/Compare/ComparePage.jsx";
import AdminPlaceholderPage from "./pages/Admin/AdminPlaceholderPage.jsx";

function AppLayout() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <div className="aurea-app">
      <Preloader />
      {!isAdmin && <Header />}

      <main className="aurea-main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/properties" element={<PropertyExplorer />} />
          <Route path="/property/:slug" element={<PropertyDetailPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/admin" element={<AdminPlaceholderPage />} />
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
