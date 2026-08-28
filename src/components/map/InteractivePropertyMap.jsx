import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, X, ArrowRight } from "lucide-react";
import { formatCurrency, formatArea } from "../../utils/formatters.js";
import "./InteractivePropertyMap.css";

// Normalized coordinate mapping for southeastern / coastal Brazilian locations
const LOCATION_COORDINATES = {
  "prop-01": { x: 52, y: 44 }, // Serra do Cipó, MG
  "prop-02": { x: 74, y: 32 }, // Trancoso, BA
  "prop-03": { x: 42, y: 62 }, // Itaim Bibi, SP
  "prop-04": { x: 50, y: 48 }, // Nova Lima, MG
  "prop-05": { x: 58, y: 60 }, // Joatinga, RJ
  "prop-06": { x: 68, y: 55 }, // Búzios, RJ
  "prop-07": { x: 40, y: 64 }, // Jardins, SP
  "prop-08": { x: 54, y: 63 }, // Costa Verde, RJ
  "prop-09": { x: 49, y: 46 }, // Mangabeiras, BH, MG
  "prop-10": { x: 76, y: 34 }, // Falésias Trancoso, BA
  "prop-11": { x: 59, y: 61 }, // Copacabana, RJ
  "prop-12": { x: 48, y: 50 }  // Serra da Moeda, MG
};

export default function InteractivePropertyMap({ properties = [] }) {
  const [selectedProperty, setSelectedProperty] = useState(properties[0] || null);

  return (
    <div className="aurea-vector-map" role="region" aria-label="Mapa Interativo de Propriedades">
      {/* SVG Stylized Cartographic Background */}
      <svg
        viewBox="0 0 100 80"
        className="map-vector-svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Subtle coordinate grid lines */}
        <defs>
          <radialGradient id="mapGlow" cx="55%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#1c1b19" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0.95" />
          </radialGradient>
          <pattern id="cartoGrid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(198,163,106,0.06)" strokeWidth="0.5" />
          </pattern>
        </defs>

        <rect width="100" height="80" fill="url(#mapGlow)" />
        <rect width="100" height="80" fill="url(#cartoGrid)" />

        {/* Coastline vector curves (Stylized Brazil Southeast Atlantic Line) */}
        <path
          d="M 25 15 C 38 25, 62 20, 75 28 C 82 34, 76 42, 70 52 C 65 58, 55 65, 46 68 C 36 71, 28 75, 20 78"
          fill="none"
          stroke="rgba(198, 163, 106, 0.22)"
          strokeWidth="0.8"
          strokeDasharray="2, 2"
        />

        {/* Topographic elevation contours */}
        <path
          d="M 40 35 Q 52 42, 54 52 T 44 60"
          fill="none"
          stroke="rgba(255, 255, 255, 0.05)"
          strokeWidth="0.6"
        />
        <path
          d="M 45 38 Q 50 44, 52 50 T 46 56"
          fill="none"
          stroke="rgba(255, 255, 255, 0.04)"
          strokeWidth="0.5"
        />

        {/* Region Labels */}
        <text x="76" y="24" fill="#6d655a" fontSize="2.8" fontFamily="sans-serif" letterSpacing="0.4">
          SUL DA BAHIA
        </text>
        <text x="44" y="42" fill="#6d655a" fontSize="2.8" fontFamily="sans-serif" letterSpacing="0.4">
          MINAS GERAIS
        </text>
        <text x="64" y="62" fill="#6d655a" fontSize="2.8" fontFamily="sans-serif" letterSpacing="0.4">
          RIO DE JANEIRO
        </text>
        <text x="28" y="64" fill="#6d655a" fontSize="2.8" fontFamily="sans-serif" letterSpacing="0.4">
          SÃO PAULO
        </text>
        <text x="78" y="70" fill="#46423b" fontSize="2.5" fontFamily="serif" fontStyle="italic">
          Oceano Atlântico
        </text>
      </svg>

      {/* Property Pins */}
      <div className="map-pins-layer">
        {properties.map((prop) => {
          const coords = LOCATION_COORDINATES[prop.id] || { x: 50, y: 50 };
          const isSelected = selectedProperty && selectedProperty.id === prop.id;

          return (
            <button
              key={prop.id}
              type="button"
              className={`map-pin-btn ${isSelected ? "active" : ""}`}
              style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
              onClick={() => setSelectedProperty(prop)}
              title={`${prop.title} — ${prop.city}`}
              aria-label={`Ver ${prop.title}`}
            >
              <div className="pin-pulse"></div>
              <div className="pin-core">
                <MapPin size={15} />
              </div>
              <span className="pin-label">{prop.title}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Property Floating Preview Card */}
      {selectedProperty && (
        <div className="map-preview-drawer">
          <button
            type="button"
            className="drawer-close-btn"
            onClick={() => setSelectedProperty(null)}
            aria-label="Fechar preview"
          >
            <X size={16} />
          </button>

          <img
            src={selectedProperty.coverImage}
            alt={selectedProperty.title}
            className="drawer-thumb"
          />

          <div className="drawer-info">
            <span className="drawer-loc">
              {selectedProperty.city}, {selectedProperty.state}
            </span>
            <h4 className="drawer-title">{selectedProperty.title}</h4>
            <div className="drawer-price">
              {formatCurrency(selectedProperty.price)}
            </div>
            <div className="drawer-specs">
              <span>{formatArea(selectedProperty.builtArea)}</span>
              <span>•</span>
              <span>{selectedProperty.suites} suítes</span>
            </div>
            <Link
              to={`/property/${selectedProperty.slug}`}
              className="btn-solid-gold drawer-cta"
            >
              <span>VER DETALHES</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
