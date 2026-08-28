import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Star, ArrowRight, Layers, Check } from "lucide-react";
import { formatCurrency, formatArea, PROPERTY_FALLBACK_IMAGE } from "../../utils/formatters.js";
import { useFavorites } from "../../context/FavoritesContext.jsx";
import "./PropertyCard.css";

export default function PropertyCard({ property, showCompareBtn = true }) {
  const { isFavorite, toggleFavorite, comparisonList, addToComparison, removeFromComparison } = useFavorites();
  const [imgSrc, setImgSrc] = useState(property.coverImage);

  if (!property) return null;

  const isFav = isFavorite(property.id);
  const isInComparison = comparisonList.some((p) => p.id === property.id);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(property.id, property.title);
  };

  const handleCompareClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isInComparison) {
      removeFromComparison(property.id);
    } else {
      addToComparison(property);
    }
  };

  const handleImageError = () => {
    setImgSrc(PROPERTY_FALLBACK_IMAGE);
  };

  // Safely collect badges: custom badges + fallback flags
  const customBadges = Array.isArray(property.badges) ? property.badges : [];
  
  // Check if status badge is already present
  const hasReservedBadge = customBadges.some((b) => b.label.toUpperCase() === "RESERVADO");
  const hasSoldBadge = customBadges.some((b) => b.label.toUpperCase() === "VENDIDO");

  return (
    <article className={`aurea-property-card ${property.status === "SOLD" ? "property-sold" : ""}`}>
      <Link to={`/property/${property.slug}`} className="property-card-link">
        {/* Visual Container */}
        <div className="property-card-media">
          <img
            src={imgSrc}
            alt={property.title}
            className="property-card-img"
            loading="lazy"
            onError={handleImageError}
          />
          <div className="property-card-overlay"></div>

          {/* Badges Overlay */}
          <div className="property-badges">
            {/* Automatic status badges */}
            {property.status === "RESERVED" && !hasReservedBadge && (
              <span className="badge-item badge-gold">RESERVADO</span>
            )}
            {property.status === "SOLD" && !hasSoldBadge && (
              <span className="badge-item badge-dark">VENDIDO</span>
            )}

            {/* Custom Admin Badges */}
            {customBadges.map((badge) => (
              <span
                key={badge.id || badge.label}
                className={`badge-item badge-${(badge.style || "gold").toLowerCase()}`}
              >
                {badge.label}
              </span>
            ))}

            {/* Legacy Fallback Badges if no custom badges yet */}
            {customBadges.length === 0 && property.exclusive && (
              <span className="badge-item badge-gold">EXCLUSIVE</span>
            )}
            {customBadges.length === 0 && property.investment && (
              <span className="badge-item badge-dark">INVESTMENT</span>
            )}
          </div>

          {/* Favorite Toggle Button */}
          <button
            type="button"
            className={`card-fav-btn ${isFav ? "active" : ""}`}
            onClick={handleFavoriteClick}
            aria-label={isFav ? "Remover dos favoritos" : "Salvar nos favoritos"}
            title={isFav ? "Remover dos favoritos" : "Salvar nos favoritos"}
          >
            <Star size={17} className={isFav ? "fill-gold" : ""} />
          </button>
        </div>

        {/* Card Content */}
        <div className="property-card-content">
          <div className="card-header-row">
            <div className="card-title-block">
              <h3 className="card-title">{property.title}</h3>
              <p className="card-location">
                {property.city}, {property.state}
              </p>
            </div>
            <div className="card-price-block">
              <span className="card-price">
                {property.showPrice === false
                  ? "Valor sob consulta"
                  : formatCurrency(property.price, property.currency)}
              </span>
            </div>
          </div>

          <div className="card-specs-row">
            <span>{formatArea(property.builtArea)}</span>
            <span className="spec-dot">•</span>
            <span>{property.suites} suítes</span>
            {property.landArea > 0 && property.landArea !== property.builtArea ? (
              <>
                <span className="spec-dot">•</span>
                <span>Terreno {formatArea(property.landArea)}</span>
              </>
            ) : property.features && property.features[0] ? (
              <>
                <span className="spec-dot">•</span>
                <span className="spec-feature-highlight">
                  {property.features[0].includes("vista") || property.features[0].includes("Vista")
                    ? "Vista 180°"
                    : property.propertyType === "VILLA"
                    ? "Pé na areia"
                    : `${property.parkingSpaces} vagas`}
                </span>
              </>
            ) : null}
          </div>

          {/* Card Footer / Hover CTA */}
          <div className="card-footer-actions">
            <span className="discover-link">
              DESCOBRIR <ArrowRight size={14} />
            </span>

            {showCompareBtn && (
              <button
                type="button"
                className={`compare-quick-btn ${isInComparison ? "active" : ""}`}
                onClick={handleCompareClick}
                title={isInComparison ? "Remover da comparação" : "Comparar este imóvel"}
              >
                {isInComparison ? (
                  <>
                    <Check size={12} />
                    <span>COMPARANDO</span>
                  </>
                ) : (
                  <>
                    <Layers size={12} />
                    <span>COMPARAR</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
