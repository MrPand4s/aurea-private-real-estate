const LEADS_KEY = "aurea_demo_leads";
const VISITS_KEY = "aurea_demo_visits";

const SEED_LEADS = [
  {
    id: "lead-seed-1",
    name: "Dr. Marcelo Guimarães",
    email: "marcelo.guimaraes@clinicamed.com.br",
    phone: "+55 (31) 99881-2233",
    preferredTime: "Tarde (14h - 18h)",
    message: "Interesse na Casa Horizonte. Gostaria de agendar visita privativa na sexta-feira.",
    propertyId: "prop-01",
    propertyTitle: "CASA HORIZONTE",
    propertyPrice: 14800000,
    source: "Property Detail Page",
    action: "AGENDAR_VISITA",
    status: "QUALIFICADO", // "NOVO", "CONTATADO", "QUALIFICADO", "VISITA", "PROPOSTA", "NEGOCIACAO", "FECHADO", "PERDIDO"
    notes: "Perfil qualificado. Busca refúgio de serra para a família com heliponto próximo.",
    createdAt: "2026-02-24T10:30:00Z"
  },
  {
    id: "lead-seed-2",
    name: "Beatriz Lins Cavalcanti",
    email: "beatriz.lins@investcapital.com",
    phone: "+55 (11) 98765-4321",
    preferredTime: "Manhã (09h - 12h)",
    message: "Gostaria de receber a lâmina financeira detalhada da Vila Atlântica em Trancoso.",
    propertyId: "prop-02",
    propertyTitle: "VILA ATLÂNTICA",
    propertyPrice: 28500000,
    source: "Investment Lens",
    action: "TENHO_INTERESSE",
    status: "PROPOSTA",
    notes: "Investidora institucional. Proposta em análise com advisory náutico.",
    createdAt: "2026-02-25T14:15:00Z"
  },
  {
    id: "lead-seed-3",
    name: "Eduardo Fontes Prado",
    email: "efontes@pradoadvogados.com.br",
    phone: "+55 (11) 97123-9988",
    preferredTime: "Qualquer horário via WhatsApp",
    message: "Interesse na Cobertura N01 no Itaim Bibi. Avaliando permuta ou pagamento à vista.",
    propertyId: "prop-03",
    propertyTitle: "COBERTURA N01",
    propertyPrice: 19600000,
    source: "Property Explorer",
    action: "FALAR_ADVISOR",
    status: "NEGOCIACAO",
    notes: "Em negociação de minuta contratual. Discutindo condições de entrega mobiliada.",
    createdAt: "2026-02-26T09:00:00Z"
  },
  {
    id: "lead-seed-4",
    name: "Fernanda Castanheira",
    email: "fernanda.castanheira@artgallery.com",
    phone: "+55 (21) 99112-3344",
    preferredTime: "Tarde (14h - 18h)",
    message: "Gostaria de conhecer opções pé na areia com píer privativo na Costa Verde.",
    propertyId: "prop-08",
    propertyTitle: "CASA DA COSTA VERDE",
    propertyPrice: 36000000,
    source: "Lifestyle Match",
    action: "TENHO_INTERESSE",
    status: "VISITA",
    notes: "Visita confirmada para sábado de lancha saindo do Frade.",
    createdAt: "2026-02-27T11:45:00Z"
  }
];

const SEED_VISITS = [
  {
    id: "visit-seed-1",
    propertyId: "prop-01",
    propertyTitle: "CASA HORIZONTE",
    propertyPrice: 14800000,
    date: "2026-03-01",
    time: "10:30",
    modality: "PRESENCIAL",
    name: "Dr. Marcelo Guimarães",
    phone: "+55 (31) 99881-2233",
    email: "marcelo.guimaraes@clinicamed.com.br",
    notes: "Visita com arquiteto assistente.",
    status: "CONFIRMADA", // "SOLICITADA", "CONFIRMADA", "REALIZADA", "CANCELADA"
    createdAt: "2026-02-24T10:30:00Z"
  },
  {
    id: "visit-seed-2",
    propertyId: "prop-08",
    propertyTitle: "CASA DA COSTA VERDE",
    propertyPrice: 36000000,
    date: "2026-03-02",
    time: "14:00",
    modality: "PRESENCIAL",
    name: "Fernanda Castanheira",
    phone: "+55 (21) 99112-3344",
    email: "fernanda.castanheira@artgallery.com",
    notes: "Acesso por barco privado.",
    status: "CONFIRMADA",
    createdAt: "2026-02-27T11:45:00Z"
  },
  {
    id: "visit-seed-3",
    propertyId: "prop-03",
    propertyTitle: "COBERTURA N01",
    propertyPrice: 19600000,
    date: "2026-02-20",
    time: "17:30",
    modality: "PRESENCIAL",
    name: "Eduardo Fontes Prado",
    phone: "+55 (11) 97123-9988",
    email: "efontes@pradoadvogados.com.br",
    notes: "Visita crepúsculo concluída.",
    status: "REALIZADA",
    createdAt: "2026-02-18T09:00:00Z"
  }
];

