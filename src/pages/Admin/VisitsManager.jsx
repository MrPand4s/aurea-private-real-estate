import React, { useState, useEffect, useMemo } from "react";
import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  XCircle,
  AlertCircle,
  Video
} from "lucide-react";
import { LeadRepository } from "../../services/leadRepository.js";
import { formatCurrency, formatDate } from "../../utils/formatters.js";
import { useToast } from "../../context/ToastContext.jsx";
import "./BrokerOS.css";

export default function VisitsManager() {
  const [visits, setVisits] = useState([]);
  const [activeTab, setActiveTab] = useState("TODAS"); // "TODAS" | "HOJE" | "PROXIMAS" | "CONCLUIDAS"
  const { addToast } = useToast();

  useEffect(() => {
    document.title = "Agendamentos de Visitas — AUREA Broker OS";
    loadVisits();
  }, []);

  const loadVisits = () => {
    setVisits(LeadRepository.getVisits());
  };

  const filteredVisits = useMemo(() => {
    const todayStr = new Date().toISOString().slice(0, 10);

    switch (activeTab) {
      case "HOJE":
        return visits.filter((v) => v.date === todayStr);
      case "PROXIMAS":
        return visits.filter((v) => (v.date >= todayStr || !v.date) && v.status !== "REALIZADA" && v.status !== "CANCELADA");
      case "CONCLUIDAS":
        return visits.filter((v) => v.status === "REALIZADA" || v.status === "CANCELADA");
      case "TODAS":
      default:
        return visits;
    }
  }, [visits, activeTab]);

  const handleUpdateStatus = (visitId, newStatus) => {
    LeadRepository.updateVisitStatus(visitId, newStatus);
    loadVisits();
    addToast(`Status da visita atualizado para ${newStatus}.`);
  };

  return (
    <div className="broker-visits-manager">
      {/* Header */}
      <div className="broker-page-header">
        <div className="broker-page-title-wrap">
          <span className="broker-page-eyebrow">AGENDA PRIVADA</span>
          <h1 className="broker-page-title">Gestão de Visitas</h1>
          <p className="broker-page-subtitle">
            Coordenação de visitas presenciais e videoconferências de apresentação com Private Advisors.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="broker-filters-bar">
        <div className="filter-pills-wrap">
          {[
            { id: "TODAS", label: "TODAS AS VISITAS" },
            { id: "PROXIMAS", label: "PRÓXIMAS" },
            { id: "HOJE", label: "HOJE" },
            { id: "CONCLUIDAS", label: "CONCLUÍDAS" }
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
      </div>

      {/* Visits List */}
      {filteredVisits.length === 0 ? (
        <div className="editor-section-card" style={{ textAlign: "center", padding: "4rem" }}>
          <p style={{ color: "var(--color-stone-light)" }}>Nenhuma visita agendada nesta categoria.</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {filteredVisits.map((visit) => (
            <div
              key={visit.id}
              className="editor-section-card"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                alignItems: "center",
                gap: "1.5rem",
                padding: "1.5rem 2rem"
              }}
            >
              {/* Date & Time */}
              <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    background: "rgba(198, 163, 106, 0.1)",
                    border: "1px solid var(--color-champagne)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--color-champagne)"
                  }}
                >
                  <span style={{ fontSize: "0.65rem", fontWeight: 700 }}>DATA</span>
                  <span style={{ fontSize: "1.1rem", fontWeight: 600 }}>
                    {visit.date ? visit.date.slice(-2) : "--"}
                  </span>
                </div>

                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "var(--color-warm-white)", fontWeight: 600 }}>
                    <Clock size={14} className="text-gold" />
                    <span>{visit.time || "10:00"}</span>
                  </div>
                  <span className="stat-meta">
                    Modalidade: {visit.modality === "VIDEO" ? "Videoconferência" : "Presencial no Imóvel"}
                  </span>
                </div>
              </div>

              {/* Client */}
              <div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", color: "var(--color-warm-white)" }}>
                  {visit.name}
                </h3>
                <span className="stat-meta">{visit.phone} • {visit.email}</span>
              </div>

              {/* Property */}
              <div>
                <span className="stat-label">IMÓVEL</span>
                <p style={{ color: "var(--color-warm-white)", fontWeight: 500, margin: "0.2rem 0" }}>
                  {visit.propertyTitle}
                </p>
                {visit.propertyPrice && (
                  <span style={{ color: "var(--color-champagne)", fontSize: "0.9rem" }}>
                    {formatCurrency(visit.propertyPrice)}
                  </span>
                )}
              </div>

              {/* Status & Actions */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", alignItems: "flex-start" }}>
                <span className={`status-tag ${visit.status.toLowerCase()}`}>
                  {visit.status}
                </span>

                <div style={{ display: "flex", gap: "0.4rem", marginTop: "0.35rem" }}>
                  {visit.status !== "CONFIRMADA" && (
                    <button
                      type="button"
                      className="btn-secondary"
                      style={{ padding: "0.35rem 0.65rem", fontSize: "0.65rem" }}
                      onClick={() => handleUpdateStatus(visit.id, "CONFIRMADA")}
                    >
                      CONFIRMAR
                    </button>
                  )}
                  {visit.status !== "REALIZADA" && (
                    <button
                      type="button"
                      className="btn-secondary"
                      style={{ padding: "0.35rem 0.65rem", fontSize: "0.65rem", color: "#81c784" }}
                      onClick={() => handleUpdateStatus(visit.id, "REALIZADA")}
                    >
                      CONCLUIR
                    </button>
                  )}
                  {visit.status !== "CANCELADA" && (
                    <button
                      type="button"
                      className="btn-secondary"
                      style={{ padding: "0.35rem 0.65rem", fontSize: "0.65rem", color: "#ef5350" }}
                      onClick={() => handleUpdateStatus(visit.id, "CANCELADA")}
                    >
                      CANCELAR
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
