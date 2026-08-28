import React, { useState } from "react";
import { Eye, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import "./AureaView.css";

export default function AureaView({ rooms = [] }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  if (!rooms || rooms.length === 0) return null;

  const currentRoom = rooms[currentStepIndex];

  const handlePrev = () => {
    setCurrentStepIndex((prev) => (prev - 1 + rooms.length) % rooms.length);
  };

  const handleNext = () => {
    setCurrentStepIndex((prev) => (prev + 1) % rooms.length);
  };

  return (
    <section className="aurea-view-section" aria-label="AUREA View — Experiência Guiada de Estilo de Vida">
      <div className="aurea-view-container">
        {/* Header */}
        <div className="aurea-view-header">
          <div className="view-badge">
            <Eye size={16} className="text-gold" />
            <span>SIGNATURE EXPERIENCE #2</span>
          </div>
          <h2 className="view-headline">AUREA View</h2>
          <p className="view-subheadline">
            Mais do que arquitetura: uma imersão sensorial na vida que esta propriedade torna possível.
          </p>
        </div>

        {/* Cinematic Step Navigation Bar */}
        <div className="view-steps-tabs" role="tablist">
          {rooms.map((room, idx) => (
            <button
              key={room.id || idx}
              type="button"
              role="tab"
              aria-selected={idx === currentStepIndex}
              className={`view-tab-btn ${idx === currentStepIndex ? "active" : ""}`}
              onClick={() => setCurrentStepIndex(idx)}
            >
              <span className="tab-num">{room.step}</span>
              <span className="tab-title">{room.title}</span>
            </button>
          ))}
        </div>

        {/* Main Cinematic Showcase */}
        <div className="view-cinematic-stage">
          {/* Visual Canvas */}
          <div className="stage-media-wrap">
            <img
              src={currentRoom.image}
              alt={`${currentRoom.title} — ${currentRoom.phrase}`}
              className="stage-img"
            />
            <div className="stage-overlay"></div>

            {/* Step Floating Indicator */}
            <div className="stage-step-tag">
              <span>{currentRoom.step}</span> / <span>0{rooms.length}</span>
            </div>
          </div>

          {/* Narrative Content Card */}
          <div className="stage-narrative-card">
            <div className="narrative-top">
              <span className="narrative-room-title">{currentRoom.title}</span>
              <h3 className="narrative-phrase">“{currentRoom.phrase}”</h3>
            </div>

            <div className="narrative-details">
              <div className="detail-item">
                <span className="detail-label">SENSAÇÃO EMOCIONAL</span>
                <p className="detail-text">{currentRoom.sensation}</p>
              </div>

              <div className="detail-item">
                <span className="detail-label">DETALHE ARQUITETÔNICO</span>
                <p className="detail-text">{currentRoom.detail}</p>
              </div>
            </div>

            {/* Navigation Arrows */}
            <div className="stage-nav-controls">
              <button
                type="button"
                className="stage-arrow-btn"
                onClick={handlePrev}
                aria-label="Espaço anterior"
              >
                <ChevronLeft size={20} />
                <span>ANTERIOR</span>
              </button>

              <div className="step-dots">
                {rooms.map((_, i) => (
                  <span
                    key={i}
                    className={`dot ${i === currentStepIndex ? "active" : ""}`}
                    onClick={() => setCurrentStepIndex(i)}
                  ></span>
                ))}
              </div>

              <button
                type="button"
                className="stage-arrow-btn"
                onClick={handleNext}
                aria-label="Próximo espaço"
              >
                <span>PRÓXIMO</span>
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
