import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
  LayoutGrid,
  List,
  Map as MapIcon,
  SlidersHorizontal,
  X,
  RotateCcw,
  Search,
  Filter
} from "lucide-react";
import { PropertyRepository } from "../../services/propertyRepository.js";
import { formatCurrency, formatArea } from "../../utils/formatters.js";
import PropertyCard from "../../components/common/PropertyCard.jsx";
import InteractivePropertyMap from "../../components/map/InteractivePropertyMap.jsx";
import "./PropertyExplorer.css";

export default function PropertyExplorer() {
  const [searchParams, setSearchParams] = useSearchParams();

  // View mode: "grid" | "list" | "map"
  const [viewMode, setViewMode] = useState(searchParams.get("view") || "grid");

  // Filter States
  const [keyword, setKeyword] = useState(searchParams.get("q") || "");
  const [city, setCity] = useState(searchParams.get("location") || "TODAS");
  const [propertyType, setPropertyType] = useState(searchParams.get("propertyType") || "TODOS");
  const [transactionType, setTransactionType] = useState(searchParams.get("type") || "TODOS");
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "newest");
  const [minBedrooms, setMinBedrooms] = useState(searchParams.get("bedrooms") || "");
  const [minSuites, setMinSuites] = useState(searchParams.get("suites") || "");
  const [minArea, setMinArea] = useState(searchParams.get("minArea") || "");
  const [priceBracket, setPriceBracket] = useState(searchParams.get("price") || "TODOS");
  const [lifestyleTag, setLifestyleTag] = useState(searchParams.get("filter") || "TODAS");

  // Boolean toggles
  const [exclusiveOnly, setExclusiveOnly] = useState(searchParams.get("exclusive") === "true");
  const [investmentOnly, setInvestmentOnly] = useState(searchParams.get("investment") === "true");
  const [furnishedOnly, setFurnishedOnly] = useState(false);
  const [petFriendlyOnly, setPetFriendlyOnly] = useState(false);

  // Mobile Filter Drawer
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    document.title = "Property Explorer — AUREA Private Real Estate";
    window.scrollTo(0, 0);
  }, []);

  // Update view mode when URL param changes
  useEffect(() => {
    const view = searchParams.get("view");
    if (view && ["grid", "list", "map"].includes(view)) {
      setViewMode(view);
    }
  }, [searchParams]);

  // Compute filtered properties
  const filteredProperties = useMemo(() => {
    let minPrice = null;
    let maxPrice = null;

    if (priceBracket === "ate-15m") maxPrice = 15000000;
    if (priceBracket === "15m-25m") { minPrice = 15000000; maxPrice = 25000000; }
    if (priceBracket === "25m-35m") { minPrice = 25000000; maxPrice = 35000000; }
    if (priceBracket === "acima-35m") minPrice = 35000000;

    const criteria = {
      city: city !== "TODAS" ? city : null,
      propertyType: propertyType !== "TODOS" ? propertyType : null,
      transactionType: transactionType !== "TODOS" ? transactionType : null,
      minPrice,
      maxPrice,
      bedrooms: minBedrooms ? Number(minBedrooms) : null,
      suites: minSuites ? Number(minSuites) : null,
      minArea: minArea ? Number(minArea) : null,
      lifestyleTag: lifestyleTag !== "TODAS" ? lifestyleTag : null,
      exclusiveOnly,
      investmentOnly,
      furnishedOnly,
      petFriendlyOnly,
      sortBy
    };

    let result = PropertyRepository.filter(criteria);

    if (keyword.trim()) {
      const q = keyword.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.neighborhood.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    return result;
  }, [
    city,
    propertyType,
    transactionType,
    priceBracket,
    minBedrooms,
    minSuites,
    minArea,
    lifestyleTag,
    exclusiveOnly,
    investmentOnly,
    furnishedOnly,
    petFriendlyOnly,
    sortBy,
    keyword
  ]);

  const handleResetFilters = () => {
    setKeyword("");
    setCity("TODAS");
    setPropertyType("TODOS");
    setTransactionType("TODOS");
    setSortBy("newest");
    setMinBedrooms("");
    setMinSuites("");
    setMinArea("");
    setPriceBracket("TODOS");
    setLifestyleTag("TODAS");
    setExclusiveOnly(false);
    setInvestmentOnly(false);
    setFurnishedOnly(false);
    setPetFriendlyOnly(false);
    setSearchParams({});
  };

  const hasActiveFilters =
    city !== "TODAS" ||
    propertyType !== "TODOS" ||
    transactionType !== "TODOS" ||
    priceBracket !== "TODOS" ||
    lifestyleTag !== "TODAS" ||
    minBedrooms !== "" ||
    minSuites !== "" ||
    minArea !== "" ||
    exclusiveOnly ||
    investmentOnly ||
    furnishedOnly ||
    petFriendlyOnly ||
    keyword !== "";

  return (
    <div className="property-explorer-page">
      <div className="container">
        {/* Explorer Header */}
        <header className="explorer-header">
          <div className="explorer-title-block">
            <span className="section-eyebrow">PORTFÓLIO PRIVADO</span>
            <h1 className="explorer-title">Property Explorer</h1>
            <p className="explorer-subtitle">
              Navegue pela nossa seleção criteriosa de residências extraordinárias e refúgios únicos.
            </p>
          </div>

          {/* Search bar in header */}
          <div className="explorer-search-input-wrap">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Buscar por nome, bairro, serra, praia..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="explorer-search-input"
            />
            {keyword && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setKeyword("")}
              >
                <X size={14} />
              </button>
            )}
          </div>
        </header>

        {/* Action Controls Bar */}
        <div className="explorer-controls-bar">
          <div className="results-count-badge">
            <strong>{filteredProperties.length}</strong> PROPRIEDADES ENCONTRADAS
          </div>

          <div className="controls-right">
            {/* Sort Dropdown */}
            <div className="sort-dropdown-wrap">
              <label htmlFor="explorer-sort">ORDENAÇÃO:</label>
              <select
                id="explorer-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="sort-select"
              >
                <option value="newest">Mais Recentes</option>
                <option value="price_asc">Menor Valor</option>
                <option value="price_desc">Maior Valor</option>
                <option value="area_desc">Maior Área</option>
              </select>
            </div>

            {/* View Mode Toggle: Grid, List, Map */}
            <div className="view-mode-toggle" role="group" aria-label="Modo de Visualização">
              <button
                type="button"
                className={`view-btn ${viewMode === "grid" ? "active" : ""}`}
                onClick={() => setViewMode("grid")}
                title="Visualização em Grade"
                aria-label="Grade"
              >
                <LayoutGrid size={16} />
              </button>
              <button
                type="button"
                className={`view-btn ${viewMode === "list" ? "active" : ""}`}
                onClick={() => setViewMode("list")}
                title="Visualização em Lista"
                aria-label="Lista"
              >
                <List size={16} />
              </button>
              <button
                type="button"
                className={`view-btn ${viewMode === "map" ? "active" : ""}`}
                onClick={() => setViewMode("map")}
                title="Visualização no Mapa"
                aria-label="Mapa"
              >
                <MapIcon size={16} />
              </button>
            </div>

            {/* Mobile filter button */}
            <button
              type="button"
              className="mobile-filter-trigger"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <Filter size={16} />
              <span>FILTROS</span>
            </button>
          </div>
        </div>

        {/* Main Explorer Content: Sidebar + Viewport */}
        <div className="explorer-layout">
          {/* Desktop Filter Sidebar */}
          <aside className="explorer-sidebar">
            <div className="sidebar-header">
              <span className="sidebar-title">FILTRAR ATIVOS</span>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="reset-filters-btn"
                  onClick={handleResetFilters}
                >
                  <RotateCcw size={12} /> LIMPAR
                </button>
              )}
            </div>

            {/* Filter: Location */}
            <div className="filter-group">
              <label className="filter-label">LOCALIZAÇÃO</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="filter-select"
              >
                <option value="TODAS">Todas as Localidades</option>
                <option value="Trancoso">Trancoso, BA</option>
                <option value="Costa Verde">Costa Verde / Angra, RJ</option>
                <option value="Serra do Cipó">Serra do Cipó, MG</option>
                <option value="Nova Lima">Nova Lima, MG</option>
                <option value="São Paulo">São Paulo, SP</option>
                <option value="Rio de Janeiro">Rio de Janeiro, RJ</option>
                <option value="Búzios">Búzios, RJ</option>
                <option value="Belo Horizonte">Belo Horizonte, MG</option>
              </select>
            </div>

            {/* Filter: Property Type */}
            <div className="filter-group">
              <label className="filter-label">TIPO DE PROPRIEDADE</label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="filter-select"
              >
                <option value="TODOS">Todos os Tipos</option>
                <option value="CASA">Casa</option>
                <option value="COBERTURA">Cobertura</option>
                <option value="VILLA">Villa</option>
                <option value="RESIDÊNCIA">Residência</option>
                <option value="APARTAMENTO">Apartamento</option>
                <option value="TERRENO PREMIUM">Terreno Premium</option>
              </select>
            </div>

            {/* Filter: Price Bracket */}
            <div className="filter-group">
              <label className="filter-label">FAIXA DE VALOR</label>
              <select
                value={priceBracket}
                onChange={(e) => setPriceBracket(e.target.value)}
                className="filter-select"
              >
                <option value="TODOS">Qualquer Valor</option>
                <option value="ate-15m">Até R$ 15 Milhões</option>
                <option value="15m-25m">R$ 15M a R$ 25 Milhões</option>
                <option value="25m-35m">R$ 25M a R$ 35 Milhões</option>
                <option value="acima-35m">Acima de R$ 35 Milhões</option>
              </select>
            </div>

            {/* Filter: Lifestyle Dimension */}
            <div className="filter-group">
              <label className="filter-label">ESTILO DE VIDA</label>
              <select
                value={lifestyleTag}
                onChange={(e) => setLifestyleTag(e.target.value)}
                className="filter-select"
              >
                <option value="TODAS">Todos os Estilos</option>
                <option value="beach">Mar & Praias</option>
                <option value="mountain">Serra & Montanha</option>
                <option value="waterfront">Waterfront / Náutico</option>
                <option value="nature">Natureza & Verde</option>
                <option value="privacy">Privacidade Extrema</option>
                <option value="urban">Vida Urbana / Jardins</option>
                <option value="panoramic-view">Vista Panorâmica</option>
                <option value="investment">Patrimonial / Investment</option>
              </select>
            </div>

            {/* Filter: Suites & Bedrooms */}
            <div className="filter-row">
              <div className="filter-group flex-1">
                <label className="filter-label">SUÍTES (MIN)</label>
                <select
                  value={minSuites}
                  onChange={(e) => setMinSuites(e.target.value)}
                  className="filter-select"
                >
                  <option value="">Todas</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                  <option value="5">5+</option>
                  <option value="6">6+</option>
                </select>
              </div>

              <div className="filter-group flex-1">
                <label className="filter-label">ÁREA MIN</label>
                <select
                  value={minArea}
                  onChange={(e) => setMinArea(e.target.value)}
                  className="filter-select"
                >
                  <option value="">Todas</option>
                  <option value="400">400 m²+</option>
                  <option value="600">600 m²+</option>
                  <option value="800">800 m²+</option>
                  <option value="1000">1.000 m²+</option>
                </select>
              </div>
            </div>

            {/* Checkbox Toggles */}
            <div className="filter-checkboxes">
              <label className="checkbox-item">
                <input
                  type="checkbox"
                  checked={exclusiveOnly}
                  onChange={(e) => setExclusiveOnly(e.target.checked)}
                />
                <span>Exclusivos AUREA</span>
              </label>

              <label className="checkbox-item">
                <input
                  type="checkbox"
                  checked={investmentOnly}
                  onChange={(e) => setInvestmentOnly(e.target.checked)}
                />
                <span>Investment Lens</span>
              </label>

              <label className="checkbox-item">
                <input
                  type="checkbox"
                  checked={furnishedOnly}
                  onChange={(e) => setFurnishedOnly(e.target.checked)}
                />
                <span>Mobiliado / Decorado</span>
              </label>

              <label className="checkbox-item">
                <input
                  type="checkbox"
                  checked={petFriendlyOnly}
                  onChange={(e) => setPetFriendlyOnly(e.target.checked)}
                />
                <span>Pet Friendly</span>
              </label>
            </div>
          </aside>

          {/* Main Results Viewport */}
          <main className="explorer-results-viewport">
            {filteredProperties.length === 0 ? (
              <div className="no-results-box">
                <h3 className="no-results-title">Nenhum imóvel encontrado</h3>
                <p className="no-results-desc">
                  Não encontramos propriedades com a combinação exata de filtros selecionada.
                </p>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleResetFilters}
                >
                  REDEFINIR FILTROS
                </button>
              </div>
            ) : viewMode === "map" ? (
              /* MAP VIEW */
              <div className="map-view-container">
                <InteractivePropertyMap properties={filteredProperties} />
              </div>
            ) : viewMode === "list" ? (
              /* LIST VIEW */
              <div className="properties-list-container">
                {filteredProperties.map((prop) => (
                  <div key={prop.id} className="property-list-row">
                    <Link to={`/property/${prop.slug}`} className="list-row-media">
                      <img src={prop.coverImage} alt={prop.title} />
                      {prop.exclusive && <span className="badge-exclusive">EXCLUSIVE</span>}
                    </Link>

                    <div className="list-row-content">
                      <div className="list-row-top">
                        <div>
                          <span className="list-row-loc">{prop.city}, {prop.state}</span>
                          <h3 className="list-row-title">
                            <Link to={`/property/${prop.slug}`}>{prop.title}</Link>
                          </h3>
                        </div>
                        <div className="list-row-price">
                          {formatCurrency(prop.price)}
                        </div>
                      </div>

                      <p className="list-row-desc">{prop.shortDescription}</p>

                      <div className="list-row-bottom">
                        <div className="list-row-specs">
                          <span>{formatArea(prop.builtArea)}</span>
                          <span>•</span>
                          <span>{prop.suites} suítes</span>
                          <span>•</span>
                          <span>{prop.parkingSpaces} vagas</span>
                        </div>

                        <Link to={`/property/${prop.slug}`} className="btn-link-gold">
                          EXPLORAR →
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* GRID VIEW */
              <div className="properties-grid-container">
                {filteredProperties.map((prop) => (
                  <PropertyCard key={prop.id} property={prop} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <div className={`mobile-filter-drawer ${mobileFiltersOpen ? "open" : ""}`}>
        <div className="mobile-filter-header">
          <span className="sidebar-title">FILTRAR ATIVOS</span>
          <button
            type="button"
            className="drawer-close-btn"
            onClick={() => setMobileFiltersOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="mobile-filter-body">
          <div className="filter-group">
            <label className="filter-label">LOCALIZAÇÃO</label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="filter-select"
            >
              <option value="TODAS">Todas as Localidades</option>
              <option value="Trancoso">Trancoso, BA</option>
              <option value="Costa Verde">Costa Verde, RJ</option>
              <option value="Serra do Cipó">Serra do Cipó, MG</option>
              <option value="Nova Lima">Nova Lima, MG</option>
              <option value="São Paulo">São Paulo, SP</option>
              <option value="Rio de Janeiro">Rio de Janeiro, RJ</option>
              <option value="Búzios">Búzios, RJ</option>
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label">TIPO</label>
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="filter-select"
            >
              <option value="TODOS">Todos os Tipos</option>
              <option value="CASA">Casa</option>
              <option value="COBERTURA">Cobertura</option>
              <option value="VILLA">Villa</option>
              <option value="RESIDÊNCIA">Residência</option>
              <option value="APARTAMENTO">Apartamento</option>
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label">FAIXA DE VALOR</label>
            <select
              value={priceBracket}
              onChange={(e) => setPriceBracket(e.target.value)}
              className="filter-select"
            >
              <option value="TODOS">Qualquer Valor</option>
              <option value="ate-15m">Até R$ 15 Milhões</option>
              <option value="15m-25m">R$ 15M a R$ 25 Milhões</option>
              <option value="25m-35m">R$ 25M a R$ 35 Milhões</option>
              <option value="acima-35m">Acima de R$ 35 Milhões</option>
            </select>
          </div>

          <div className="filter-checkboxes">
            <label className="checkbox-item">
              <input
                type="checkbox"
                checked={exclusiveOnly}
                onChange={(e) => setExclusiveOnly(e.target.checked)}
              />
              <span>Apenas Exclusivos</span>
            </label>
            <label className="checkbox-item">
              <input
                type="checkbox"
                checked={investmentOnly}
                onChange={(e) => setInvestmentOnly(e.target.checked)}
              />
              <span>Investment Lens</span>
            </label>
          </div>

          <div className="mobile-filter-footer">
            <button
              type="button"
              className="btn-primary"
              onClick={handleResetFilters}
            >
              LIMPAR
            </button>
            <button
              type="button"
              className="btn-solid-gold"
              onClick={() => setMobileFiltersOpen(false)}
            >
              VER RESULTADOS ({filteredProperties.length})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