export const LeadRepository = {
  getLeads() {
    try {
      const raw = localStorage.getItem(LEADS_KEY);
      if (!raw) {
        localStorage.setItem(LEADS_KEY, JSON.stringify(SEED_LEADS));
        return SEED_LEADS;
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : SEED_LEADS;
    } catch (e) {
      console.warn("Failed to parse leads from storage", e);
      return SEED_LEADS;
    }
  },

  saveLead(leadData) {
    const leads = this.getLeads();
    const newLead = {
      id: `lead-${Date.now()}`,
      name: leadData.name,
      email: leadData.email,
      phone: leadData.phone,
      preferredTime: leadData.preferredTime || "Manhã",
      message: leadData.message || "",
      propertyId: leadData.propertyId || null,
      propertyTitle: leadData.propertyTitle || "Geral / Consultoria",
      propertyPrice: leadData.propertyPrice || null,
      source: leadData.source || "Website AUREA",
      action: leadData.action || "TENHO_INTERESSE",
      status: leadData.status || "NOVO",
      notes: leadData.notes || "",
      createdAt: new Date().toISOString()
    };

    const updated = [newLead, ...leads];
    try {
      localStorage.setItem(LEADS_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error("Failed to persist lead", e);
    }
    return newLead;
  },

  updateLeadStatus(leadId, newStatus) {
    const leads = this.getLeads();
    const index = leads.findIndex((l) => l.id === leadId);
    if (index === -1) return null;

    leads[index] = {
      ...leads[index],
      status: newStatus,
      updatedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
    } catch (e) {
      console.error("Failed to persist updated lead", e);
    }
    return leads[index];
  },

  updateLeadNotes(leadId, notes) {
    const leads = this.getLeads();
    const index = leads.findIndex((l) => l.id === leadId);
    if (index === -1) return null;

    leads[index] = {
      ...leads[index],
      notes,
      updatedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
    } catch (e) {
      console.error("Failed to persist updated lead notes", e);
    }
    return leads[index];
  },

  getVisits() {
    try {
      const raw = localStorage.getItem(VISITS_KEY);
      if (!raw) {
        localStorage.setItem(VISITS_KEY, JSON.stringify(SEED_VISITS));
        return SEED_VISITS;
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : SEED_VISITS;
    } catch (e) {
      console.warn("Failed to parse visits from storage", e);
      return SEED_VISITS;
    }
  },

  saveVisit(visitData) {
    const visits = this.getVisits();
    const newVisit = {
      id: `visit-${Date.now()}`,
      propertyId: visitData.propertyId || null,
      propertyTitle: visitData.propertyTitle || "AUREA Curadoria",
      propertyPrice: visitData.propertyPrice || null,
      date: visitData.date,
      time: visitData.time,
      modality: visitData.modality || "PRESENCIAL",
      name: visitData.name,
      phone: visitData.phone,
      email: visitData.email,
      notes: visitData.notes || "",
      status: "SOLICITADA",
      createdAt: new Date().toISOString()
    };

    const updated = [newVisit, ...visits];
    try {
      localStorage.setItem(VISITS_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error("Failed to persist visit", e);
    }
    return newVisit;
  },

  updateVisitStatus(visitId, newStatus) {
    const visits = this.getVisits();
    const index = visits.findIndex((v) => v.id === visitId);
    if (index === -1) return null;

    visits[index] = {
      ...visits[index],
      status: newStatus,
      updatedAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(VISITS_KEY, JSON.stringify(visits));
    } catch (e) {
      console.error("Failed to persist updated visit", e);
    }
    return visits[index];
  }
};
