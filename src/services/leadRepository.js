const LEADS_KEY = "aurea_demo_leads";
const VISITS_KEY = "aurea_demo_visits";

export const LeadRepository = {
  /**
   * Get all stored leads
   */
  getLeads() {
    try {
      const raw = localStorage.getItem(LEADS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.warn("Failed to parse leads from storage", e);
      return [];
    }
  },

  /**
   * Save a new lead
   * @param {Object} leadData
   */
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
      status: "NEW",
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

  /**
   * Get all scheduled visits
   */
  getVisits() {
    try {
      const raw = localStorage.getItem(VISITS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.warn("Failed to parse visits from storage", e);
      return [];
    }
  },

  /**
   * Schedule a private visit
   * @param {Object} visitData
   */
  saveVisit(visitData) {
    const visits = this.getVisits();
    const newVisit = {
      id: `visit-${Date.now()}`,
      propertyId: visitData.propertyId || null,
      propertyTitle: visitData.propertyTitle || "AUREA Curadoria",
      propertyPrice: visitData.propertyPrice || null,
      date: visitData.date,
      time: visitData.time,
      modality: visitData.modality || "PRESENCIAL", // "PRESENCIAL" | "VIDEOCHAMADA"
      name: visitData.name,
      phone: visitData.phone,
      email: visitData.email,
      notes: visitData.notes || "",
      status: "CONFIRMATION_PENDING",
      createdAt: new Date().toISOString()
    };

    const updated = [newVisit, ...visits];
    try {
      localStorage.setItem(VISITS_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error("Failed to persist visit", e);
    }
    return newVisit;
  }
};
