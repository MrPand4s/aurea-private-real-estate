import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  User,
  ArrowRight,
  ArrowLeft,
  DollarSign,
  Phone,
  Building2
} from "lucide-react";
import { LeadRepository } from "../../services/leadRepository.js";
import { formatCurrency } from "../../utils/formatters.js";
import { useToast } from "../../context/ToastContext.jsx";
import "./BrokerOS.css";

const PIPELINE_COLUMNS = [
  { id: "NOVO", label: "NOVO LEAD" },
  { id: "QUALIFICADO", label: "QUALIFICADO" },
  { id: "VISITA", label: "VISITA AGENDADA" },
  { id: "PROPOSTA", label: "PROPOSTA ENVIADA" },
  { id: "NEGOCIACAO", label: "NEGOCIAÇÃO" },
  { id: "FECHADO", label: "FECHADO / CONTRATO" }
];

export default function PipelineManager() {
  const [leads, setLeads] = useState([]);
  const { addToast } = useToast();

  useEffect(() => {
    document.title = "Pipeline Comercial — AUREA Broker OS";
    loadLeads();
  }, []);

  const loadLeads = () => {
    setLeads(LeadRepository.getLeads());
  };

  const handleMoveStage = (leadId, targetStage) => {
    LeadRepository.updateLeadStatus(leadId, targetStage);
    loadLeads();
    addToast(`Oportunidade movida para ${targetStage}.`);
  };

  return (
    <div className="broker-pipeline-manager">
      {/* Header */}
      <div className="broker-page-header">
        <div className="broker-page-title-wrap">
          <span className="broker-page-eyebrow">FUNIL DE NEGÓCIOS</span>
          <h1 className="broker-page-title">Pipeline Comercial</h1>
          <p className="broker-page-subtitle">
            Acompanhamento progressivo de negociações de alto ticket desde a captação até a assinatura.
          </p>
        </div>
      </div>

      {/* Kanban Board Columns */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, minmax(250px, 1fr))",
          gap: "1.25rem",
          overflowX: "auto",
          paddingBottom: "2rem"
        }}
      >
        {PIPELINE_COLUMNS.map((col, colIdx) => {
          const colLeads = leads.filter((l) => l.status === col.id);
          const colValue = colLeads.reduce((acc, l) => acc + (l.propertyPrice || 0), 0);

          return (
            <div
              key={col.id}
              style={{
                background: "var(--color-warm-black)",
                border: "1px solid rgba(255,255,255,0.06)",
                display: "flex",
                flexDirection: "column",
                minHeight: "550px"
              }}
            >
              {/* Column Header */}
              <div
                style={{
                  padding: "1rem",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  background: "var(--color-graphite)"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "0.68rem", letterSpacing: "0.15em", color: "var(--color-champagne)", fontWeight: 700 }}>
                    {col.label}
                  </span>
                  <span style={{ fontSize: "0.65rem", background: "rgba(255,255,255,0.1)", padding: "0.15rem 0.45rem", borderRadius: "10px" }}>
                    {colLeads.length}
                  </span>
                </div>
                {colValue > 0 && (
                  <div style={{ fontSize: "0.72rem", color: "var(--color-stone-light)", marginTop: "0.25rem" }}>
                    {formatCurrency(colValue)}
                  </div>
                )}
              </div>

              {/* Column Cards */}
              <div style={{ padding: "0.75rem", display: "flex", flexDirection: "column", gap: "0.75rem", flexGrow: 1 }}>
                {colLeads.map((lead) => (
                  <div
                    key={lead.id}
                    style={{
                      background: "var(--color-obsidian)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      padding: "1rem",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.5rem"
                    }}
                  >
                    <div style={{ fontWeight: 600, color: "var(--color-warm-white)", fontSize: "0.88rem" }}>
                      {lead.name}
                    </div>

                    <div style={{ fontSize: "0.75rem", color: "var(--color-stone)" }}>
                      {lead.propertyTitle}
                    </div>

                    {lead.propertyPrice && (
                      <div style={{ color: "var(--color-champagne)", fontWeight: 600, fontSize: "0.85rem" }}>
                        {formatCurrency(lead.propertyPrice)}
                      </div>
                    )}

                    {lead.notes && (
                      <p style={{ fontSize: "0.72rem", color: "var(--color-stone-light)", fontStyle: "italic", borderLeft: "1px solid var(--color-champagne)", paddingLeft: "0.4rem" }}>
                        {lead.notes}
                      </p>
                    )}

                    {/* Move Stage Controls */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: "0.5rem",
                        borderTop: "1px solid rgba(255,255,255,0.06)",
                        paddingTop: "0.5rem"
                      }}
                    >
                      {colIdx > 0 ? (
                        <button
                          type="button"
                          className="action-icon-btn"
                          style={{ width: "24px", height: "24px" }}
                          onClick={() => handleMoveStage(lead.id, PIPELINE_COLUMNS[colIdx - 1].id)}
                          title={`Recuar para ${PIPELINE_COLUMNS[colIdx - 1].label}`}
                        >
                          <ArrowLeft size={12} />
                        </button>
                      ) : <span />}

                      {colIdx < PIPELINE_COLUMNS.length - 1 && (
                        <button
                          type="button"
                          className="btn-link-gold"
                          style={{ fontSize: "0.62rem" }}
                          onClick={() => handleMoveStage(lead.id, PIPELINE_COLUMNS[colIdx + 1].id)}
                          title={`Avançar para ${PIPELINE_COLUMNS[colIdx + 1].label}`}
                        >
                          <span>Avançar</span>
                          <ArrowRight size={11} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
