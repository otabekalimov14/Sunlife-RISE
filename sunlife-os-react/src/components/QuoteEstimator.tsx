import React, { useState } from "react";
import { Toast } from "./Toast";

type QuoteEstimatorProps = {
  coverageType: "life" | "disability" | "critical" | "health";
  onClose: () => void;
  onDTCContinue: () => void;
  onProsprBook: () => void;
};

export const QuoteEstimator: React.FC<QuoteEstimatorProps> = ({
  coverageType,
  onClose,
  onDTCContinue,
  onProsprBook
}) => {
  const [age, setAge] = useState(26);
  const [employmentStatus, setEmploymentStatus] = useState("employed");
  const [incomeRange, setIncomeRange] = useState("50000-75000");
  const [coverageAmount, setCoverageAmount] = useState(500000);
  const [termLength, setTermLength] = useState(20);
  const [smoker, setSmoker] = useState(false);
  const [estimatedPremium, setEstimatedPremium] = useState<number | null>(null);
  const [showToast, setShowToast] = useState(false);

  const calculateEstimate = () => {
    // Mock calculation logic
    let base = 0;
    if (coverageType === "life") {
      base = coverageAmount / 10000 * (age < 30 ? 0.5 : age < 35 ? 0.7 : 1.0);
      if (smoker) base *= 2.5;
      if (termLength === 10) base *= 0.6;
      if (termLength === 30) base *= 1.4;
    } else if (coverageType === "disability") {
      const income = parseInt(incomeRange.split("-")[0]);
      base = income * 0.006; // ~6% of income
      if (employmentStatus === "self-employed") base *= 1.3;
    } else if (coverageType === "critical") {
      base = coverageAmount / 1000 * 0.4;
      if (age < 30) base *= 0.7;
    } else {
      base = 25; // Health & dental base
    }

    setEstimatedPremium(Math.round(base));
  };

  React.useEffect(() => {
    calculateEstimate();
  }, [age, employmentStatus, incomeRange, coverageAmount, termLength, smoker]);

  const getCoverageTypeLabel = () => {
    switch (coverageType) {
      case "life": return "Term Life Insurance";
      case "disability": return "Income Protection";
      case "critical": return "Critical Illness";
      case "health": return "Health & Dental";
      default: return "Insurance";
    }
  };

  const getPriceFactors = () => {
    const factors = [];
    if (coverageType === "life") {
      factors.push("Age: Younger applicants typically pay less");
      factors.push(`Coverage amount: $${coverageAmount.toLocaleString()}`);
      factors.push(`Term length: ${termLength} years`);
      if (smoker) factors.push("Smoking status: Higher premium");
    } else if (coverageType === "disability") {
      factors.push("Income level affects benefit amount");
      factors.push(`Employment: ${employmentStatus === "self-employed" ? "May require additional underwriting" : "Standard rates"}`);
    } else if (coverageType === "critical") {
      factors.push("Age: Younger applicants typically pay less");
      factors.push(`Coverage amount: $${coverageAmount.toLocaleString()}`);
    }
    return factors;
  };

  const isDTCEligible = () => {
    // DTC typically available for simple term life and basic income protection
    return (coverageType === "life" && !smoker && age < 35) || 
           (coverageType === "disability" && employmentStatus === "employed");
  };

  return (
    <>
      <div className="quote-estimator">
        <h2>Get an estimated quote: {getCoverageTypeLabel()}</h2>
        <p className="muted">This is a quick estimate. Final pricing depends on personal details and underwriting.</p>

        <div className="form" style={{ marginTop: "20px" }}>
          <label className="form-label">
            Age
            <input
              type="number"
              className="select"
              min="18"
              max="65"
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
            />
          </label>

          {coverageType === "life" && (
            <>
              <label className="form-label">
                Coverage amount
                <input
                  type="range"
                  min="100000"
                  max="1000000"
                  step="50000"
                  value={coverageAmount}
                  onChange={(e) => setCoverageAmount(Number(e.target.value))}
                  className="risk-slider"
                />
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: "4px" }}>
                  <span className="muted small">$100k</span>
                  <strong>${coverageAmount.toLocaleString("en-CA")}</strong>
                  <span className="muted small">$1M</span>
                </div>
              </label>

              <label className="form-label">
                Term length
                <select
                  className="select"
                  value={termLength}
                  onChange={(e) => setTermLength(Number(e.target.value))}
                >
                  <option value={10}>10 years</option>
                  <option value={20}>20 years</option>
                  <option value={30}>30 years</option>
                </select>
              </label>

              <label className="form-label" style={{ flexDirection: "row", alignItems: "center", gap: "8px" }}>
                <input
                  type="checkbox"
                  checked={smoker}
                  onChange={(e) => setSmoker(e.target.checked)}
                />
                <span>I smoke or use tobacco products</span>
              </label>
            </>
          )}

          {coverageType === "disability" && (
            <>
              <label className="form-label">
                Employment status
                <select
                  className="select"
                  value={employmentStatus}
                  onChange={(e) => setEmploymentStatus(e.target.value)}
                >
                  <option value="employed">Employed (full-time)</option>
                  <option value="self-employed">Self-employed / Freelancer</option>
                  <option value="contract">Contract worker</option>
                </select>
              </label>

              <label className="form-label">
                Annual income range
                <select
                  className="select"
                  value={incomeRange}
                  onChange={(e) => setIncomeRange(e.target.value)}
                >
                  <option value="30000-50000">$30k–$50k</option>
                  <option value="50000-75000">$50k–$75k</option>
                  <option value="75000-100000">$75k–$100k</option>
                  <option value="100000-150000">$100k–$150k</option>
                  <option value="150000+">$150k+</option>
                </select>
              </label>
            </>
          )}

          {coverageType === "critical" && (
            <label className="form-label">
              Coverage amount
              <input
                type="range"
                min="25000"
                max="250000"
                step="25000"
                value={coverageAmount}
                onChange={(e) => setCoverageAmount(Number(e.target.value))}
                className="risk-slider"
              />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "4px" }}>
                <span className="muted small">$25k</span>
                <strong>${coverageAmount.toLocaleString("en-CA")}</strong>
                <span className="muted small">$250k</span>
              </div>
            </label>
          )}

          {estimatedPremium !== null && (
            <div className="quote-result">
              <div className="quote-result-header">
                <span className="muted">Estimated monthly premium</span>
                <div className="quote-result-amount">
                  ${estimatedPremium.toLocaleString("en-CA")}/month
                </div>
              </div>
              <p className="muted small" style={{ marginTop: "8px" }}>
                This is an estimate. Final pricing depends on health, lifestyle, and other personal details.
              </p>
              <div className="quote-factors" style={{ marginTop: "12px" }}>
                <strong style={{ fontSize: "13px" }}>What affects your price:</strong>
                <ul style={{ marginTop: "6px", paddingLeft: "20px", fontSize: "13px", color: "var(--sl-muted)" }}>
                  {getPriceFactors().map((factor, i) => (
                    <li key={i}>{factor}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div className="quote-actions" style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
            {isDTCEligible() && (
              <button
                className="btn btn-primary"
                onClick={() => {
                  setShowToast(true);
                  setTimeout(() => {
                    onDTCContinue();
                  }, 500);
                }}
              >
                Continue online (DTC)
              </button>
            )}
            <button
              className="btn btn-outline"
              onClick={() => {
                setShowToast(true);
                setTimeout(() => {
                  onProsprBook();
                }, 500);
              }}
            >
              Talk to a Prospr advisor
            </button>
            <button className="btn btn-outline" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>

      {showToast && (
        <Toast
          message={isDTCEligible() ? "Opening online application..." : "Opening Prospr booking..."}
          onClose={() => setShowToast(false)}
        />
      )}
    </>
  );
};
