import React, { useState, useEffect } from "react";
import { X, CheckCircle2, Shield, User, Phone, Mail, Clock } from "lucide-react";
import { useModal } from "../../context/ModalContext.jsx";
import { useToast } from "../../context/ToastContext.jsx";
import { LeadRepository } from "../../services/leadRepository.js";
import { formatCurrency } from "../../utils/formatters.js";
import "./Modals.css";

export default function LeadModal() {
  const { isLeadOpen, leadProperty, leadAction, closeLeadModal } = useModal();
  const { addToast } = useToast();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredTime, setPreferredTime] = useState("Tarde (14h - 18h)");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isLeadOpen) {
        closeLeadModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLeadOpen, closeLeadModal]);

  if (!isLeadOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      addToast("Preencha todos os campos obrigatórios.", "info");
      return;
    }

    LeadRepository.saveLead({
      name,
      email,
      phone,
      preferredTime,
      message,
      propertyId: leadProperty ? leadProperty.id : null,
      propertyTitle: leadProperty ? leadProperty.title : "Curadoria Geral / Atendimento",
      propertyPrice: leadProperty ? leadProperty.price : null,
      source: "AUREA Web Platform",
      action: leadAction || "TENHO_INTERESSE"
    });

    setSubmitted(true);
    addToast("Solicitação enviada ao Private Advisor.");
  };

  const handleClose = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    closeLeadModal();
  };

  const modalTitle =
    leadAction === "FALAR_ADVISOR"
      ? "Falar com um Private Advisor"
      : leadProperty
      ? `Tenho Interesse em ${leadProperty.title}`
      : "Curadoria Personalizada AUREA";

  return (
    <div className="aurea-modal-overlay" onClick={handleClose}>
      <div
        className="aurea-modal-container"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="modal-lead-title"
        aria-modal="true"
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={handleClose}
          aria-label="Fechar janela"
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <div className="modal-body">
            <span className="modal-eyebrow">AUREA PRIVATE ADVISORY</span>
            <h2 id="modal-lead-title" className="modal-title">
              {modalTitle}
            </h2>

            {leadProperty && (
              <div className="modal-property-context">
                <span className="context-label">IMÓVEL DE REFERÊNCIA:</span>
                <span className="context-title">{leadProperty.title}</span>
                <span className="context-meta">
                  {leadProperty.city}, {leadProperty.state} • {formatCurrency(leadProperty.price)}
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label className="form-label">
                  <User size={13} /> NOME COMPLETO *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Seu nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="modal-input"
                />
              </div>

              <div className="form-row">
                <div className="form-group flex-1">
                  <label className="form-label">
                    <Phone size={13} /> TELEFONE / WHATSAPP *
                  </label>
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
                  <label className="form-label">
                    <Mail size={13} /> E-MAIL *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="seuemail@dominio.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="modal-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Clock size={13} /> MELHOR HORÁRIO PARA CONTATO
                </label>
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="modal-input modal-select"
                >
                  <option value="Manhã (09h - 12h)">Manhã (09h - 12h)</option>
                  <option value="Tarde (14h - 18h)">Tarde (14h - 18h)</option>
                  <option value="Noite (18h - 20h)">Noite (18h - 20h)</option>
                  <option value="Qualquer horário via WhatsApp">Qualquer horário via WhatsApp</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">MENSAGEM OU PERGUNTA ESPECÍFICA</label>
                <textarea
                  rows={3}
                  placeholder="Gostaria de mais detalhes sobre a documentação, condições ou agendamento..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="modal-input modal-textarea"
                ></textarea>
              </div>

              <div className="discretion-notice">
                <Shield size={14} className="notice-icon" />
                <span>Atendimento confidencial e sem compromisso. Seus dados nunca são compartilhados.</span>
              </div>

              <button type="submit" className="btn-solid-gold btn-full-width">
                ENVIAR MENSAGEM AO ADVISOR
              </button>
            </form>
          </div>
        ) : (
          <div className="modal-success-state">
            <div className="success-icon-wrap">
              <CheckCircle2 size={48} className="success-icon" />
            </div>
            <span className="success-badge">MENSAGEM ENVIADA</span>
            <h3 className="success-title">Recebemos sua mensagem</h3>
            <p className="success-text">
              Nossa equipe de <strong>Private Advisors</strong> recebeu seus dados e entrará
              em contato no período selecionado ({preferredTime}).
            </p>
            <button type="button" className="btn-primary" onClick={handleClose}>
              FECHAR
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
