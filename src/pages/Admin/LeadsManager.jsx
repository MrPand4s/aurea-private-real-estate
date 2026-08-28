import React, { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Search,
  Calendar,
  Phone,
  Mail,
  X,
  CheckCircle2,
  FileText,
  DollarSign,
  Building2,
  Clock,
  ArrowRight
} from "lucide-react";
import { LeadRepository } from "../../services/leadRepository.js";
import { formatCurrency, formatDate } from "../../utils/formatters.js";
import { useToast } from "../../context/ToastContext.jsx";
import "./BrokerOS.css";

const LEAD_STATUSES = [
  "NOVO",
  "CONTATADO",
  "QUALIFICADO",
  "VISITA",
  "PROPOSTA",
  "NEGOCIACAO",
  "FECHADO",
  "PERDIDO"
];

export default function LeadsManager() {
  const [leads, setLeads] = useState([]);
  const [activeStatusFilter, setActiveStatusFilter] = useState("TODOS");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [selectedLead, setSelectedLead] = useState(null);
  const [editingNotes, setEditingNotes] = useState("");
  const { addToast } = useToast();

  useEffect(() => {
    document.title = "Gestão de Leads — AUREA Broker OS";
    loadLeads();
  }, []);

  const loadLeads = () => {
    setLeads(LeadRepository.getLeads());
  };

  const filteredLeads = useMemo(() => {
    let list = [...leads];
    if (activeStatusFilter !== "TODOS") {
      list = list.filter((l) => l.status === activeStatusFilter);
    }
    if (searchKeyword.trim()) {
      const q = searchKeyword.toLowerCase().trim();
      list = list.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.email.toLowerCase().includes(q) ||
          l.phone.toLowerCase().includes(q) ||
          (l.propertyTitle && l.propertyTitle.toLowerCase().includes(q))
      );
    }
    return list;
  }, [leads, activeStatusFilter, searchKeyword]);

  const openLeadDrawer = (lead) => {
    setSelectedLead(lead);
    setEditingNotes(lead.notes || "");
  };

  const handleUpdateStatus = (newStatus) => {
    if (!selectedLead) return;
    const updated = LeadRepository.updateLeadStatus(selectedLead.id, newStatus);
    setSelectedLead(updated);
    loadLeads();
    addToast(`Status do lead alterado para ${newStatus}.`);
  };

  const handleSaveNotes = () => {
    if (!selectedLead) return;
    const updated = LeadRepository.updateLeadNotes(selectedLead.id, editingNotes);
    setSelectedLead(updated);
    loadLeads();
    addToast("Notas do atendimento salvas.");
  };

  return (
    <div className="broker-leads-manager">
      {/* Header */}
      <div className="broker-page-header">
        <div className="broker-page-title-wrap">
          <span className="broker-page-eyebrow">RELACIONAMENTO & ATENDIMENTO</span>
          <h1 className="broker-page-title">Gestão de Leads</h1>
          <p className="broker-page-subtitle">
            Acompanhe solicitações de consultoria e intenções de compra capturadas pelos formulários do site.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="broker-filters-bar">
        <div className="filter-pills-wrap">
          {["TODOS", ...LEAD_STATUSES].map((st) => (
            <button
              key={st}
              type="button"
              className={`filter-pill ${activeStatusFilter === st ? "active" : ""}`}
              onClick={() => setActiveStatusFilter(st)}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="broker-global-search" style={{ width: "260px" }}>
          <Search size={14} className="search-icon" />
          <input
            type="text"
            placeholder="Buscar por cliente, email ou imóvel..."
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
        </div>
      </div>

      {/* Leads Table */}
      {filteredLeads.length === 0 ? (
        <div className="editor-section-card" style={{ textAlign: "center", padding: "4rem" }}>
          <p style={{ color: "var(--color-stone-light)" }}>Nenhum lead encontrado para este filtro.</p>
        </div>
      ) : (
        <div className="broker-table-wrapper">
          <table className="broker-table">
            <thead>
              <tr>
                <th>CLIENTE</th>
                <th>CONTATO</th>
                <th>IMÓVEL DE INTERESSE</th>
                <th>VALOR DO IMÓVEL</th>
                <th>ORIGEM / AÇÃO</th>
                <th>DATA</th>
                <th>STATUS</th>
                <th>AÇÕES</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => (
                <tr key={lead.id} onClick={() => openLeadDrawer(lead)} style={{ cursor: "pointer" }}>
                  <td>
                    <strong style={{ color: "var(--color-warm-white)", fontSize: "0.9rem" }}>
                      {lead.name}
                    </strong>
                  </td>
                  <td>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
                      <span>{lead.phone}</span>
                      <span style={{ fontSize: "0.72rem", color: "var(--color-stone)" }}>{lead.email}</span>
                    </div>
                  </td>
                  <td>
                    <span style={{ color: "var(--color-warm-white)" }}>
                      {lead.propertyTitle || "Consultoria Geral"}
                    </span>
                  </td>
                  <td style={{ color: "var(--color-champagne)", fontWeight: 500 }}>
                    {lead.propertyPrice ? formatCurrency(lead.propertyPrice) : "—"}
                  </td>
                  <td>
                    <span style={{ fontSize: "0.75rem", color: "var(--color-stone-light)" }}>
                      {lead.source || "Website"}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontSize: "0.75rem", color: "var(--color-stone)" }}>
                      {formatDate(lead.createdAt)}
                    </span>
                  </td>
                  <td>
                    <span className={`status-tag ${lead.status.toLowerCase()}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn-link-gold"
                      style={{ fontSize: "0.68rem" }}
                      onClick={(e) => {
                        e.stopPropagation();
                        openLeadDrawer(lead);
                      }}
                    >
                      DETALHES →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Lead Detail Drawer Overlay */}
      {selectedLead && (
        <div className="aurea-modal-overlay" onClick={() => setSelectedLead(null)}>
          <div
            className="editor-section-card"
            style={{
              maxWidth: "520px",
              width: "100%",
              marginRight: "0",
              marginLeft: "auto",
              height: "100vh",
              overflowY: "auto",
              borderRadius: "0",
              borderLeft: "1px solid var(--color-champagne)",
              padding: "2.5rem 2rem"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <span className="broker-page-eyebrow">DETALHES DO LEAD</span>
              <button
                type="button"
                className="action-icon-btn"
                onClick={() => setSelectedLead(null)}
              >
                <X size={16} />
              </button>
            </div>

            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.8rem", color: "var(--color-warm-white)", marginBottom: "0.25rem" }}>
              {selectedLead.name}
            </h2>
            <span className="stat-meta">Registrado em {formatDate(selectedLead.createdAt)}</span>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginTop: "2rem" }}>
              {/* Status Selector */}
              <div className="admin-field-group">
                <label className="admin-field-label">ESTÁGIO / STATUS DO LEAD</label>
                <select
                  value={selectedLead.status}
                  onChange={(e) => handleUpdateStatus(e.target.value)}
                  className="admin-select-input"
                >
                  {LEAD_STATUSES.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              {/* Contact Info */}
              <div className="editor-section-card" style={{ padding: "1.25rem", background: "var(--color-graphite)" }}>
                <h4 style={{ fontSize: "0.75rem", letterSpacing: "0.15em", color: "var(--color-champagne)", marginBottom: "0.75rem" }}>
                  DADOS DE CONTATO
                </h4>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.85rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Phone size={14} className="text-gold" />
                    <span>{selectedLead.phone}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Mail size={14} className="text-gold" />
                    <span>{selectedLead.email}</span>
                  </div>
                  {selectedLead.preferredTime && (
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <Clock size={14} className="text-gold" />
                      <span>Horário preferencial: {selectedLead.preferredTime}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Property of interest */}
              <div className="editor-section-card" style={{ padding: "1.25rem", background: "var(--color-graphite)" }}>
                <h4 style={{ fontSize: "0.75rem", letterSpacing: "0.15em", color: "var(--color-champagne)", marginBottom: "0.75rem" }}>
                  IMÓVEL DE INTERESSE
                </h4>
                <p style={{ fontWeight: 600, color: "var(--color-warm-white)", marginBottom: "0.35rem" }}>
                  {selectedLead.propertyTitle}
                </p>
                {selectedLead.propertyPrice && (
                  <p style={{ color: "var(--color-champagne)", fontSize: "1.1rem" }}>
                    {formatCurrency(selectedLead.propertyPrice)}
                  </p>
                )}
                <span className="stat-meta">Origem do contato: {selectedLead.source}</span>
              </div>

              {/* Message */}
              {selectedLead.message && (
                <div className="admin-field-group">
                  <label className="admin-field-label">MENSAGEM DO CLIENTE</label>
                  <p style={{ background: "var(--color-graphite)", padding: "1rem", fontSize: "0.85rem", fontStyle: "italic", borderLeft: "2px solid var(--color-champagne)" }}>
                    “{selectedLead.message}”
                  </p>
                </div>
              )}

              {/* Notes */}
              <div className="admin-field-group">
                <label className="admin-field-label">NOTAS DO ATENDIMENTO (ADVISOR)</label>
                <textarea
                  rows={4}
                  placeholder="Insira anotações sobre o perfil, exigências de privacidade, propostas discutidas..."
                  value={editingNotes}
                  onChange={(e) => setEditingNotes(e.target.value)}
                  className="admin-textarea"
                />
                <button
                  type="button"
                  className="btn-solid-gold"
                  style={{ alignSelf: "flex-end", marginTop: "0.5rem" }}
                  onClick={handleSaveNotes}
                >
                  SALVAR NOTAS
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
