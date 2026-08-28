import React, { useState } from "react";
import { TrendingUp, ShieldAlert, DollarSign, Calendar, PieChart } from "lucide-react";
import { formatCurrency } from "../../utils/formatters.js";
import { siteContent } from "../../data/siteContent.js";
import "./InvestmentLens.css";

export default function InvestmentLens({ property }) {
  if (!property || !property.investment) return null;

  const [horizon, setHorizon] = useState(5); // 5 or 10 years
  const [scenario, setScenario] = useState("MODERADO"); // "CONSERVADOR" | "MODERADO"
  const [downPaymentPercent, setDownPaymentPercent] = useState(40); // 30%, 40%, 50%, 100%

  const basePrice = property.price;
  const downPaymentValue = (basePrice * downPaymentPercent) / 100;

  // Rates based on scenario
  const appreciationRateAnnual = scenario === "CONSERVADOR" ? 0.075 : 0.11;
  const yieldAnnual = scenario === "CONSERVADOR" ? 0.065 : 0.088;

  // Calculations
  const projectedAppreciationMultiplier = Math.pow(1 + appreciationRateAnnual, horizon);
  const futurePropertyValue = Math.round(basePrice * projectedAppreciationMultiplier);
  const capitalGain = futurePropertyValue - basePrice;

  // Cumulative rental revenue
  const annualRentalRevenue = Math.round(basePrice * yieldAnnual);
  const totalRentalRevenue = annualRentalRevenue * horizon;

  // Projected Net Wealth
  const totalProjectedWealth = futurePropertyValue + totalRentalRevenue;

  return (
    <section className="investment-lens-section" aria-label="Investment Lens — Simulação Patrimonial">
      <div className="investment-lens-card">
        {/* Header */}
        <div className="lens-header">
          <div className="lens-badge">
            <TrendingUp size={16} className="text-gold" />
            <span>SIGNATURE EXPERIENCE #3</span>
          </div>
          <h2 className="lens-title">Investment Lens</h2>
          <p className="lens-subtitle">
            Veja o imóvel também como patrimônio de preservação de capital e alta liquidez.
          </p>
        </div>

        {/* Controls Grid */}
        <div className="lens-controls-grid">
          {/* Horizon Selection */}
          <div className="lens-control-box">
            <span className="control-label">HORIZONTE TEMPORAL</span>
            <div className="toggle-options-wrap">
              <button
                type="button"
                className={`toggle-opt ${horizon === 5 ? "active" : ""}`}
                onClick={() => setHorizon(5)}
              >
                5 ANOS
              </button>
              <button
                type="button"
                className={`toggle-opt ${horizon === 10 ? "active" : ""}`}
                onClick={() => setHorizon(10)}
              >
                10 ANOS
              </button>
            </div>
          </div>

          {/* Scenario Selection */}
          <div className="lens-control-box">
            <span className="control-label">CENÁRIO PROJETADO</span>
            <div className="toggle-options-wrap">
              <button
                type="button"
                className={`toggle-opt ${scenario === "CONSERVADOR" ? "active" : ""}`}
                onClick={() => setScenario("CONSERVADOR")}
              >
                CONSERVADOR
              </button>
              <button
                type="button"
                className={`toggle-opt ${scenario === "MODERADO" ? "active" : ""}`}
                onClick={() => setScenario("MODERADO")}
              >
                MODERADO
              </button>
            </div>
          </div>

          {/* Down Payment Slider */}
          <div className="lens-control-box">
            <div className="slider-label-row">
              <span className="control-label">ENTRADA INICIAL</span>
              <span className="slider-value-tag">{downPaymentPercent}% ({formatCurrency(downPaymentValue)})</span>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              step="10"
              value={downPaymentPercent}
              onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
              className="lens-range-input"
            />
          </div>
        </div>

        {/* Dynamic Simulated Results Cards */}
        <div className="lens-metrics-grid">
          <div className="metric-box">
            <span className="metric-label">VALOR ATUAL DO ATIVO</span>
            <span className="metric-value">{formatCurrency(basePrice)}</span>
            <span className="metric-note">Preço de tabela demonstrativo</span>
          </div>

          <div className="metric-box">
            <span className="metric-label">VALORIZAÇÃO ESTIMADA ({horizon} ANOS)</span>
            <span className="metric-value text-gold">{formatCurrency(futurePropertyValue)}</span>
            <span className="metric-note">+{Math.round((projectedAppreciationMultiplier - 1) * 100)}% de ganho de capital</span>
          </div>

          <div className="metric-box">
            <span className="metric-label">YIELD LOCATÍCIO ANUAL</span>
            <span className="metric-value">{(yieldAnnual * 100).toFixed(1)}% a.a.</span>
            <span className="metric-note">Est. {formatCurrency(annualRentalRevenue)} / ano</span>
          </div>

          <div className="metric-box highlight-wealth">
            <span className="metric-label">PATRIMÔNIO TOTAL PROJETADO</span>
            <span className="metric-value gold-serif">{formatCurrency(totalProjectedWealth)}</span>
            <span className="metric-note">Ativo futuro + Receita locatícia acumulada</span>
          </div>
        </div>

        {/* Mandatory Disclaimer */}
        <div className="lens-disclaimer">
          <ShieldAlert size={16} className="disclaimer-icon" />
          <p>{siteContent.investmentDisclaimer}</p>
        </div>
      </div>
    </section>
  );
}
