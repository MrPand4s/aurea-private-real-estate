import React, { useState } from "react";
import { Link, NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  Users,
  Calendar,
  Kanban,
  UserCheck,
  ArrowUpRight,
  Plus,
  Search,
  Menu,
  X,
  ShieldCheck,
  ExternalLink
} from "lucide-react";
import "./AdminLayout.css";

export default function AdminLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const handleGlobalSearch = (e) => {
    e.preventDefault();
    if (globalSearch.trim()) {
      navigate(`/admin/properties?q=${encodeURIComponent(globalSearch.trim())}`);
    }
  };

  return (
    <div className="broker-os-shell">
      {/* Sidebar Desktop & Mobile Drawer */}
      <aside className={`broker-sidebar ${mobileSidebarOpen ? "open" : ""}`}>
        <div className="broker-sidebar-header">
          <Link to="/admin" className="broker-logo">
            <span className="broker-logo-title">AUREA</span>
            <span className="broker-logo-badge">BROKER OS</span>
          </Link>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={() => setMobileSidebarOpen(false)}
            aria-label="Fechar menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="broker-nav-menu">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) => `broker-nav-item ${isActive ? "active" : ""}`}
            onClick={() => setMobileSidebarOpen(false)}
          >
            <LayoutDashboard size={18} />
            <span>OVERVIEW</span>
          </NavLink>

          <NavLink
            to="/admin/properties"
            className={({ isActive }) => `broker-nav-item ${isActive ? "active" : ""}`}
            onClick={() => setMobileSidebarOpen(false)}
          >
            <Building2 size={18} />
            <span>IMÓVEIS</span>
          </NavLink>

          <NavLink
            to="/admin/leads"
            className={({ isActive }) => `broker-nav-item ${isActive ? "active" : ""}`}
            onClick={() => setMobileSidebarOpen(false)}
          >
            <Users size={18} />
            <span>LEADS</span>
          </NavLink>

          <NavLink
            to="/admin/visits"
            className={({ isActive }) => `broker-nav-item ${isActive ? "active" : ""}`}
            onClick={() => setMobileSidebarOpen(false)}
          >
            <Calendar size={18} />
            <span>VISITAS</span>
          </NavLink>

          <NavLink
            to="/admin/pipeline"
            className={({ isActive }) => `broker-nav-item ${isActive ? "active" : ""}`}
            onClick={() => setMobileSidebarOpen(false)}
          >
            <Kanban size={18} />
            <span>PIPELINE</span>
          </NavLink>

          <NavLink
            to="/admin/clients"
            className={({ isActive }) => `broker-nav-item ${isActive ? "active" : ""}`}
            onClick={() => setMobileSidebarOpen(false)}
          >
            <UserCheck size={18} />
            <span>CLIENTES</span>
          </NavLink>
        </nav>

        <div className="broker-sidebar-footer">
          <div className="sidebar-divider"></div>
          <Link to="/" className="view-public-site-link">
            <span>VER SITE PÚBLICO</span>
            <ExternalLink size={14} />
          </Link>
          <div className="broker-system-status">
            <span className="status-dot-pulse"></span>
            <span>DATA BRIDGE CONECTADO</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="broker-main-wrapper">
        {/* Top Operational Bar */}
        <header className="broker-top-bar">
          <div className="top-bar-left">
            <button
              type="button"
              className="mobile-sidebar-toggle"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Abrir menu"
            >
              <Menu size={22} />
            </button>

            {/* Quick Search */}
            <form onSubmit={handleGlobalSearch} className="broker-global-search">
              <Search size={15} className="search-icon" />
              <input
                type="text"
                placeholder="Buscar imóvel, lead ou código..."
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
              />
            </form>
          </div>

          <div className="top-bar-right">
            <Link to="/admin/properties/new" className="btn-solid-gold btn-new-property">
              <Plus size={15} />
              <span>CADASTRAR IMÓVEL</span>
            </Link>
          </div>
        </header>

        {/* Dynamic Nested Content */}
        <main className="broker-page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
