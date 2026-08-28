import React, { useState, useEffect } from "react";
import { X, Calendar, Clock, Video, MapPin, CheckCircle2, Shield } from "lucide-react";
import { useModal } from "../../context/ModalContext.jsx";
import { useToast } from "../../context/ToastContext.jsx";
import { LeadRepository } from "../../services/leadRepository.js";
import { formatCurrency } from "../../utils/formatters.js";
import "./Modals.css";

export default function ScheduleVisitModal() {
  const { isScheduleOpen, scheduleProperty, closeScheduleModal } = useModal();
  const { addToast } = useToast();

  const [modality, setModality] = useState("PRESENCIAL");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("10:00");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Set minimum date to tomorrow
  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setDate(tomorrow.toISOString().split("T")[0]);
  }, [isScheduleOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isScheduleOpen) {
        closeScheduleModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isScheduleOpen, closeScheduleModal]);

  if (!isScheduleOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !phone || !email) {
      addToast("Por favor, preencha todos os campos obrigatórios.", "info");
      return;
    }

    LeadRepository.saveVisit({
      propertyId: scheduleProperty ? scheduleProperty.id : null,
      propertyTitle: scheduleProperty ? scheduleProperty.title : "Curadoria Geral AUREA",
      propertyPrice: scheduleProperty ? scheduleProperty.price : null,
      date,
      time,
      modality,
      name,
      phone,
      email,
      notes
    });

    setSubmitted(true);
    addToast("Solicitação de visita registrada com sucesso!");
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName("");
    setPhone("");
    setEmail("");
    setNotes("");
    closeScheduleModal();
  };

  return (
    <div className="aurea-modal-overlay" onClick={handleResetAndClose}>
      <div
        className="aurea-modal-container"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="modal-schedule-title"
        aria-modal="true"
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={handleResetAndClose}
          aria-label="Fechar janela"
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <div className="modal-body">
            <span className="modal-eyebrow">PRIVATE CURATION & APPOINTMENT</span>
            <h2 id="modal-schedule-title" className="modal-title">
              Agendar Visita Exclusiva
            </h2>

            {scheduleProperty && (
              <div className="modal-property-context">
                <span className="context-label">PROPRIEDADE SELECIONADA:</span>
                <span className="context-title">{scheduleProperty.title}</span>
                <span className="context-meta">
                  {scheduleProperty.city}, {scheduleProperty.state} • {formatCurrency(scheduleProperty.price)}
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="modal-form">
              {/* Modality Toggle */}
              <div className="form-group">
                <label className="form-label">MODALIDADE DA VISITA</label>
                <div className="modality-toggle-group">
                  <button
                    type="button"
                    className={`modality-option ${modality === "PRESENCIAL" ? "active" : ""}`}
                    onClick={() => setModality("PRESENCIAL")}
                  >
                    <MapPin size={16} />
                    <span>PRESENCIAL</span>
                  </button>
                  <button
                    type="button"
                    className={`modality-option ${modality === "VIDEOCHAMADA" ? "active" : ""}`}
                    onClick={() => setModality("VIDEOCHAMADA")}
                  >
                    <Video size={16} />
                    <span>VIDEOCHAMADA PRIVADA</span>
                  </button>
                </div>
              </div>

              {/* Date & Time */}
              <div className="form-row">
                <div className="form-group flex-1">
                  <label className="form-label">
                    <Calendar size={13} /> DATA PREFERENCIAL
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="modal-input"
                  />
                </div>

                <div className="form-group flex-1">
                  <label className="form-label">
                    <Clock size={13} /> HORÁRIO
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="modal-input modal-select"
                  >
                    <option value="09:00">09:00</option>
                    <option value="10:30">10:30</option>
                    <option value="12:00">12:00</option>
                    <option value="14:00">14:00</option>
                    <option value="16:00">16:00</option>
                    <option value="17:30">17:30 (Crepúsculo)</option>
                  </select>
                </div>
              </div>

              {/* Personal Details */}
              <div className="form-group">
                <label className="form-label">SEU NOME COMPLETO *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Carlos Eduardo Silveira"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="modal-input"
                />
              </div>

              <div className="form-row">
                <div className="form-group flex-1">
                  <label className="form-label">TELEFONE / WHATSAPP *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+55 (11) 90000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="modal-input"
                  />
                </div>

                <div className="form-group flex-1">
                  <label className="form-label">E-MAIL CORPORATIVO OU PESSOAL *</label>
                  <input
                    type="email"
                    required
                    placeholder="nome@dominio.com.br"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="modal-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">PREFERÊNCIAS OU NOTAS ADICIONAIS</label>
                <textarea
                  rows={2}
                  placeholder="Ex: Desejo verificar heliponto ou opções de vagas adicionais..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="modal-input modal-textarea"
                ></textarea>
              </div>

              <div className="discretion-notice">
                <Shield size={14} className="notice-icon" />
                <span>Garantia de confidencialidade e discrição sob termo de sigilo AUREA.</span>
              </div>

              <button type="submit" className="btn-solid-gold btn-full-width">
                SOLICITAR AGENDAMENTO PRIVADO
              </button>
            </form>
          </div>
        ) : (
          <div className="modal-success-state">
            <div className="success-icon-wrap">
              <CheckCircle2 size={48} className="success-icon" />
            </div>
            <span className="success-badge">VISITA SOLICITADA</span>
            <h3 className="success-title">Sua solicitação foi registrada</h3>
            <p className="success-text">
              Um <strong>Private Advisor</strong> da AUREA entrará em contato nas próximas horas
              para confirmar os detalhes logísticos e a disponibilidade da propriedade.
            </p>
            <div className="success-data-box">
              <div><strong>Propriedade:</strong> {scheduleProperty ? scheduleProperty.title : "Curadoria Geral"}</div>
              <div><strong>Modalidade:</strong> {modality}</div>
              <div><strong>Data e Hora:</strong> {date} às {time}</div>
            </div>
            <button type="button" className="btn-primary" onClick={handleResetAndClose}>
              CONCLUIR
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
