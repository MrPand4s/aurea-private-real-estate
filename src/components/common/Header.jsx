import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Heart, Menu, X, ArrowRight, ShieldCheck } from "lucide-react";
import { useFavorites } from "../../context/FavoritesContext.jsx";
import "./Header.css";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState("BR");
  const { favoritesCount } = useFavorites();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className={`aurea-header ${isScrolled ? "scrolled" : ""}`}>
      <div className="header-container">
        {/* Brand Logo */}
        <Link to="/" className="header-logo" aria-label="AUREA Private Real Estate - Página Inicial">
          <span className="logo-title">AUREA</span>
          <span className="logo-sub">PRIVATE REAL ESTATE</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="header-nav" aria-label="Navegação Principal">
          <Link
            to="/properties"
            className={`nav-link ${location.pathname === "/properties" ? "active" : ""}`}
          >
            PROPRIEDADES
          </Link>
          <a href="/#lifestyle-match" className="nav-link">
            EXPERIÊNCIAS
          </a>
          <a href="/#localidades" className="nav-link">
            LOCALIDADES
          </a>
          <a href="/#private-collection" className="nav-link">
            PRIVATE COLLECTION
          </a>
          <a href="/#sobre" className="nav-link">
            SOBRE
          </a>
        </nav>

        {/* Right Actions */}
        <div className="header-actions">
          {/* Favorites link */}
          <Link
            to="/favorites"
            className="favorites-btn"
            title="Ver Imóveis Salvos"
            aria-label={`Imóveis favoritos: ${favoritesCount}`}
          >
            <Heart size={16} className={favoritesCount > 0 ? "fill-gold text-gold" : ""} />
            {favoritesCount > 0 && <span className="fav-count">{favoritesCount}</span>}
          </Link>

          {/* Language toggle */}
          <div className="lang-toggle" role="group" aria-label="Selecionar Idioma">
            <button
              type="button"
              className={`lang-btn ${lang === "BR" ? "active" : ""}`}
              onClick={() => setLang("BR")}
            >
              BR
            </button>
            <span className="lang-sep">|</span>
            <button
              type="button"
              className={`lang-btn ${lang === "EN" ? "active" : ""}`}
              onClick={() => setLang("EN")}
            >
              EN
            </button>
          </div>

          {/* Broker OS link */}
          <Link to="/admin" className="broker-os-btn">
            <ShieldCheck size={14} />
            <span>ACESSO BROKER OS</span>
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="mobile-menu-trigger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? "open" : ""}`}>
        <div className="mobile-drawer-inner">
          <nav className="mobile-nav">
            <Link to="/" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
              INÍCIO
            </Link>
            <Link to="/properties" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
              PROPRIEDADES
            </Link>
            <a href="/#lifestyle-match" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
              EXPERIÊNCIAS
            </a>
            <a href="/#localidades" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
              LOCALIDADES
            </a>
            <a href="/#private-collection" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
              PRIVATE COLLECTION
            </a>
            <a href="/#sobre" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
              SOBRE
            </a>
            <Link to="/favorites" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
              IMÓVEIS SALVOS {favoritesCount > 0 && `(${favoritesCount})`}
            </Link>
            <Link to="/compare" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>
              COMPARAR IMÓVEIS
            </Link>
          </nav>

          <div className="mobile-drawer-footer">
            <Link to="/admin" className="mobile-broker-btn" onClick={() => setMobileMenuOpen(false)}>
              <span>ACESSO BROKER OS</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
