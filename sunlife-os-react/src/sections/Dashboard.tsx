import React, { useState, useEffect } from "react";

export const Dashboard: React.FC = () => {
  const netWorth = 62400;
  const monthlyContribution = 550;
  const infraScore = 0.68;
  const [animatedNetWorth, setAnimatedNetWorth] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = netWorth / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= netWorth) {
        setAnimatedNetWorth(netWorth);
        clearInterval(timer);
      } else {
        setAnimatedNetWorth(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, []);

  const getInfraHealthLabel = (score: number) => {
    if (score >= 0.75) return { label: "Strong", color: "tag-ok" };
    if (score >= 0.5) return { label: "Moderate", color: "tag-light" };
    return { label: "Needs attention", color: "tag-soft" };
  };

  const health = getInfraHealthLabel(infraScore);

  return (
    <div className="grid grid-2">
      <div className="card card-highlight">
        <h2>Net worth today</h2>
        <p className="metric-large">
          ${animatedNetWorth.toLocaleString("en-CA", { maximumFractionDigits: 0 })}
        </p>
        <p className="muted">
          TFSA, RRSP, FHSA and cash together. No home equity assumptions.
        </p>
        <div className="pill-row">
          <span className="pill pill-soft">You're building stability early.</span>
          <span className="muted pill-caption">
            Consistent contributions matter more than timing.
          </span>
        </div>
        <button className="btn btn-outline" style={{ marginTop: "12px" }}>
          Review your setup
        </button>
      </div>

      <div className="card">
        <h2>Monthly contributions</h2>
        <p className="metric-medium">
          ${monthlyContribution.toLocaleString("en-CA", { maximumFractionDigits: 0 })}/month
        </p>
        <p className="muted">
          Spread across your TFSA, RRSP, and FHSA based on your tax room and goals.
        </p>
        <div className="stacked-bars">
          <div className="stacked-bar">
            <span>TFSA</span>
            <div className="stacked-bar-track">
              <div className="stacked-bar-fill tfsa" style={{ width: "45%" }} />
            </div>
            <span className="stacked-bar-value">$250</span>
          </div>
          <div className="stacked-bar">
            <span>RRSP</span>
            <div className="stacked-bar-track">
              <div className="stacked-bar-fill rrsp" style={{ width: "35%" }} />
            </div>
            <span className="stacked-bar-value">$200</span>
          </div>
          <div className="stacked-bar">
            <span>FHSA</span>
            <div className="stacked-bar-track">
              <div className="stacked-bar-fill fhsa" style={{ width: "20%" }} />
            </div>
            <span className="stacked-bar-value">$100</span>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Investment trajectory</h2>
        <p className="muted">
          Based on your current contribution rate and a calm, long‑term return assumption.
        </p>
        <div className="chart-container">
          <div className="chart-placeholder">
            <div className="chart-line">
              <div className="chart-point" style={{ left: "10%", bottom: "20%" }} />
              <div className="chart-point" style={{ left: "30%", bottom: "35%" }} />
              <div className="chart-point" style={{ left: "50%", bottom: "50%" }} />
              <div className="chart-point" style={{ left: "70%", bottom: "65%" }} />
              <div className="chart-point" style={{ left: "90%", bottom: "80%" }} />
            </div>
            <div className="chart-labels">
              <span>Now</span>
              <span>5 years</span>
              <span>10 years</span>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Infrastructure health</h2>
        <p className="muted">
          A quick read on how insulated your income and savings are from surprises.
        </p>
        <div className="infra-score">
          <div className="infra-score-header">
            <div className="infra-score-number">{Math.round(infraScore * 100)}%</div>
            <span className={`tag ${health.color}`}>{health.label}</span>
          </div>
          <div className="infra-score-track">
            <div
              className="infra-score-fill"
              style={{ width: `${infraScore * 100}%` }}
            />
          </div>
        </div>
        <ul className="infra-list">
          <li>
            <span>Income stability</span>
            <span className="tag tag-ok">Mostly covered</span>
          </li>
          <li>
            <span>Health & recovery time</span>
            <span className="tag tag-light">Room to insulate</span>
          </li>
          <li>
            <span>Long‑term support</span>
            <span className="tag tag-light">Optional at this stage</span>
          </li>
        </ul>
      </div>

      <div className="card">
        <h2>Market gains build wealth. Infrastructure protects it.</h2>
        <p className="muted">
          Your portfolio could sustain you for about <strong>8–10 months</strong> if income stopped today. With your current infrastructure coverage, that runway extends to <strong>12–15 months</strong> of essential expenses.
        </p>
        <div className="protection-breakdown" style={{ marginTop: "12px" }}>
          <div className="protection-item">
            <span>Portfolio runway</span>
            <strong>8–10 months</strong>
          </div>
          <div className="protection-item">
            <span>+ Infrastructure</span>
            <strong>+4–5 months</strong>
          </div>
          <div className="protection-item" style={{ borderTop: "1px solid var(--sl-border)", paddingTop: "8px", marginTop: "8px" }}>
            <span>Total protection</span>
            <strong style={{ color: "var(--sl-navy)", fontSize: "16px" }}>12–15 months</strong>
          </div>
        </div>
        <p className="muted small" style={{ marginTop: "10px" }}>
          Market volatility is normal. Infrastructure keeps your plan stable, even when markets dip.
        </p>
      </div>
    </div>
  );
};
