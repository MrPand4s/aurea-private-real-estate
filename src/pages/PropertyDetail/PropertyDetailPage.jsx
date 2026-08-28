import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  Heart,
  Share2,
  Calendar,
  Phone,
  ArrowRight,
  Maximize2,
  CheckCircle2,
  MapPin,
  Clock,
  Layers,
  ArrowLeft,
  Shield
} from "lucide-react";
import { PropertyRepository } from "../../services/propertyRepository.js";
import { advisorsData } from "../../data/advisors.js";
import { formatCurrency, formatArea } from "../../utils/formatters.js";
import { useFavorites } from "../../context/FavoritesContext.jsx";
import { useModal } from "../../context/ModalContext.jsx";
import { useToast } from "../../context/ToastContext.jsx";
import { RecentlyViewedRepository } from "../../services/recentlyViewedRepository.js";
import FullscreenGalleryViewer from "../../components/property/FullscreenGalleryViewer.jsx";
import AureaView from "../../components/property/AureaView.jsx";
import InvestmentLens from "../../components/property/InvestmentLens.jsx";
import PropertyCard from "../../components/common/PropertyCard.jsx";
import "./PropertyDetail.css";

export default function PropertyDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite, comparisonList, addToComparison, removeFromComparison } = useFavorites();
  const { openScheduleModal, openLeadModal } = useModal();
  const { addToast } = useToast();

  const [property, setProperty] = useState(null);
  const [similarProperties, setSimilarProperties] = useState([]);
  const [activeStoryTab, setActiveStoryTab] = useState("ARQUITETURA");
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryInitialIndex, setGalleryInitialIndex] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    const item = PropertyRepository.getBySlug(slug);
    if (!item) {
      navigate("/properties");
      return;
    }
    setProperty(item);
    document.title = `${item.title} — AUREA Private Real Estate`;

    // Record view in recently viewed
    RecentlyViewedRepository.addRecentlyViewed(item.id);

    // Load similar properties
    const similar = PropertyRepository.getSimilar(item, 3);
    setSimilarProperties(similar);
  }, [slug, navigate]);

  if (!property) return null;

  const isFav = isFavorite(property.id);
  const isInComparison = comparisonList.some((p) => p.id === property.id);
  const advisor = advisorsData.find((a) => a.id === property.advisorId) || advisorsData[0];

  const handleShare = async () => {
    const shareData = {
      title: `${property.title} — AUREA Private Real Estate`,
      text: `${property.title} em ${property.city}, ${property.state}. ${property.shortDescription}`,
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        addToast("Propriedade compartilhada com sucesso.");
      } catch (err) {
        if (err.name !== "AbortError") {
          navigator.clipboard.writeText(window.location.href);
          addToast("Link da propriedade copiado!");
        }
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      addToast("Link da propriedade copiado!");
    }
  };

  const openGalleryAt = (index = 0) => {
    setGalleryInitialIndex(index);
    setGalleryOpen(true);
  };

  return (
    <div className="property-detail-page">
      {/* ========================================================
          1. PROPERTY CINEMATIC HERO
          ======================================================== */}
      <section className="detail-hero" aria-label="Apresentação do Imóvel">
        <div className="detail-hero-backdrop">
          <img
            src={property.coverImage}
            alt={property.title}
            className="detail-hero-img"
            fetchpriority="high"
          />
          <div className="detail-hero-gradient"></div>
        </div>

        <div className="detail-hero-container">
          <Link to="/properties" className="back-link">
            <ArrowLeft size={16} />
            <span>VOLTAR AO EXPLORER</span>
          </Link>

          <div className="detail-hero-content">
            <div className="detail-badges-row">
              {property.status === "RESERVED" && <span className="badge-item badge-gold">RESERVADO</span>}
              {property.status === "SOLD" && <span className="badge-item badge-dark">VENDIDO</span>}
              {property.badges && property.badges.length > 0 ? (
                property.badges.map((b) => (
                  <span key={b.id || b.label} className={`badge-item badge-${(b.style || "gold").toLowerCase()}`}>
                    {b.label}
                  </span>
                ))
              ) : (
                <>
                  {property.exclusive && <span className="badge-item badge-gold">EXCLUSIVE</span>}
                  {property.investment && <span className="badge-item badge-dark">INVESTMENT LENS</span>}
                </>
              )}
              <span className="ref-code">REF: {property.referenceCode}</span>
            </div>

            <h1 className="detail-title">{property.title}</h1>
            <p className="detail-location-sub">
              {property.neighborhood ? `${property.neighborhood}, ` : ""}
              {property.city} — {property.state}
            </p>

            <div className="detail-price-row">
              <span className="detail-price-value">
                {property.showPrice === false
                  ? "Valor sob consulta"
                  : formatCurrency(property.price, property.currency)}
              </span>
              {property.condominiumFee > 0 && (
                <span className="detail-condo-fee">
                  Condomínio: {formatCurrency(property.condominiumFee)}/mês • IPTU: {formatCurrency(property.iptu)}/ano
                </span>
              )}
            </div>

            {/* Hero Quick CTAs */}
            <div className="detail-hero-actions">
              <button
                type="button"
                className="btn-solid-gold"
                onClick={() => openScheduleModal(property)}
              >
                <Calendar size={15} />
                <span>AGENDAR VISITA</span>
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={() => openLeadModal(property, "FALAR_ADVISOR")}
              >
                <Phone size={14} />
                <span>FALAR COM PRIVATE ADVISOR</span>
              </button>

              <button
                type="button"
                className={`detail-fav-btn ${isFav ? "active" : ""}`}
                onClick={() => toggleFavorite(property.id, property.title)}
                title={isFav ? "Remover dos favoritos" : "Salvar nos favoritos"}
              >
                <Heart size={18} className={isFav ? "fill-gold text-gold" : ""} />
                <span>{isFav ? "SALVO" : "SALVAR"}</span>
              </button>

              <button
                type="button"
                className="detail-share-btn"
                onClick={handleShare}
                title="Compartilhar propriedade"
              >
                <Share2 size={18} />
                <span>COMPARTILHAR</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. PROPERTY ESSENTIALS BAR
          ======================================================== */}
      <section className="property-essentials-bar" aria-label="Especificações Essenciais">
        <div className="container">
          <div className="essentials-grid">
            <div className="essential-item">
              <span className="essential-value">{formatArea(property.builtArea)}</span>
              <span className="essential-label">ÁREA CONSTRUÍDA</span>
            </div>

            <div className="essential-item">
              <span className="essential-value">{property.suites}</span>
              <span className="essential-label">SUÍTES</span>
            </div>

            <div className="essential-item">
              <span className="essential-value">{property.parkingSpaces}</span>
              <span className="essential-label">VAGAS DE GARAGEM</span>
            </div>

            <div className="essential-item">
              <span className="essential-value">
                {property.landArea > 0 ? formatArea(property.landArea) : "—"}
              </span>
              <span className="essential-label">ÁREA DO TERRENO</span>
            </div>

            <div className="essential-item">
              <span className="essential-value">{property.bathrooms}</span>
              <span className="essential-label">BANHEIROS TOTAIS</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        {/* ========================================================
            3. PROPERTY GALLERY (Editorial Layout)
            ======================================================== */}
        <section className="property-gallery-section" aria-label="Galeria Fotográfica">
          <div className="gallery-header-row">
            <div>
              <span className="section-eyebrow">CURADORIA VISUAL</span>
              <h2 className="section-title">Galeria Editorial</h2>
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={() => openGalleryAt(0)}
            >
              <Maximize2 size={14} />
              <span>VER TODAS AS {property.images.length} FOTOS</span>
            </button>
          </div>

          <div className="editorial-gallery-grid">
            {property.images.slice(0, 5).map((img, i) => (
              <div
                key={img.id || i}
                className={`gallery-grid-item item-${i}`}
                onClick={() => openGalleryAt(i)}
              >
                <img src={img.url} alt={img.alt} />
                <div className="gallery-item-overlay">
                  <span className="overlay-caption">{img.alt}</span>
                  <span className="overlay-zoom-icon"><Maximize2 size={16} /></span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================
            4. PROPERTY STORY & TABS
            ======================================================== */}
        <section className="property-story-section" aria-label="História e Conceito do Imóvel">
          <div className="story-layout">
            <div className="story-main">
              <span className="section-eyebrow">CONCEITO DO IMÓVEL</span>
              <h2 className="story-title">“{property.subtitle}”</h2>
              <p className="story-body">{property.description}</p>

              {/* Story Tabs */}
              <div className="story-tabs-nav" role="tablist">
                {["ARQUITETURA", "INTERIORES", "PAISAGEM", "EXPERIÊNCIA"].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeStoryTab === tab}
                    className={`story-tab-btn ${activeStoryTab === tab ? "active" : ""}`}
                    onClick={() => setActiveStoryTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="story-tab-content">
                {activeStoryTab === "ARQUITETURA" && (
                  <ul className="tab-specs-list">
                    {property.architecture.map((item, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={16} className="spec-check" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeStoryTab === "INTERIORES" && (
                  <ul className="tab-specs-list">
                    {property.features.map((item, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={16} className="spec-check" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeStoryTab === "PAISAGEM" && (
                  <ul className="tab-specs-list">
                    {property.amenities.map((item, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={16} className="spec-check" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeStoryTab === "EXPERIÊNCIA" && (
                  <div className="experience-tab-box">
                    <p>
                      Esta residência foi selecionada pela AUREA por sua capacidade única de
                      proporcionar desconexão sensorial, privacidade protegida e momentos
                      familiares inestimáveis sob as melhores condições de conforto e arquitetura biofílica.
                    </p>
                    <div className="lifestyle-tags-cloud">
                      {property.lifestyleTags.map((tag) => (
                        <span key={tag} className="detail-lifestyle-tag">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Sticky Sidebar: Advisor Card */}
            <aside className="story-advisor-sidebar">
              <div className="advisor-profile-card">
                <div className="advisor-header">
                  <img src={advisor.image} alt={advisor.name} className="advisor-avatar" />
                  <div>
                    <span className="advisor-role">{advisor.role}</span>
                    <h3 className="advisor-name">{advisor.name}</h3>
                    <span className="advisor-focus">{advisor.focus}</span>
                  </div>
                </div>

                <p className="advisor-quote">
                  “Uma curadoria personalizada começa com uma conversa transparente.”
                </p>

                <div className="advisor-card-actions">
                  <button
                    type="button"
                    className="btn-solid-gold btn-full-width"
                    onClick={() => openScheduleModal(property)}
                  >
                    <Calendar size={14} />
                    <span>AGENDAR VISITA</span>
                  </button>

                  <button
                    type="button"
                    className="btn-primary btn-full-width"
                    onClick={() => openLeadModal(property, "TENHO_INTERESSE")}
                  >
                    <span>TENHO INTERESSE</span>
                    <ArrowRight size={14} />
                  </button>
                </div>

                <div className="advisor-safe-note">
                  <Shield size={13} className="text-gold" />
                  <span>Atendimento estritamente confidencial.</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* ========================================================
            5. SIGNATURE EXPERIENCE #2: AUREA VIEW
            ======================================================== */}
        {property.aureaViewRooms && property.aureaViewRooms.length > 0 && (
          <AureaView rooms={property.aureaViewRooms} />
        )}

        {/* ========================================================
            6. SIGNATURE EXPERIENCE #3: INVESTMENT LENS
            ======================================================== */}
        {property.investment && <InvestmentLens property={property} />}

        {/* ========================================================
            7. LOCATION EXPERIENCE & WHAT'S AROUND
            ======================================================== */}
        <section className="location-experience-section" aria-label="Localização e Proximidades">
          <div className="location-experience-card">
            <div className="location-info-col">
              <span className="section-eyebrow">THE LOCATION</span>
              <h2 className="location-title">
                {property.city} — {property.state}
              </h2>
              <p className="location-address">
                <MapPin size={15} className="text-gold" />
                <span>{property.addressDisplay}</span>
              </p>
              <p className="location-narrative">
                Localização privilegiada selecionada por aliar tranquilidade,
                fácil acesso e proximidade às melhores atrações, serviços essenciais e pontos de interesse da região.
              </p>
            </div>

            <div className="commutes-col">
              <span className="commutes-title">PROXIMIDADES & TEMPOS DE DESLOCAMENTO</span>
              <div className="commute-times-list">
                {(property.commuteTimes || [
                  { place: "Aeroporto", time: "30 min" },
                  { place: "Centro Gastronômico", time: "10 min" },
                  { place: "Heliponto", time: "5 min" }
                ]).map((item, i) => (
                  <div key={i} className="commute-item">
                    <span className="commute-place">{item.place}</span>
                    <span className="commute-time">
                      <Clock size={13} className="text-gold" />
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            8. YOU MAY ALSO LIKE (SIMILAR PROPERTIES)
            ======================================================== */}
        {similarProperties.length > 0 && (
          <section className="similar-properties-section" aria-label="Propriedades Semelhantes">
            <div className="section-header-row">
              <div>
                <span className="section-eyebrow">CURADORIA RECOMENDADA</span>
                <h2 className="section-title">Você também pode se interessar</h2>
              </div>
              <Link to="/properties" className="btn-link-gold">
                <span>VER TODAS</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="properties-editorial-grid">
              {similarProperties.map((similar) => (
                <PropertyCard key={similar.id} property={similar} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Fullscreen Photo Gallery Overlay Viewer */}
      {galleryOpen && (
        <FullscreenGalleryViewer
          images={property.images}
          initialIndex={galleryInitialIndex}
          onClose={() => setGalleryOpen(false)}
        />
      )}
    </div>
  );
}
