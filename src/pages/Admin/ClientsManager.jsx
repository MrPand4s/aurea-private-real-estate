import React, { useState, useEffect, useMemo } from "react";
import {
  UserCheck,
  Search,
  Phone,
  Mail,
  Calendar,
  Building2,
  FileText,
  Star
} from "lucide-react";
import { LeadRepository } from "../../services/leadRepository.js";
import { PropertyRepository } from "../../services/propertyRepository.js";
import { formatCurrency, formatDate } from "../../utils/formatters.js";
import "./BrokerOS.css";

export default function ClientsManager() {
  const [leads, setLeads] = useState([]);
  const [visits, setVisits] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedClient, setSelectedClient] = useState(null);

  useEffect(() => {
    document.title = "Base de Clientes — AUREA Broker OS";
    setLeads(LeadRepository.getLeads());
    setVisits(LeadRepository.getVisits());
  }, []);

  // Consolidate clients by email/phone from leads & visits
  const clientsList = useMemo(() => {
    const map = new Map();

    leads.forEach((l) => {
      const key = (l.email || l.phone || l.name).toLowerCase();
      if (!map.has(key)) {
        map.set(key, {
          id: l.id,
          name: l.name,
          email: l.email,
          phone: l.phone,
          status: l.status,
          properties: [l.propertyTitle].filter(Boolean),
          notes: l.notes || "",
          lastInteraction: l.createdAt,
          visits: []
        });
      } else {
        const c = map.get(key);
        if (l.propertyTitle && !c.properties.includes(l.propertyTitle)) {
          c.properties.push(l.propertyTitle);
        }
        if (l.notes) c.notes += ` | ${l.notes}`;
      }
    });

    visits.forEach((v) => {
      const key = (v.email || v.phone || v.name).toLowerCase();
      if (map.has(key)) {
        map.get(key).visits.push(v);
      } else {
        map.set(key, {
          id: v.id,
          name: v.name,
          email: v.email,
          phone: v.phone,
          status: "VISITA",
          properties: [v.propertyTitle].filter(Boolean),
          notes: v.notes || "",
          lastInteraction: v.createdAt,
          visits: [v]
        });
      }
    });

    let list = Array.from(map.values());
    if (search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.phone.toLowerCase().includes(q)
      );
    }
    return list;
  }, [leads, visits, search]);

  return (
    <div className="broker-clients-manager">
      {/* Header */}
      <div className="broker-page-header">
        <div className="broker-page-title-wrap">
          <span className="broker-page-eyebrow">PATRIMÔNIO & RELACIONAMENTO</span>
          <h1 className="broker-page-title">Gestão de Clientes</h1>
          <p className="broker-page-subtitle">
            Base consolidada de compradores qualificados, investidores e famílias sob atendimento privativo.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="broker-filters-bar">
        <div className="broker-global-search" style={{ width: "320px" }}>
          <Search size={14} className="search-icon" />
          <input
            type="text"
            placeholder="Buscar por nome, email ou telefone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="stat-meta">{clientsList.length} clientes catalogados</span>
      </div>

      {/* Clients Grid & Detail View */}
      <div className="editor-layout-grid">
        {/* Table of clients */}
        <div className="editor-form-col">
          <div className="broker-table-wrapper">
            <table className="broker-table">
              <thead>
                <tr>
                  <th>CLIENTE</th>
                  <th>CONTATO</th>
                  <th>IMÓVEIS DE INTERESSE</th>
                  <th>ÚLTIMO CONTATO</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {clientsList.map((client) => (
                  <tr
                    key={client.id}
                    onClick={() => setSelectedClient(client)}
                    style={{
                      cursor: "pointer",
                      background: selectedClient?.id === client.id ? "rgba(198,163,106,0.08)" : undefined
                    }}
                  >
                    <td>
                      <strong style={{ color: "var(--color-warm-white)" }}>{client.name}</strong>
                    </td>
                    <td>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
                        <span>{client.phone}</span>
                        <span style={{ fontSize: "0.72rem", color: "var(--color-stone)" }}>{client.email}</span>
                      </div>
                    </td>
                    <td>
                      <span style={{ color: "var(--color-stone-light)" }}>
                        {client.properties.join(", ") || "Consultoria Geral"}
                      </span>
                    </td>
                    <td>
                      <span style={{ fontSize: "0.75rem", color: "var(--color-stone)" }}>
                        {formatDate(client.lastInteraction)}
                      </span>
                    </td>
                    <td>
                      <span className={`status-tag ${client.status.toLowerCase()}`}>
                        {client.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Sidebar: Selected Client Card */}
        <div className="editor-sidebar-col">
          <div className="editor-section-card" style={{ position: "sticky", top: "90px" }}>
            <h3 className="editor-section-title">Perfil do Cliente</h3>

            {selectedClient ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <div>
                  <h4 style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", color: "var(--color-warm-white)" }}>
                    {selectedClient.name}
                  </h4>
                  <span className={`status-tag ${selectedClient.status.toLowerCase()}`} style={{ marginTop: "0.4rem" }}>
                    {selectedClient.status}
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.85rem", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "0.75rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Phone size={14} className="text-gold" />
                    <span>{selectedClient.phone}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Mail size={14} className="text-gold" />
                    <span>{selectedClient.email}</span>
                  </div>
                </div>

                <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "0.75rem" }}>
                  <span className="stat-label">IMÓVEIS DE INTERESSE</span>
                  <ul style={{ listStyle: "none", padding: 0, marginTop: "0.4rem", display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                    {selectedClient.properties.map((p, idx) => (
                      <li key={idx} style={{ color: "var(--color-warm-white)", fontSize: "0.82rem" }}>
                        • {p}
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedClient.visits.length > 0 && (
                  <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "0.75rem" }}>
                    <span className="stat-label">VISITAS AGENDADAS</span>
                    {selectedClient.visits.map((v) => (
                      <div key={v.id} style={{ fontSize: "0.78rem", color: "var(--color-stone-light)", marginTop: "0.4rem" }}>
                        {v.date} às {v.time} — {v.propertyTitle} ({v.status})
                      </div>
                    ))}
                  </div>
                )}

                {selectedClient.notes && (
                  <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "0.75rem" }}>
                    <span className="stat-label">NOTAS DO HISTÓRICO</span>
                    <p style={{ fontSize: "0.78rem", color: "var(--color-stone-light)", fontStyle: "italic", marginTop: "0.4rem", background: "var(--color-graphite)", padding: "0.75rem" }}>
                      {selectedClient.notes}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <p style={{ color: "var(--color-stone)", fontSize: "0.85rem" }}>
                Selecione um cliente na lista ao lado para ver o histórico completo de interações, visitas e imóveis de interesse.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
