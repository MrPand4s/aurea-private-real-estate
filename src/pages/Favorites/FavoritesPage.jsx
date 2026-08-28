import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ArrowRight, Trash2, Layers } from "lucide-react";
import { useFavorites } from "../../context/FavoritesContext.jsx";
import { PropertyRepository } from "../../services/propertyRepository.js";
import PropertyCard from "../../components/common/PropertyCard.jsx";
import "./Favorites.css";

export default function FavoritesPage() {
  const { favorites, favoritesCount } = useFavorites();
  const [favoriteProperties, setFavoriteProperties] = useState([]);

  useEffect(() => {
    document.title = "Imóveis Salvos — AUREA Private Real Estate";
    window.scrollTo(0, 0);

    const all = PropertyRepository.getAll();
    const filtered = all.filter((p) => favorites.includes(p.id));
    setFavoriteProperties(filtered);
  }, [favorites]);

  return (
    <div className="favorites-page">
      <div className="container">
        <header className="favorites-header">
          <div className="favorites-title-block">
            <span className="section-eyebrow">CURADORIA PESSOAL</span>
            <h1 className="favorites-title">Imóveis Salvos</h1>
            <p className="favorites-subtitle">
              Sua seleção reservada de propriedades exclusivas para acompanhar e comparar.
            </p>
          </div>

          <div className="favorites-count-badge">
            <Heart size={16} className="text-gold" />
            <span>{favoritesCount} {favoritesCount === 1 ? "PROPRIEDADE SALVA" : "PROPRIEDADES SALVAS"}</span>
          </div>
        </header>

        {favoriteProperties.length === 0 ? (
          <div className="favorites-empty-card">
            <div className="empty-icon-wrap">
              <Heart size={44} className="text-stone" />
            </div>
            <h3 className="empty-title">Nenhum imóvel salvo ainda</h3>
            <p className="empty-desc">
              Você pode clicar no ícone de estrela nos cards das propriedades para adicioná-las à sua seleção personalizada.
            </p>
            <Link to="/properties" className="btn-solid-gold">
              <span>EXPLORAR PROPRIEDADES</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="favorites-grid">
            {favoriteProperties.map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
