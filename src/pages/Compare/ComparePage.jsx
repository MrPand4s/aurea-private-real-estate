import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Layers, X, ArrowRight, Calendar, CheckCircle2, Shield } from "lucide-react";
import { useFavorites } from "../../context/FavoritesContext.jsx";
import { useModal } from "../../context/ModalContext.jsx";
import { formatCurrency, formatArea } from "../../utils/formatters.js";
import "./Compare.css";

export default function ComparePage() {
  const { comparisonList, removeFromComparison, clearComparison } = useFavorites();
  const { openScheduleModal } = useModal();

  useEffect(() => {
    document.title = "Comparador de Ativos — AUREA Private Real Estate";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="compare-page">
      <div className="container">
        <header className="compare-header">
          <div className="compare-title-block">
            <span className="section-eyebrow">ANÁLISE COMPARATIVA</span>
            <h1 className="compare-title">Comparador de Ativos</h1>
            <p className="compare-subtitle">
              Avaliação lado a lado das dimensões arquitetônicas, espaciais e de valor das propriedades selecionadas.
            </p>
          </div>

          {comparisonList.length > 0 && (
            <div className="compare-header-actions">
              <span className="compare-count-tag">{comparisonList.length}/3 PROPRIEDADES</span>
              <button
                type="button"
                className="btn-secondary"
                onClick={clearComparison}
              >
                LIMPAR TODAS
              </button>
            </div>
          )}
        </header>

        {comparisonList.length === 0 ? (
          <div className="compare-empty-card">
            <div className="empty-icon-wrap">
              <Layers size={44} className="text-stone" />
            </div>
            <h3 className="empty-title">Nenhum imóvel selecionado para comparação</h3>
            <p className="empty-desc">
              Você pode selecionar até 3 propriedades clicando no botão <strong>+ COMPARAR</strong> nos cards do Property Explorer ou da Home.
            </p>
            <Link to="/properties" className="btn-solid-gold">
              <span>EXPLORAR E SELECIONAR IMÓVEIS</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="compare-matrix-wrapper">
            <div className="compare-matrix-scroll">
              <div
                className="compare-matrix"
                style={{
                  gridTemplateColumns: `240px repeat(${comparisonList.length}, minmax(280px, 1fr))`
                }}
              >
                {/* ROW 1: Visual Header */}
                <div className="matrix-cell matrix-label-cell header-cell">
                  <span className="cell-label-title">PROPRIEDADE</span>
                </div>
                {comparisonList.map((item) => (
                  <div key={item.id} className="matrix-cell property-preview-cell">
                    <button
                      type="button"
                      className="remove-compare-item-btn"
                      onClick={() => removeFromComparison(item.id)}
                      title="Remover"
                      aria-label={`Remover ${item.title}`}
                    >
                      <X size={15} />
                    </button>
                    <img src={item.coverImage} alt={item.title} className="matrix-prop-img" />
                    <h3 className="matrix-prop-title">{item.title}</h3>
                    <span className="matrix-prop-loc">{item.city}, {item.state}</span>
                    <span className="matrix-prop-price">{formatCurrency(item.price)}</span>
                    <button
                      type="button"
                      className="btn-solid-gold matrix-schedule-btn"
                      onClick={() => openScheduleModal(item)}
                    >
                      <Calendar size={13} />
                      <span>AGENDAR VISITA</span>
                    </button>
                  </div>
                ))}

                {/* ROW 2: Price */}
                <div className="matrix-cell matrix-label-cell">VALOR DO ATIVO</div>
                {comparisonList.map((item) => (
                  <div key={item.id} className="matrix-cell value-cell highlight">
                    {formatCurrency(item.price, item.currency)}
                  </div>
                ))}

                {/* ROW 3: Type & Status */}
                <div className="matrix-cell matrix-label-cell">TIPOLOGIA & STATUS</div>
                {comparisonList.map((item) => (
                  <div key={item.id} className="matrix-cell value-cell">
                    <div>{item.propertyType}</div>
                    <span className="status-pill">{item.status}</span>
                  </div>
                ))}

                {/* ROW 4: Location */}
                <div className="matrix-cell matrix-label-cell">LOCALIZAÇÃO & BAIRRO</div>
                {comparisonList.map((item) => (
                  <div key={item.id} className="matrix-cell value-cell">
                    <strong>{item.city}, {item.state}</strong>
                    <div className="text-muted-sm">{item.neighborhood || "—"}</div>
                  </div>
                ))}

                {/* ROW 5: Built Area */}
                <div className="matrix-cell matrix-label-cell">ÁREA CONSTRUÍDA</div>
                {comparisonList.map((item) => (
                  <div key={item.id} className="matrix-cell value-cell">
                    {formatArea(item.builtArea)}
                  </div>
                ))}

                {/* ROW 6: Land Area */}
                <div className="matrix-cell matrix-label-cell">ÁREA DO TERRENO</div>
                {comparisonList.map((item) => (
                  <div key={item.id} className="matrix-cell value-cell">
                    {item.landArea > 0 ? formatArea(item.landArea) : "—"}
                  </div>
                ))}

                {/* ROW 7: Suites & Bedrooms */}
                <div className="matrix-cell matrix-label-cell">SUÍTES / DORMITÓRIOS</div>
                {comparisonList.map((item) => (
                  <div key={item.id} className="matrix-cell value-cell">
                    {item.suites} suítes ({item.bedrooms} dormitórios)
                  </div>
                ))}

                {/* ROW 8: Parking spaces */}
                <div className="matrix-cell matrix-label-cell">VAGAS DE GARAGEM</div>
                {comparisonList.map((item) => (
                  <div key={item.id} className="matrix-cell value-cell">
                    {item.parkingSpaces} vagas privativas
                  </div>
                ))}

                {/* ROW 9: Condominium & IPTU */}
                <div className="matrix-cell matrix-label-cell">CONDOMÍNIO / IPTU</div>
                {comparisonList.map((item) => (
                  <div key={item.id} className="matrix-cell value-cell">
                    <div>Cond: {formatCurrency(item.condominiumFee)}/mês</div>
                    <div className="text-muted-sm">IPTU: {formatCurrency(item.iptu)}/ano</div>
                  </div>
                ))}

                {/* ROW 10: Lifestyle Dimensions */}
                <div className="matrix-cell matrix-label-cell">LIFESTYLE TAGS</div>
                {comparisonList.map((item) => (
                  <div key={item.id} className="matrix-cell value-cell">
                    <div className="lifestyle-pills-wrap">
                      {item.lifestyleTags.map((tag) => (
                        <span key={tag} className="lifestyle-mini-pill">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}

                {/* ROW 11: Top Features */}
                <div className="matrix-cell matrix-label-cell">DESTAQUES DE DIFERENCIAÇÃO</div>
                {comparisonList.map((item) => (
                  <div key={item.id} className="matrix-cell value-cell">
                    <ul className="mini-features-list">
                      {(item.features || []).slice(0, 3).map((f, idx) => (
                        <li key={idx}>
                          <CheckCircle2 size={13} className="text-gold" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                {/* ROW 12: Actions */}
                <div className="matrix-cell matrix-label-cell footer-cell">AÇÕES</div>
                {comparisonList.map((item) => (
                  <div key={item.id} className="matrix-cell footer-cell">
                    <Link
                      to={`/property/${item.slug}`}
                      className="btn-primary btn-full-width"
                    >
                      <span>DETALHES COMPLETOS</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
