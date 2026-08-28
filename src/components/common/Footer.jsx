import React from "react";
import { Link } from "react-router-dom";
import { Instagram, Linkedin, ArrowUpRight, ShieldCheck } from "lucide-react";
import { siteContent } from "../../data/siteContent.js";
import "./Footer.css";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="aurea-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-col">
            <Link to="/" className="footer-logo">
              <span className="footer-title">AUREA</span>
              <span className="footer-subtitle">PRIVATE REAL ESTATE</span>
            </Link>
            <p className="footer-concept">
              {siteContent.brand.concept}
            </p>
            <div className="footer-socials">
              <a
                href="#instagram"
                className="social-icon"
                aria-label="Instagram da AUREA (Demonstrativo)"
                onClick={(e) => e.preventDefault()}
              >
                <Instagram size={18} />
              </a>
              <a
                href="#linkedin"
                className="social-icon"
                aria-label="LinkedIn da AUREA (Demonstrativo)"
                onClick={(e) => e.preventDefault()}
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className="footer-links-grid">
            <div className="footer-col">
              <span className="footer-col-title">NAVEGAÇÃO</span>
              <ul className="footer-list">
                <li><Link to="/properties">Propriedades</Link></li>
                <li><a href="/#lifestyle-match">Lifestyle Match</a></li>
                <li><a href="/#localidades">Localidades</a></li>
                <li><a href="/#private-collection">Private Collection</a></li>
                <li><a href="/#sobre">The AUREA Standard</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <span className="footer-col-title">EXPERIÊNCIAS</span>
              <ul className="footer-list">
                <li><Link to="/favorites">Imóveis Salvos</Link></li>
                <li><Link to="/compare">Comparador de Ativos</Link></li>
                <li><Link to="/properties?filter=investment">Investment Lens</Link></li>
                <li><Link to="/properties?filter=waterfront">Waterfront & Praias</Link></li>
                <li><Link to="/properties?filter=mountain">Serra & Montanha</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <span className="footer-col-title">OPERAÇÃO & CONTATO</span>
              <ul className="footer-list">
                <li><span className="footer-contact-item">{siteContent.brand.phoneDisplay}</span></li>
                <li><span className="footer-contact-item">{siteContent.brand.emailDisplay}</span></li>
                <li>
                  <Link to="/admin" className="broker-link">
                    <ShieldCheck size={14} />
                    <span>Acesso Broker OS</span>
                    <ArrowUpRight size={12} />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-middle">
          <p className="footer-motto">
            EXCELÊNCIA EM CADA DETALHE. DISCRIÇÃO EM CADA RELACIONAMENTO.
          </p>
          <button type="button" onClick={scrollToTop} className="back-to-top">
            VOLTAR AO TOPO ↑
          </button>
        </div>

        <div className="footer-bottom">
          <div className="legal-disclaimers">
            <p className="disclaimer-text">
              {siteContent.dominDisclaimer}
            </p>
            <p className="disclaimer-text">
              {siteContent.demoSafetyDisclaimer}
            </p>
          </div>

          <div className="copyright">
            © {siteContent.brand.founded} AUREA PRIVATE REAL ESTATE. Todos os direitos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
}
