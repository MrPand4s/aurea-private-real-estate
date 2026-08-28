import React, { useState, useEffect, useMemo } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  Plus,
  Search,
  LayoutGrid,
  List,
  Edit2,
  Copy,
  Star,
  Eye,
  EyeOff,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  ShieldCheck,
  Tag
} from "lucide-react";
import { PropertyRepository } from "../../services/propertyRepository.js";
import { formatCurrency, formatDate } from "../../utils/formatters.js";
import { useToast } from "../../context/ToastContext.jsx";
import "./BrokerOS.css";

export default function PropertiesManager() {
  const [properties, setProperties] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState(searchParams.get("filter") || "TODOS");
  const [keyword, setKeyword] = useState(searchParams.get("q") || "");
  const [viewMode, setViewMode] = useState("list"); // "list" | "grid"
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    document.title = "Gestão de Imóveis — AUREA Broker OS";
    loadProperties();
  }, []);

  const loadProperties = () => {
    setProperties(PropertyRepository.getAll(true));
  };

  const filteredProperties = useMemo(() => {
    let list = [...properties];

    if (keyword.trim()) {
      const q = keyword.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.referenceCode.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.neighborhood.toLowerCase().includes(q)
      );
    }

    switch (activeTab) {
      case "PUBLICADOS":
        return list.filter((p) => p.published && p.status !== "DRAFT");
      case "RASCUNHOS":
        return list.filter((p) => !p.published || p.status === "DRAFT");
      case "DISPONIVEIS":
        return list.filter((p) => p.status === "AVAILABLE");
      case "RESERVADOS":
        return list.filter((p) => p.status === "RESERVED");
      case "VENDIDOS":
        return list.filter((p) => p.status === "SOLD");
      case "DESTAQUES":
        return list.filter((p) => p.featured);
      case "TODOS":
      default:
        return list;
    }
  }, [properties, activeTab, keyword]);

  const handleDuplicate = (id, title) => {
    try {
      const cloned = PropertyRepository.duplicateProperty(id);
      loadProperties();
      addToast(`Cópia criada: “${cloned.title}”.`);
    } catch (e) {
      addToast(e.message, "info");
    }
  };

  const handleToggleFeatured = (id) => {
    const isNowFeatured = PropertyRepository.toggleFeatured(id);
    loadProperties();
    addToast(isNowFeatured ? "Imóvel colocado em destaque na Home." : "Destaque removido da Home.");
  };

  const handleTogglePublished = (id) => {
    const isNowPublished = PropertyRepository.togglePublished(id);
    loadProperties();
    addToast(isNowPublished ? "Imóvel publicado no site público." : "Imóvel ocultado do site público.");
  };

  const handleStatusChange = (id, status) => {
    PropertyRepository.changeStatus(id, status);
    loadProperties();
    addToast(`Status alterado para ${status}.`);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    PropertyRepository.deleteProperty(deleteTarget.id);
    loadProperties();
    addToast(`“${deleteTarget.title}” excluído.`);
    setDeleteTarget(null);
  };

  return (
    <div className="broker-properties-manager">
      {/* Header */}
      <div className="broker-page-header">
        <div className="broker-page-title-wrap">
          <span className="broker-page-eyebrow">ADMINISTRAÇÃO DE INVENTÁRIO</span>
          <h1 className="broker-page-title">Gestão de Propriedades</h1>
          <p className="broker-page-subtitle">
            Cadastre, edite, defina selos e controle a visibilidade pública dos imóveis em tempo real.
          </p>
        </div>

        <div className="broker-page-actions">
          <Link to="/admin/properties/new" className="btn-solid-gold">
            <Plus size={15} />
            <span>+ CADASTRAR NOVO IMÓVEL</span>
          </Link>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="broker-filters-bar">
        <div className="filter-pills-wrap">
          {[
            { id: "TODOS", label: "TODOS" },
            { id: "PUBLICADOS", label: "PUBLICADOS" },
            { id: "RASCUNHOS", label: "RASCUNHOS" },
            { id: "DISPONIVEIS", label: "DISPONÍVEIS" },
            { id: "RESERVADOS", label: "RESERVADOS" },
            { id: "VENDIDOS", label: "VENDIDOS" },
            { id: "DESTAQUES", label: "DESTAQUES" }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`filter-pill ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="filter-tools">
          <div className="broker-global-search" style={{ width: "240px" }}>
            <Search size={14} className="search-icon" />
            <input
              type="text"
              placeholder="Filtrar por nome ou ref..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>

          <div className="view-toggle-btns">
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === "list" ? "active" : ""}`}
              onClick={() => setViewMode("list")}
              title="Lista"
            >
              <List size={15} />
            </button>
            <button
              type="button"
              className={`view-toggle-btn ${viewMode === "grid" ? "active" : ""}`}
              onClick={() => setViewMode("grid")}
              title="Grade"
            >
              <LayoutGrid size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Listing View */}
      {filteredProperties.length === 0 ? (
        <div className="editor-section-card" style={{ textAlign: "center", padding: "4rem" }}>
          <p style={{ color: "var(--color-stone-light)", marginBottom: "1rem" }}>
            Nenhum imóvel encontrado para o filtro selecionado.
          </p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setActiveTab("TODOS");
              setKeyword("");
            }}
          >
            REDEFINIR FILTROS
          </button>
        </div>
      ) : viewMode === "list" ? (
        /* LIST VIEW */
        <div className="broker-table-wrapper">
          <table className="broker-table">
            <thead>
              <tr>
                <th>FOTO & TÍTULO</th>
                <th>CÓDIGO</th>
                <th>LOCALIZAÇÃO</th>
                <th>PREÇO</th>
                <th>STATUS</th>
                <th>SELOS</th>
                <th>HOME</th>
                <th>PUBLICADO</th>
                <th style={{ textAlign: "right" }}>AÇÕES</th>
              </tr>
            </thead>
            <tbody>
              {filteredProperties.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="table-prop-media">
                      <img src={p.coverImage} alt={p.title} className="table-thumb" />
                      <div className="table-prop-info">
                        <Link
                          to={`/admin/properties/${p.id}/edit`}
                          className="table-prop-title"
                          style={{ color: "var(--color-warm-white)" }}
                        >
                          {p.title}
                        </Link>
                        <span className="table-prop-sub">{p.propertyType}</span>
                      </div>
                    </div>
                  </td>
                  <td className="font-mono">{p.referenceCode}</td>
                  <td>{p.city}, {p.state}</td>
                  <td style={{ fontWeight: 500, color: "var(--color-warm-white)" }}>
                    {p.showPrice === false ? "Sob consulta" : formatCurrency(p.price)}
                  </td>
                  <td>
                    <span className={`status-tag ${p.status.toLowerCase()}`}>
                      {p.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "0.3rem", flexWrap: "wrap", maxWidth: "160px" }}>
                      {p.badges && p.badges.length > 0 ? (
                        p.badges.slice(0, 2).map((b) => (
                          <span
                            key={b.id || b.label}
                            className={`badge-item badge-${(b.style || "gold").toLowerCase()}`}
                            style={{ fontSize: "0.5rem", padding: "0.2rem 0.4rem" }}
                          >
                            {b.label}
                          </span>
                        ))
                      ) : (
                        <span style={{ color: "var(--color-stone)", fontSize: "0.7rem" }}>—</span>
                      )}
                      {p.badges && p.badges.length > 2 && (
                        <span style={{ fontSize: "0.6rem", color: "var(--color-stone)" }}>
                          +{p.badges.length - 2}
                        </span>
                      )}
                    </div>
                  </td>
                  <td>
                    <button
                      type="button"
                      className={`action-icon-btn ${p.featured ? "featured-active" : ""}`}
                      onClick={() => handleToggleFeatured(p.id)}
                      title={p.featured ? "Remover destaque da Home" : "Destacar na Home"}
                    >
                      <Star size={14} className={p.featured ? "fill-gold text-gold" : ""} />
                    </button>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="action-icon-btn"
                      onClick={() => handleTogglePublished(p.id)}
                      title={p.published ? "Publicado (clique para ocultar)" : "Oculto (clique para publicar)"}
                    >
                      {p.published ? (
                        <Eye size={15} style={{ color: "#81c784" }} />
                      ) : (
                        <EyeOff size={15} style={{ color: "#ff8a65" }} />
                      )}
                    </button>
                  </td>
                  <td>
                    <div className="row-actions-group" style={{ justifyContent: "flex-end" }}>
                      <Link
                        to={`/admin/properties/${p.id}/edit`}
                        className="action-icon-btn"
                        title="Editar imóvel"
                      >
                        <Edit2 size={13} />
                      </Link>

                      <button
                        type="button"
                        className="action-icon-btn"
                        onClick={() => handleDuplicate(p.id, p.title)}
                        title="Duplicar imóvel"
                      >
                        <Copy size={13} />
                      </button>

                      {p.status !== "RESERVED" && (
                        <button
                          type="button"
                          className="action-icon-btn"
                          onClick={() => handleStatusChange(p.id, "RESERVED")}
                          title="Marcar como Reservado"
                        >
                          <span style={{ fontSize: "0.6rem", fontWeight: 700 }}>RES</span>
                        </button>
                      )}

                      {p.status !== "SOLD" && (
                        <button
                          type="button"
                          className="action-icon-btn"
                          onClick={() => handleStatusChange(p.id, "SOLD")}
                          title="Marcar como Vendido"
                        >
                          <span style={{ fontSize: "0.6rem", fontWeight: 700 }}>VND</span>
                        </button>
                      )}

                      <button
                        type="button"
                        className="action-icon-btn delete"
                        onClick={() => setDeleteTarget(p)}
                        title="Excluir imóvel"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        /* GRID VIEW */
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {filteredProperties.map((p) => (
            <div key={p.id} className="editor-section-card" style={{ padding: "1.25rem", position: "relative" }}>
              <div style={{ position: "relative", height: "180px", overflow: "hidden", marginBottom: "1rem" }}>
                <img
                  src={p.coverImage}
                  alt={p.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div style={{ position: "absolute", top: "0.5rem", left: "0.5rem", display: "flex", gap: "0.3rem" }}>
                  <span className={`status-tag ${p.status.toLowerCase()}`}>{p.status}</span>
                  {p.featured && <span className="badge-item badge-gold">★ HOME</span>}
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                <div>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", color: "var(--color-warm-white)" }}>
                    {p.title}
                  </h3>
                  <span style={{ fontSize: "0.75rem", color: "var(--color-stone)" }}>
                    {p.city}, {p.state} • {p.referenceCode}
                  </span>
                </div>
                <span style={{ color: "var(--color-champagne)", fontWeight: 600, fontSize: "1rem" }}>
                  {p.showPrice === false ? "Sob consulta" : formatCurrency(p.price)}
                </span>
              </div>

              {/* Badges preview */}
              <div style={{ display: "flex", gap: "0.3rem", flexWrap: "wrap", margin: "0.5rem 0" }}>
                {p.badges && p.badges.map((b) => (
                  <span key={b.id || b.label} className={`badge-item badge-${(b.style || "gold").toLowerCase()}`}>
                    {b.label}
                  </span>
                ))}
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "0.85rem", marginTop: "0.85rem" }}>
                <Link to={`/admin/properties/${p.id}/edit`} className="btn-primary" style={{ padding: "0.45rem 0.85rem", fontSize: "0.68rem" }}>
                  EDITAR
                </Link>
                <div className="row-actions-group">
                  <button
                    type="button"
                    className={`action-icon-btn ${p.featured ? "featured-active" : ""}`}
                    onClick={() => handleToggleFeatured(p.id)}
                    title="Destaque"
                  >
                    <Star size={13} />
                  </button>
                  <button
                    type="button"
                    className="action-icon-btn"
                    onClick={() => handleDuplicate(p.id, p.title)}
                    title="Duplicar"
                  >
                    <Copy size={13} />
                  </button>
                  <button
                    type="button"
                    className="action-icon-btn delete"
                    onClick={() => setDeleteTarget(p)}
                    title="Excluir"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="aurea-modal-overlay">
          <div className="modal-confirm-card">
            <div className="confirm-icon-wrap">
              <AlertTriangle size={30} />
            </div>
            <h3 className="confirm-title">Excluir {deleteTarget.title}?</h3>
            <p className="confirm-desc">
              Esta ação removerá o imóvel da experiência pública demonstrativa e dos catálogos.
            </p>
            <div className="confirm-actions-row">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setDeleteTarget(null)}
              >
                CANCELAR
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={confirmDelete}
              >
                EXCLUIR IMÓVEL
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
