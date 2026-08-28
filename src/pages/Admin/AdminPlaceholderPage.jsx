import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Building2,
  Users,
  Calendar,
  DollarSign,
  ArrowLeft,
  Eye,
  CheckCircle2,
  Clock,
  ExternalLink
} from "lucide-react";
import { PropertyRepository } from "../../services/propertyRepository.js";
import { LeadRepository } from "../../services/leadRepository.js";
import { formatCurrency, formatDate } from "../../utils/formatters.js";
import "./AdminPlaceholder.css";

export default function AdminPlaceholderPage() {
  const [properties, setProperties] = useState([]);
  const [leads, setLeads] = useState([]);
  const [visits, setVisits] = useState([]);

  useEffect(() => {
    document.title = "AUREA Broker OS — Property Intelligence";
    window.scrollTo(0, 0);

    const allProps = PropertyRepository.getAll(true);
    setProperties(allProps);
    setLeads(LeadRepository.getLeads());
    setVisits(LeadRepository.getVisits());
  }, []);

  const totalPortfolioValue = properties.reduce((acc, p) => acc + (p.price || 0), 0);
  const availableCount = properties.filter((p) => p.status === "AVAILABLE").length;
  const reservedCount = properties.filter((p) => p.status === "RESERVED").length;
  const soldCount = properties.filter((p) => p.status === "SOLD").length;

  return (
    <div className="admin-page-root">
      {/* Top Cockpit Header */}
      <header className="admin-cockpit-header">
        <div className="admin-brand">
          <ShieldCheck size={20} className="text-gold" />
          <div>
            <span className="brand-name">AUREA BROKER OS</span>
            <span className="brand-badge">FASE 1 — COCKPIT PREVIEW</span>
          </div>
        </div>

        <Link to="/" className="btn-primary back-to-public-btn">
          <ArrowLeft size={15} />
          <span>VOLTAR À AUREA</span>
        </Link>
      </header>

      <main className="admin-cockpit-main">
        <div className="admin-intro-banner">
          <span className="admin-eyebrow">PROPERTY INTELLIGENCE & SALES OPERATIONS</span>
          <h1 className="admin-headline">Gestão de Ativos, Leads & Negociações</h1>
          <p className="admin-description">
            O futuro painel administrativo centralizado da AUREA. A arquitetura de dados e os repositórios
            locais já estão prontos para conectar o gerenciamento de imóveis, alteração de status e controle de visitas
            diretamente à experiência pública.
          </p>
        </div>

        {/* Operational KPI Cards */}
        <div className="admin-kpis-grid">
          <div className="admin-kpi-card">
            <div className="kpi-icon-wrap">
              <Building2 size={20} className="text-gold" />
            </div>
            <div className="kpi-info">
              <span className="kpi-label">TOTAL DE ATIVOS NO PORTFÓLIO</span>
              <span className="kpi-value">{properties.length} IMÓVEIS</span>
              <span className="kpi-meta">
                {availableCount} Disponíveis • {reservedCount} Reservados • {soldCount} Vendidos
              </span>
            </div>
          </div>

          <div className="admin-kpi-card">
            <div className="kpi-icon-wrap">
              <DollarSign size={20} className="text-gold" />
            </div>
            <div className="kpi-info">
              <span className="kpi-label">VALOR TOTAL SOB CURADORIA</span>
              <span className="kpi-value">{formatCurrency(totalPortfolioValue)}</span>
              <span className="kpi-meta">Ticket médio {formatCurrency(totalPortfolioValue / (properties.length || 1))}</span>
            </div>
          </div>

          <div className="admin-kpi-card">
            <div className="kpi-icon-wrap">
              <Users size={20} className="text-gold" />
            </div>
            <div className="kpi-info">
              <span className="kpi-label">LEADS REGISTRADOS (STORAGE)</span>
              <span className="kpi-value">{leads.length} LEADS</span>
              <span className="kpi-meta">Capturados via formulários do site</span>
            </div>
          </div>

          <div className="admin-kpi-card">
            <div className="kpi-icon-wrap">
              <Calendar size={20} className="text-gold" />
            </div>
            <div className="kpi-info">
              <span className="kpi-label">VISITAS PRIVADAS AGENDADAS</span>
              <span className="kpi-value">{visits.length} VISITAS</span>
              <span className="kpi-meta">Aguardando confirmação do Private Advisor</span>
            </div>
          </div>
        </div>

        {/* Live Data Bridge Tables */}
        <div className="admin-sections-grid">
          {/* Section 1: Properties Catalog Preview */}
          <div className="admin-table-card">
            <div className="table-card-header">
              <span className="table-title">CATÁLOGO DE ATIVOS (DATA BRIDGE PRONTO)</span>
              <Link to="/properties" className="table-link">
                <span>Ver vitrine pública</span>
                <ExternalLink size={13} />
              </Link>
            </div>

            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>REF</th>
                    <th>IMÓVEL</th>
                    <th>LOCALIZAÇÃO</th>
                    <th>VALOR</th>
                    <th>STATUS</th>
                    <th>DESTAQUE</th>
                  </tr>
                </thead>
                <tbody>
                  {properties.slice(0, 6).map((p) => (
                    <tr key={p.id}>
                      <td className="font-mono">{p.referenceCode}</td>
                      <td className="prop-title-cell">
                        <strong>{p.title}</strong>
                        <span className="prop-type-sub">{p.propertyType}</span>
                      </td>
                      <td>{p.city}, {p.state}</td>
                      <td className="price-cell">{formatCurrency(p.price)}</td>
                      <td>
                        <span className={`badge-status status-${p.status.toLowerCase()}`}>
                          {p.status}
                        </span>
                      </td>
                      <td>
                        {p.featured ? (
                          <span className="featured-dot active" title="Destaque na Home">★ Ativo</span>
                        ) : (
                          <span className="featured-dot" title="Normal">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 2: Incoming Leads & Visits Preview */}
          <div className="admin-table-card">
            <div className="table-card-header">
              <span className="table-title">LEADS & AGENDAMENTOS CAPTURADOS</span>
              <span className="table-meta-tag">LOCALSTORAGE BRIDGE</span>
            </div>

            <div className="admin-table-wrap">
              {leads.length === 0 && visits.length === 0 ? (
                <div className="admin-empty-table">
                  <Clock size={28} className="text-stone" />
                  <p>Nenhum lead ou agendamento capturado ainda.</p>
                  <span className="text-stone-sm">
                    Envie uma solicitação pelo botão “Tenho Interesse” ou “Agendar Visita” no site para vê-los aqui em tempo real.
                  </span>
                </div>
              ) : (
                <div className="leads-stream-list">
                  {leads.map((l) => (
                    <div key={l.id} className="lead-stream-item">
                      <div className="lead-stream-top">
                        <span className="lead-person-name">{l.name}</span>
                        <span className="lead-badge-lead">LEAD</span>
                      </div>
                      <div className="lead-stream-meta">
                        <span>{l.phone} • {l.email}</span>
                        <span className="lead-target">Ref: {l.propertyTitle}</span>
                      </div>
                      {l.message && <p className="lead-stream-msg">“{l.message}”</p>}
                    </div>
                  ))}

                  {visits.map((v) => (
                    <div key={v.id} className="lead-stream-item visit-item">
                      <div className="lead-stream-top">
                        <span className="lead-person-name">{v.name}</span>
                        <span className="lead-badge-visit">VISITA {v.modality}</span>
                      </div>
                      <div className="lead-stream-meta">
                        <span>{v.phone} • {v.email}</span>
                        <span className="lead-target">Propriedade: {v.propertyTitle}</span>
                      </div>
                      <div className="visit-scheduled-time">
                        <Calendar size={13} className="text-gold" />
                        <span>Data: {v.date} às {v.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
