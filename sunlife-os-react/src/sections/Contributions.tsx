import React from "react";

export const Contributions: React.FC = () => {
  return (
    <div className="grid grid-2">
      <div className="card">
        <h2>Where your next dollar goes</h2>
        <p className="muted">
          Based on your age, income, and current balances, here’s a calm default
          for where most people your age put their{" "}
          <strong>next extra dollar</strong>.
        </p>
        <ul className="contrib-list">
          <li>
            <span>1. Top up TFSA</span>
            <span className="tag tag-primary">First stop</span>
          </li>
          <li>
            <span>2. Capture RRSP match</span>
            <span className="tag tag-soft">Free boost</span>
          </li>
          <li>
            <span>3. Build FHSA</span>
            <span className="tag">If home is on the horizon</span>
          </li>
        </ul>
      </div>

      <div className="card">
        <h2>Employer match (mock)</h2>
        <p className="muted">
          Your employer matches <strong>3%</strong> of your salary into an RRSP.
          You’re currently using <strong>2%</strong>.
        </p>
        <div className="stacked-bar">
          <span>Match used</span>
          <div className="stacked-bar-track">
            <div className="stacked-bar-fill rrsp" style={{ width: "67%" }} />
          </div>
          <span className="stacked-bar-value">2% of 3%</span>
        </div>
        <p className="muted small">
          Nudging this to the full 3% keeps things simple and uses the full
          match without changing your day‑to‑day spending much.
        </p>
      </div>

      <div className="card">
        <h2>Monthly flow</h2>
        <p className="muted">
          A quick view of how your average month is currently allocated.
        </p>
        <div className="flow-grid">
          <div className="flow-item">
            <span className="flow-label">Essentials</span>
            <span className="flow-value">55%</span>
          </div>
          <div className="flow-item">
            <span className="flow-label">Wants</span>
            <span className="flow-value">20%</span>
          </div>
          <div className="flow-item">
            <span className="flow-label">Investing</span>
            <span className="flow-value">18%</span>
          </div>
          <div className="flow-item">
            <span className="flow-label">Safety fund</span>
            <span className="flow-value">7%</span>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Gentle optimization</h2>
        <p className="muted">
          You’re already doing the hard part: contributing regularly. A small
          tweak—like nudging RRSP to the full match or automating a $25 monthly
          FHSA boost—can quietly add up over the next decade.
        </p>
      </div>
    </div>
  );
};

