import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { X, ArrowRight, ArrowLeft, RotateCcw, Compass, Check, Sparkles } from "lucide-react";
import { useModal } from "../../context/ModalContext.jsx";
import { lifestyleQuestions } from "../../data/lifestyleQuestions.js";
import { PropertyRepository } from "../../services/propertyRepository.js";
import { formatCurrency, formatArea } from "../../utils/formatters.js";
import "./Modals.css";
import "./LifestyleMatch.css";

export default function LifestyleMatchModal() {
  const { isLifestyleOpen, closeLifestyleModal } = useModal();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [matches, setMatches] = useState([]);
  const [isCalculated, setIsCalculated] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isLifestyleOpen) {
        closeLifestyleModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLifestyleOpen, closeLifestyleModal]);

  if (!isLifestyleOpen) return null;

  const currentQ = lifestyleQuestions[currentStep];

  const handleSelectOption = (option) => {
    const nextAnswers = {
      ...answers,
      [currentQ.id]: option
    };
    setAnswers(nextAnswers);

    if (currentStep < lifestyleQuestions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      calculateMatches(nextAnswers);
    }
  };

  const calculateMatches = (finalAnswers) => {
    // Collect tag weights
    const accumulatedTags = {};
    let priceMaxLimit = null;
    let priceMinLimit = null;

    Object.values(finalAnswers).forEach((opt) => {
      if (opt.tags) {
        Object.entries(opt.tags).forEach(([tag, weight]) => {
          accumulatedTags[tag] = (accumulatedTags[tag] || 0) + weight;
        });
      }
      if (opt.priceMax) priceMaxLimit = opt.priceMax;
      if (opt.priceMin) priceMinLimit = opt.priceMin;
    });

    const allProperties = PropertyRepository.getAll();

    const scored = allProperties.map((prop) => {
      let rawScore = 0;
      const matchedReasons = [];

      // Match against lifestyle tags
      prop.lifestyleTags.forEach((tag) => {
        if (accumulatedTags[tag]) {
          rawScore += accumulatedTags[tag] * 12;
          if (tag === "beach" && !matchedReasons.includes("proximidade marítima")) matchedReasons.push("proximidade marítima");
          if (tag === "mountain" && !matchedReasons.includes("serra e altitude")) matchedReasons.push("serra e altitude");
          if (tag === "privacy" && !matchedReasons.includes("privacidade extrema")) matchedReasons.push("privacidade extrema");
          if (tag === "nature" && !matchedReasons.includes("imersão na natureza")) matchedReasons.push("imersão na natureza");
          if (tag === "panoramic-view" && !matchedReasons.includes("vista panorâmica")) matchedReasons.push("vista panorâmica");
          if (tag === "investment" && !matchedReasons.includes("potencial patrimonial")) matchedReasons.push("potencial patrimonial");
          if (tag === "urban" && !matchedReasons.includes("conveniência cosmopolita")) matchedReasons.push("conveniência cosmopolita");
        }
      });

      // Price alignment bonus
      if (priceMaxLimit && prop.price <= priceMaxLimit) rawScore += 18;
      if (priceMinLimit && prop.price >= priceMinLimit) rawScore += 18;

      // Exclusive & featured bonus
      if (prop.featured) rawScore += 10;
      if (prop.exclusive) rawScore += 8;

      // Normalize into a 85% - 98% luxury match score
      const basePercent = Math.min(98, Math.max(76, Math.round(74 + (rawScore / 110) * 24)));

      return {
        property: prop,
        score: basePercent,
        reasons: matchedReasons.slice(0, 3).join(", ")
      };
    });

    scored.sort((a, b) => b.score - a.score);
    setMatches(scored.slice(0, 3));
    setIsCalculated(true);
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentStep(0);
    setIsCalculated(false);
    setMatches([]);
  };

  return (
    <div className="lifestyle-modal-fullscreen" role="dialog" aria-modal="true">
      <div className="lifestyle-modal-header">
        <div className="lifestyle-modal-brand">
          <Compass size={20} className="text-gold" />
          <span className="brand-title">AUREA LIFESTYLE MATCH</span>
        </div>

        <button
          type="button"
          className="lifestyle-close-btn"
          onClick={closeLifestyleModal}
          aria-label="Fechar questionário de estilo de vida"
        >
          <X size={24} />
        </button>
      </div>

      <div className="lifestyle-modal-body">
        {!isCalculated ? (
          <div className="question-flow-container">
            {/* Progress line */}
            <div className="question-progress-bar">
              <div
                className="question-progress-fill"
                style={{ width: `${((currentStep + 1) / lifestyleQuestions.length) * 100}%` }}
              ></div>
            </div>

            <div className="question-header">
              <span className="question-step-indicator">
                PASSO {currentQ.step} DE 0{lifestyleQuestions.length}
              </span>
              <h2 className="question-headline">{currentQ.question}</h2>
              <p className="question-subtitle">{currentQ.subtitle}</p>
            </div>

            <div className="options-grid">
              {currentQ.options.map((opt) => {
                const isSelected = answers[currentQ.id]?.id === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`option-card ${isSelected ? "selected" : ""}`}
                    onClick={() => handleSelectOption(opt)}
                  >
                    <div className="option-card-inner">
                      <div className="option-title-row">
                        <span className="option-title">{opt.label}</span>
                        <div className="option-radio-dot">
                          {isSelected && <Check size={14} />}
                        </div>
                      </div>
                      <p className="option-sublabel">{opt.sublabel}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="question-navigation-footer">
              {currentStep > 0 ? (
                <button
                  type="button"
                  className="step-back-btn"
                  onClick={() => setCurrentStep((prev) => prev - 1)}
                >
                  <ArrowLeft size={16} /> ANTERIOR
                </button>
              ) : (
                <div></div>
              )}

              <span className="question-hint">
                Selecione uma opção para avançar
              </span>
            </div>
          </div>
        ) : (
          <div className="match-results-container">
            <div className="match-results-header">
              <div className="results-badge">
                <Sparkles size={16} className="text-gold" />
                <span>CURADORIA CONCLUÍDA</span>
              </div>
              <h2 className="results-headline">Seu AUREA Match</h2>
              <p className="results-sub">
                Propriedades selecionadas de acordo com suas prioridades de vida,
                espaço e horizonte geográfico.
              </p>
            </div>

            {/* Top 3 Matches */}
            <div className="matches-grid">
              {matches.map((item, idx) => (
                <div
                  key={item.property.id}
                  className={`match-result-card ${idx === 0 ? "top-match" : ""}`}
                >
                  <div className="match-card-media">
                    <img
                      src={item.property.coverImage}
                      alt={item.property.title}
                      className="match-card-img"
                    />
                    <div className="match-percentage-badge">
                      <span>{item.score}%</span>
                      <small>MATCH</small>
                    </div>
                    {idx === 0 && <span className="top-choice-tag">MELHOR COMBINAÇÃO</span>}
                  </div>

                  <div className="match-card-info">
                    <div className="match-location">
                      {item.property.city}, {item.property.state}
                    </div>
                    <h3 className="match-title">{item.property.title}</h3>
                    <div className="match-price">
                      {formatCurrency(item.property.price)}
                    </div>

                    <div className="match-specs">
                      <span>{formatArea(item.property.builtArea)}</span>
                      <span>•</span>
                      <span>{item.property.suites} suítes</span>
                    </div>

                    <p className="match-rationale">
                      “Selecionada por alinhar {item.reasons || "estilo de vida e valorização patrimonial"}.”
                    </p>

                    <Link
                      to={`/property/${item.property.slug}`}
                      className="match-cta-btn"
                      onClick={closeLifestyleModal}
                    >
                      <span>EXPLORAR PROPRIEDADE</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="results-footer-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={handleRestart}
              >
                <RotateCcw size={14} /> REFAZER LIFESTYLE MATCH
              </button>

              <Link
                to="/properties"
                className="btn-solid-gold"
                onClick={closeLifestyleModal}
              >
                EXPLORAR TODAS AS PROPRIEDADES →
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
