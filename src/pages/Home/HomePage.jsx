import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Search,
  SlidersHorizontal,
  ChevronDown,
  Compass,
  MapPin,
  Sparkles,
  Phone,
  Mail,
  Calendar,
  Layers,
  ArrowUpRight
} from "lucide-react";
import { PropertyRepository } from "../../services/propertyRepository.js";
import { locationsData } from "../../data/locations.js";
import { siteContent } from "../../data/siteContent.js";
import { advisorsData } from "../../data/advisors.js";
import { useModal } from "../../context/ModalContext.jsx";
import PropertyCard from "../../components/common/PropertyCard.jsx";
import "./Home.css";

export default function HomePage() {
  const navigate = useNavigate();
  const { openLifestyleModal, openLeadModal, openScheduleModal } = useModal();

  // Featured properties from repository
  const [featuredProperties, setFeaturedProperties] = useState([]);

  // Search State
  const [transactionType, setTransactionType] = useState("COMPRAR");
  const [selectedLocation, setSelectedLocation] = useState("TODAS");
  const [selectedType, setSelectedType] = useState("TODOS");
  const [selectedPriceBracket, setSelectedPriceBracket] = useState("TODOS");
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Advanced search options
  const [minBedrooms, setMinBedrooms] = useState("");
  const [exclusiveOnly, setExclusiveOnly] = useState(false);
  const [investmentOnly, setInvestmentOnly] = useState(false);

  // Hero index active state
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);

  useEffect(() => {
    // Dynamic document title
    document.title = "AUREA — Private Real Estate";
    // Load featured properties via repository
    const feat = PropertyRepository.getFeatured();
    setFeaturedProperties(feat);
  }, []);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const queryParams = new URLSearchParams();
    if (transactionType) queryParams.set("type", transactionType);
    if (selectedLocation !== "TODAS") queryParams.set("location", selectedLocation);
    if (selectedType !== "TODOS") queryParams.set("propertyType", selectedType);
    if (selectedPriceBracket !== "TODOS") queryParams.set("price", selectedPriceBracket);
    if (minBedrooms) queryParams.set("bedrooms", minBedrooms);
    if (exclusiveOnly) queryParams.set("exclusive", "true");
    if (investmentOnly) queryParams.set("investment", "true");

    navigate(`/properties?${queryParams.toString()}`);
  };

  const handleHeroExplore = () => {
    const el = document.getElementById("private-search");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const leadAdvisor = advisorsData[0]; // Sofia Almeida

  return (
    <div className="aurea-home-page">
      {/* ========================================================
          1. HERO — PRIVATE PROPERTY CINEMA (100svh)
          ======================================================== */}
      <section className="hero-cinema" aria-label="AUREA Apresentação">
        {/* Background Visual */}
        <div className="hero-backdrop">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=90"
            alt="Residência de alto padrão com piscina de borda infinita ao anoitecer"
            className="hero-img"
            fetchpriority="high"
          />
          <div className="hero-overlay-gradient"></div>
        </div>

        {/* Hero Content Container */}
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-eyebrow">
              <span className="eyebrow-line"></span>
              <span className="eyebrow-text">{siteContent.hero.badge}</span>
            </div>

            <h1 className="hero-headline">
              <span className="headline-light">{siteContent.hero.titleLine1}</span>
              <span className="headline-light">{siteContent.hero.titleLine2}</span>
              <span className="headline-serif-gold">{siteContent.hero.subtitleLine1}</span>
              <span className="headline-serif-gold">{siteContent.hero.subtitleLine2}</span>
            </h1>

            <p className="hero-supporting">
              {siteContent.hero.description}
            </p>

            <div className="hero-cta-group">
              <button
                type="button"
                className="hero-btn-explore"
                onClick={handleHeroExplore}
              >
                <span className="hero-explore-line"></span>
                <span>{siteContent.hero.primaryCta} ⌄</span>
              </button>

              <button
                type="button"
                className="btn-solid-gold hero-lifestyle-btn"
                onClick={openLifestyleModal}
              >
                <Compass size={15} />
                <span>{siteContent.hero.secondaryCta}</span>
              </button>
            </div>
          </div>

          {/* Right vertical index (.01 to .05 as seen in reference) */}
          <div className="hero-index-sidebar" aria-hidden="true">
            <div className="index-line"></div>
            {siteContent.hero.indexList.map((idx, i) => (
              <span
                key={idx}
                className={`index-item ${i === activeHeroIndex ? "active" : ""}`}
                onClick={() => setActiveHeroIndex(i)}
              >
                {idx}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          2. PRIVATE SEARCH & ADVANCED FILTERS
          ======================================================== */}
      <section id="private-search" className="private-search-section">
        <div className="container">
          <div className="search-box-card">
            <div className="search-header">
              <span className="search-title">{siteContent.search.title}</span>

              <div className="transaction-pills">
                {siteContent.search.transactionTypes.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`trans-pill ${transactionType === t ? "active" : ""}`}
                    onClick={() => setTransactionType(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleQuickSearch} className="search-form-grid">
              {/* Location */}
              <div className="search-field">
                <label htmlFor="search-loc">{siteContent.search.labels.location}</label>
                <select
                  id="search-loc"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="search-select"
                >
                  <option value="TODAS">Todas as regiões</option>
                  <option value="Trancoso">Trancoso, BA</option>
                  <option value="Costa Verde">Costa Verde / Angra, RJ</option>
                  <option value="Serra do Cipó">Serra do Cipó, MG</option>
                  <option value="Nova Lima">Nova Lima, MG</option>
                  <option value="São Paulo">São Paulo, SP</option>
                  <option value="Rio de Janeiro">Rio de Janeiro, RJ</option>
                  <option value="Búzios">Búzios, RJ</option>
                </select>
              </div>

              {/* Property Type */}
              <div className="search-field">
                <label htmlFor="search-type">{siteContent.search.labels.propertyType}</label>
                <select
                  id="search-type"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="search-select"
                >
                  <option value="TODOS">Todos os tipos</option>
                  <option value="CASA">Casa de Alto Padrão</option>
                  <option value="COBERTURA">Cobertura Panorâmica</option>
                  <option value="VILLA">Villa Litorânea</option>
                  <option value="RESIDÊNCIA">Residência de Serra</option>
                  <option value="APARTAMENTO">Apartamento Linear</option>
                  <option value="TERRENO PREMIUM">Terreno Premium</option>
                </select>
              </div>

              {/* Price Range */}
              <div className="search-field">
                <label htmlFor="search-price">{siteContent.search.labels.priceRange}</label>
                <select
                  id="search-price"
                  value={selectedPriceBracket}
                  onChange={(e) => setSelectedPriceBracket(e.target.value)}
                  className="search-select"
                >
                  <option value="TODOS">Qualquer valor</option>
                  <option value="ate-15m">Até R$ 15 Milhões</option>
                  <option value="15m-25m">R$ 15M a R$ 25 Milhões</option>
                  <option value="25m-35m">R$ 25M a R$ 35 Milhões</option>
                  <option value="acima-35m">Acima de R$ 35 Milhões</option>
                </select>
              </div>

              {/* Search Submit */}
              <div className="search-actions">
                <button type="submit" className="btn-solid-gold search-submit-btn">
                  <Search size={16} />
                  <span>{siteContent.search.labels.searchButton}</span>
                </button>
              </div>
            </form>

            {/* Advanced Toggle */}
            <div className="advanced-toggle-wrap">
              <button
                type="button"
                className="advanced-toggle-btn"
                onClick={() => setShowAdvanced(!showAdvanced)}
              >
                <SlidersHorizontal size={14} />
                <span>
                  {showAdvanced ? "OCULTAR BUSCA AVANÇADA -" : siteContent.search.labels.advancedToggle}
                </span>
              </button>
            </div>

            {/* Advanced Filters Expandable Drawer */}
            {showAdvanced && (
              <div className="advanced-filters-panel">
                <div className="advanced-grid">
                  <div className="adv-field">
                    <label>DORMITÓRIOS MÍNIMOS</label>
                    <select
                      value={minBedrooms}
                      onChange={(e) => setMinBedrooms(e.target.value)}
                      className="search-select"
                    >
                      <option value="">Qualquer quantidade</option>
                      <option value="3">3+ dormitórios</option>
                      <option value="4">4+ dormitórios</option>
                      <option value="5">5+ dormitórios</option>
                      <option value="6">6+ dormitórios</option>
                    </select>
                  </div>

                  <div className="adv-checkboxes">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={exclusiveOnly}
                        onChange={(e) => setExclusiveOnly(e.target.checked)}
                      />
                      <span>Apenas Imóveis Exclusivos</span>
                    </label>

                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={investmentOnly}
                        onChange={(e) => setInvestmentOnly(e.target.checked)}
                      />
                      <span>Propriedades de Investimento (Investment Lens)</span>
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ========================================================
          3. SIGNATURE EXPERIENCE #1: AUREA LIFESTYLE MATCH
             (Directly following reference visual layout)
          ======================================================== */}
      <section id="lifestyle-match" className="lifestyle-preview-section">
        <div className="container">
          <div className="lifestyle-preview-layout">
            {/* Left Narrative Box */}
            <div className="lifestyle-narrative">
              <span className="section-eyebrow">
                {siteContent.lifestyleMatch.eyebrow}
              </span>
              <h2 className="lifestyle-headline">
                {siteContent.lifestyleMatch.headline}
              </h2>
              <p className="lifestyle-description">
                {siteContent.lifestyleMatch.description}
              </p>
              <button
                type="button"
                className="btn-primary lifestyle-launch-btn"
                onClick={openLifestyleModal}
              >
                <span>{siteContent.lifestyleMatch.cta}</span>
                <ArrowRight size={15} />
              </button>
            </div>

            {/* Right Cards Showcase (5 Vertical Cards matching reference) */}
            <div className="lifestyle-cards-track">
              {siteContent.lifestyleMatch.previewCards.map((card) => (
                <div
                  key={card.id}
                  className="lifestyle-preview-card"
                  onClick={openLifestyleModal}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && openLifestyleModal()}
                >
                  <img src={card.image} alt={card.title} className="preview-card-img" />
                  <div className="preview-card-overlay"></div>
                  <div className="preview-card-info">
                    <span className="preview-card-title">{card.title}</span>
                    <span className="preview-card-sub">{card.subtitle}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. PRIVATE COLLECTION ("Seleção exclusiva.")
          ======================================================== */}
      <section id="private-collection" className="featured-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">{siteContent.featured.eyebrow}</span>
              <h2 className="section-title">{siteContent.featured.title}</h2>
            </div>
            <Link to="/properties" className="btn-link-gold">
              <span>{siteContent.featured.viewAll}</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="properties-editorial-grid">
            {featuredProperties.slice(0, 3).map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          5. EDITORIAL STORY BREAK
             ("Nem todo imóvel entra para a AUREA.")
          ======================================================== */}
      <section className="editorial-story-section">
        <div className="container">
          <div className="story-content-box">
            <span className="story-badge">MANIFIESTO AUREA</span>
            <h2 className="story-headline">{siteContent.editorialStory.headline}</h2>
            <p className="story-supporting">{siteContent.editorialStory.supporting}</p>
            <blockquote className="story-quote">
              {siteContent.editorialStory.quote}
            </blockquote>
          </div>
        </div>
      </section>

      {/* ========================================================
          6. EXCLUSIVE LOCATIONS ("Lugares que inspiram.")
          ======================================================== */}
      <section id="localidades" className="locations-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">{siteContent.locations.eyebrow}</span>
              <h2 className="section-title">{siteContent.locations.title}</h2>
            </div>
            <Link to="/properties?view=map" className="btn-link-gold">
              <span>{siteContent.locations.exploreMap}</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="locations-grid">
            {locationsData.map((loc) => (
              <Link
                key={loc.id}
                to={`/properties?location=${encodeURIComponent(loc.name)}`}
                className="location-card"
              >
                <img src={loc.image} alt={loc.name} className="location-card-img" />
                <div className="location-card-overlay"></div>
                <div className="location-card-content">
                  <MapPin size={16} className="location-pin-icon" />
                  <h3 className="location-name">{loc.name}</h3>
                  <span className="location-state">{loc.state}</span>
                </div>
              </Link>
            ))}

            {/* 6th Card: Explore on Map (as in reference image) */}
            <Link to="/properties?view=map" className="location-map-card">
              <div className="map-card-pattern"></div>
              <div className="map-card-content">
                <span className="map-card-title">Explore no mapa</span>
                <p className="map-card-sub">
                  Descubra propriedades em localizações desejadas através do mapa interativo.
                </p>
                <div className="map-card-circle-btn">
                  <ArrowRight size={18} />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================
          7. THE AUREA STANDARD (Pillars of Excellence)
          ======================================================== */}
      <section id="sobre" className="standard-section">
        <div className="container">
          <div className="standard-header">
            <span className="section-eyebrow">{siteContent.standard.eyebrow}</span>
            <h2 className="section-title">{siteContent.standard.headline}</h2>
            <p className="standard-intro">{siteContent.standard.description}</p>
          </div>

          <div className="pillars-grid">
            {siteContent.standard.pillars.map((pillar) => (
              <div key={pillar.number} className="pillar-card">
                <span className="pillar-num">{pillar.number}</span>
                <h3 className="pillar-title">{pillar.title}</h3>
                <span className="pillar-label">{pillar.label}</span>
                <p className="pillar-desc">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          8. PRIVATE ADVISOR & LEAD CAPTURE SECTION
          ======================================================== */}
      <section className="advisor-section">
        <div className="container">
          <div className="advisor-box">
            <div className="advisor-left">
              <h2 className="advisor-headline">
                {siteContent.advisorSection.headline}
              </h2>
              <p className="advisor-supporting">
                {siteContent.advisorSection.supporting}
              </p>
              <div className="advisor-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => openLeadModal(null, "FALAR_ADVISOR")}
                >
                  <span>{siteContent.advisorSection.ctaPrimary}</span>
                  <ArrowRight size={15} />
                </button>

                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => openScheduleModal(null)}
                >
                  <Calendar size={14} />
                  <span>{siteContent.advisorSection.ctaSchedule}</span>
                </button>
              </div>
            </div>

            <div className="advisor-right">
              <div className="advisor-contact-item">
                <Phone size={18} className="text-gold" />
                <span>{siteContent.brand.phoneDisplay}</span>
              </div>
              <div className="advisor-contact-item">
                <Mail size={18} className="text-gold" />
                <span>{siteContent.brand.emailDisplay}</span>
              </div>
              <div className="advisor-contact-item">
                <Calendar size={18} className="text-gold" />
                <span>{siteContent.brand.meetingText}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
