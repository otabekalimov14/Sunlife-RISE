import React from "react";

export const Dashboard: React.FC = () => {
  const netWorth = 62400;
  const monthlyContribution = 550;
  const infraScore = 0.68;

  return (
    <div className="grid grid-2">
      <div className="card card-highlight">
        <h2>Net worth today</h2>
        <p className="metric-large">
          ${netWorth.toLocaleString("en-CA", { maximumFractionDigits: 0 })}
        </p>
        <p className="muted">
          TFSA, RRSP, FHSA and cash together. No home equity assumptions.
        </p>
        <div className="pill-row">
          <span className="pill pill-soft">You’re building stability early.</span>
          <span className="muted pill-caption">
            Consistent contributions matter more than timing.
          </span>
        </div>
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
          Based on your current contribution rate and a calm, long‑term return
          assumption.
        </p>
        <div className="chart-placeholder">
          {/* In a real build this would be a line chart component */}
          <span>Growth chart – balances rising steadily over 10 years</span>
        </div>
      </div>

      <div className="card">
        <h2>Infrastructure health</h2>
        <p className="muted">
          A quick read on how insulated your income and savings are from
          surprises.
        </p>
        <div className="infra-score">
          <div className="infra-score-number">{Math.round(infraScore * 100)}%</div>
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
    </div>
  );
};

