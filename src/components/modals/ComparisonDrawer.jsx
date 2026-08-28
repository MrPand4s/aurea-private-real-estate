import React from "react";
import { Link } from "react-router-dom";
import { Layers, X, ArrowRight, Trash2 } from "lucide-react";
import { useFavorites } from "../../context/FavoritesContext.jsx";
import { formatCurrency } from "../../utils/formatters.js";
import "./ComparisonDrawer.css";

export default function ComparisonDrawer() {
  const { comparisonList, removeFromComparison, clearComparison } = useFavorites();

  if (comparisonList.length === 0) return null;

  return (
    <div className="comparison-floating-bar" role="region" aria-label="Barra de Comparação">
      <div className="comparison-bar-inner">
        <div className="comparison-bar-info">
          <div className="bar-icon-wrap">
            <Layers size={18} className="text-gold" />
          </div>
          <div>
            <span className="bar-title">COMPARAR ATIVOS ({comparisonList.length}/3)</span>
            <span className="bar-sub">Selecione até 3 propriedades para comparar lado a lado</span>
          </div>
        </div>

        <div className="comparison-items-preview">
          {comparisonList.map((item) => (
            <div key={item.id} className="preview-chip">
              <img src={item.coverImage} alt={item.title} className="chip-thumb" />
              <div className="chip-details">
                <span className="chip-title">{item.title}</span>
                <span className="chip-price">{formatCurrency(item.price)}</span>
              </div>
              <button
                type="button"
                className="chip-remove-btn"
                onClick={() => removeFromComparison(item.id)}
                title="Remover da comparação"
                aria-label={`Remover ${item.title}`}
              >
                <X size={13} />
              </button>
            </div>
          ))}
        </div>

        <div className="comparison-bar-actions">
          <button
            type="button"
            className="clear-all-btn"
            onClick={clearComparison}
            title="Limpar seleção"
          >
            <Trash2 size={14} />
            <span>LIMPAR</span>
          </button>

          <Link to="/compare" className="btn-solid-gold compare-launch-btn">
            <span>COMPARAR AGORA</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}
