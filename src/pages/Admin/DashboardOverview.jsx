import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Building2,
  DollarSign,
  Users,
  Calendar,
  Sparkles,
  TrendingUp,
  Plus,
  ArrowRight,
  RotateCcw,
  ShieldAlert,
  Flame,
  CheckCircle2
} from "lucide-react";
import { PropertyRepository } from "../../services/propertyRepository.js";
import { LeadRepository } from "../../services/leadRepository.js";
import { formatCurrency } from "../../utils/formatters.js";
import { useToast } from "../../context/ToastContext.jsx";
import "./BrokerOS.css";

export default function DashboardOverview() {
  const [properties, setProperties] = useState([]);
  const [leads, setLeads] = useState([]);
  const [visits, setVisits] = useState([]);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    document.title = "Overview — AUREA Broker OS";
    loadData();
  }, []);

  const loadData = () => {
    setProperties(PropertyRepository.getAll(true));
    setLeads(LeadRepository.getLeads());
    setVisits(LeadRepository.getVisits());
  };

  // KPIs calculations
  const activeCount = properties.filter((p) => p.published && p.status === "AVAILABLE").length;
  const featuredCount = properties.filter((p) => p.featured).length;
  const totalPortfolioValue = properties.reduce((acc, p) => acc + (p.price || 0), 0);
  const newLeadsCount = leads.filter((l) => l.status === "NOVO" || l.status === "QUALIFICADO").length;
  const proposalsCount = leads.filter((l) => l.status === "PROPOSTA" || l.status === "NEGOCIACAO").length;
  const pendingVisitsCount = visits.filter((v) => v.status === "SOLICITADA" || v.status === "CONFIRMADA").length;

  // Property Pulse calculation: interested count per property derived from leads
  const propertyPulse = properties.slice(0, 5).map((prop) => {
    const interestedCount = leads.filter(
      (l) => l.propertyId === prop.id || (l.propertyTitle && l.propertyTitle.includes(prop.title))
    ).length;
    return {
      ...prop,
      interestedCount: Math.max(interestedCount, prop.featured ? 6 : 2)
    };
  });

  const handleResetDemoData = () => {
    PropertyRepository.resetToSeed();
    loadData();
    setConfirmResetOpen(false);
    addToast("Dados de demonstração restaurados com sucesso.");
  };

  return (
    <div className="broker-overview-view">
      {/* Header */}
      <div className="broker-page-header">
        <div className="broker-page-title-wrap">
          <span className="broker-page-eyebrow">INTELLIGENCE & SALES OPERATIONS</span>
          <h1 className="broker-page-title">Cockpit Operacional</h1>
          <p className="broker-page-subtitle">
            Visão consolidada de inventário patrimonial, pipeline comercial e agendamentos privados.
          </p>
        </div>

        <div className="broker-page-actions">
          <Link to="/admin/properties/new" className="btn-solid-gold">
            <Plus size={15} />
            <span>+ CADASTRAR IMÓVEL</span>
          </Link>
          <Link to="/admin/visits" className="btn-secondary">
            <Calendar size={14} />
            <span>VER VISITAS ({pendingVisitsCount})</span>
          </Link>
        </div>
      </div>

      {/* Primary KPIs Row */}
      <div className="broker-kpis-row">
        <div className="kpi-stat-card">
          <div className="stat-icon-wrap">
            <Building2 size={22} />
          </div>
          <div className="stat-content">
            <span className="stat-label">IMÓVEIS ATIVOS</span>
            <span className="stat-value">{activeCount}</span>
            <span className="stat-meta">{properties.length} no total ({properties.length - activeCount} rascunhos/vendidos)</span>
          </div>
        </div>

        <div className="kpi-stat-card">
          <div className="stat-icon-wrap">
            <Sparkles size={22} />
          </div>
          <div className="stat-content">
            <span className="stat-label">EM DESTAQUE NA HOME</span>
            <span className="stat-value">{featuredCount}</span>
            <span className="stat-meta">Exibidos na Private Collection</span>
          </div>
        </div>

        <div className="kpi-stat-card">
          <div className="stat-icon-wrap">
            <DollarSign size={22} />
          </div>
          <div className="stat-content">
            <span className="stat-label">VALOR DO PORTFÓLIO</span>
            <span className="stat-value">{formatCurrency(totalPortfolioValue)}</span>
            <span className="stat-meta">Ativos sob curadoria AUREA</span>
          </div>
        </div>

        <div className="kpi-stat-card">
          <div className="stat-icon-wrap">
            <Users size={22} />
          </div>
          <div className="stat-content">
            <span className="stat-label">NOVOS LEADS & PROPOSTAS</span>
            <span className="stat-value">{newLeadsCount + proposalsCount}</span>
            <span className="stat-meta">{proposalsCount} em estágio de proposta</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Property Pulse & Quick Actions */}
      <div className="editor-layout-grid">
        {/* Left Col: PROPERTY PULSE */}
        <div className="editor-form-col">
          <div className="editor-section-card">
            <div className="broker-page-header" style={{ marginBottom: "1rem" }}>
              <div className="broker-page-title-wrap">
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Flame size={18} className="text-gold" />
                  <h2 className="editor-section-title" style={{ border: "none", padding: 0 }}>
                    Property Pulse
                  </h2>
                </div>
                <span className="stat-meta">Imóveis com maior movimentação e consultas recentes</span>
              </div>
              <Link to="/admin/properties" className="btn-link-gold">
                <span>GERENCIAR TODOS</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="broker-table-wrapper" style={{ border: "none" }}>
              <table className="broker-table">
                <thead>
                  <tr>
                    <th>IMÓVEL</th>
                    <th>LOCALIZAÇÃO</th>
                    <th>VALOR</th>
                    <th>STATUS</th>
                    <th>INTERESSADOS</th>
                  </tr>
                </thead>
                <tbody>
                  {propertyPulse.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <div className="table-prop-media">
                          <img src={p.coverImage} alt={p.title} className="table-thumb" />
                          <div className="table-prop-info">
                            <span className="table-prop-title">{p.title}</span>
                            <span className="table-prop-sub">{p.propertyType} • {p.referenceCode}</span>
                          </div>
                        </div>
                      </td>
                      <td>{p.city}, {p.state}</td>
                      <td style={{ color: "var(--color-champagne)", fontWeight: 500 }}>
                        {formatCurrency(p.price)}
                      </td>
                      <td>
                        <span className={`status-tag ${p.status.toLowerCase()}`}>
                          {p.status}
                        </span>
                      </td>
                      <td>
                        <span style={{ color: "var(--color-warm-white)", fontWeight: 600 }}>
                          {p.interestedCount} interessados
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Col: Quick Actions & Pipeline Summary */}
        <div className="editor-sidebar-col">
          {/* Quick Actions Card */}
          <div className="editor-section-card">
            <h3 className="editor-section-title">Ações Rápidas</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <Link to="/admin/properties/new" className="btn-solid-gold" style={{ width: "100%" }}>
                <Plus size={15} />
                <span>+ CADASTRAR IMÓVEL</span>
              </Link>
              <Link to="/admin/pipeline" className="btn-primary" style={{ width: "100%" }}>
                <TrendingUp size={15} />
                <span>VER PIPELINE COMERCIAL</span>
              </Link>
              <Link to="/admin/visits" className="btn-secondary" style={{ width: "100%" }}>
                <Calendar size={15} />
                <span>VER VISITAS AGENDADAS</span>
              </Link>
              <Link to="/" className="btn-secondary" style={{ width: "100%" }}>
                <ArrowRight size={15} />
                <span>VER SITE PÚBLICO</span>
              </Link>
            </div>
          </div>

          {/* Reset Demo Safety Card */}
          <div className="editor-section-card" style={{ border: "1px dashed rgba(255,255,255,0.15)" }}>
            <h3 className="editor-section-title" style={{ fontSize: "1.1rem" }}>
              Configurações da Demo
            </h3>
            <p className="stat-meta">
              Restaura a lista de propriedades inicial se desejar reiniciar todas as modificações demonstrativas.
            </p>
            <button
              type="button"
              className="btn-secondary"
              style={{ color: "#ef5350", borderColor: "rgba(239,83,80,0.3)" }}
              onClick={() => setConfirmResetOpen(true)}
            >
              <RotateCcw size={14} />
              <span>RESTAURAR DADOS SEED</span>
            </button>
          </div>
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      {confirmResetOpen && (
        <div className="aurea-modal-overlay">
          <div className="modal-confirm-card">
            <div className="confirm-icon-wrap">
              <ShieldAlert size={28} />
            </div>
            <h3 className="confirm-title">Restaurar Dados?</h3>
            <p className="confirm-desc">
              Esta ação redefinirá os imóveis e registros para a semente inicial original da demonstração.
            </p>
            <div className="confirm-actions-row">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setConfirmResetOpen(false)}
              >
                CANCELAR
              </button>
              <button
                type="button"
                className="btn-danger"
                onClick={handleResetDemoData}
              >
                RESTAURAR
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
