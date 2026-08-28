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

  return (
    <article className="aurea-property-card">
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

          {/* Badges */}
          <div className="property-badges">
            {property.exclusive && (
              <span className="badge-exclusive">EXCLUSIVE</span>
            )}
            {property.investment && (
              <span className="badge-investment">INVESTMENT</span>
            )}
            {property.status === "RESERVED" && (
              <span className="badge-reserved">RESERVADO</span>
            )}
            {property.status === "SOLD" && (
              <span className="badge-sold">VENDIDO</span>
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

        {/* Card Content (Directly mimicking reference image) */}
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
                {formatCurrency(property.price, property.currency)}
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
