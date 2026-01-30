import React, { useState } from "react";
import { Toast } from "../components/Toast";

export const Contributions: React.FC = () => {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [tfsaAmount, setTfsaAmount] = useState(250);
  const [rrspAmount, setRrspAmount] = useState(200);
  const [fhsaAmount, setFhsaAmount] = useState(100);

  const handleOptimize = () => {
    setTfsaAmount(275);
    setRrspAmount(225);
    setFhsaAmount(100);
    setToastMessage("Optimization applied. Your contributions have been updated.");
    setShowToast(true);
  };

  const handleApplyMatch = () => {
    setRrspAmount(300);
    setToastMessage("RRSP contribution updated to capture full employer match");
    setShowToast(true);
  };

  return (
    <>
      <div className="grid grid-2">
        <div className="card">
          <h2>Where your next dollar goes</h2>
          <p className="muted">
            Based on your age, income, and current balances, here's a calm default for where most people your age put their <strong>next extra dollar</strong>.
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
          <button className="btn btn-primary" style={{ marginTop: "12px" }} onClick={handleOptimize}>
            Apply suggestion
          </button>
        </div>

        <div className="card">
          <h2>Employer match</h2>
          <p className="muted">
            Your employer matches <strong>3%</strong> of your salary into an RRSP. You're currently using <strong>2%</strong>.
          </p>
          <div className="stacked-bar" style={{ marginTop: "12px" }}>
            <span>Match used</span>
            <div className="stacked-bar-track">
              <div className="stacked-bar-fill rrsp" style={{ width: "67%" }} />
            </div>
            <span className="stacked-bar-value">2% of 3%</span>
          </div>
          <p className="muted small" style={{ marginTop: "8px" }}>
            Nudging this to the full 3% keeps things simple and uses the full match without changing your day‑to‑day spending much.
          </p>
          <button className="btn btn-outline" style={{ marginTop: "10px" }} onClick={handleApplyMatch}>
            Increase to full match
          </button>
        </div>

        <div className="card">
          <h2>Monthly contributions</h2>
          <p className="muted">Edit amounts to see how they affect your plan.</p>
          <div className="contrib-edit-grid">
            <div className="contrib-edit-item">
              <label className="form-label">
                TFSA
                <input
                  type="number"
                  className="select"
                  value={tfsaAmount}
                  onChange={(e) => setTfsaAmount(Number(e.target.value))}
                />
              </label>
            </div>
            <div className="contrib-edit-item">
              <label className="form-label">
                RRSP
                <input
                  type="number"
                  className="select"
                  value={rrspAmount}
                  onChange={(e) => setRrspAmount(Number(e.target.value))}
                />
              </label>
            </div>
            <div className="contrib-edit-item">
              <label className="form-label">
                FHSA
                <input
                  type="number"
                  className="select"
                  value={fhsaAmount}
                  onChange={(e) => setFhsaAmount(Number(e.target.value))}
                />
              </label>
            </div>
          </div>
          <p className="muted small" style={{ marginTop: "10px" }}>
            Total: ${(tfsaAmount + rrspAmount + fhsaAmount).toLocaleString("en-CA")}/month
          </p>
        </div>

        <div className="card">
          <h2>Monthly flow</h2>
          <p className="muted">A quick view of how your average month is currently allocated.</p>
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
            You're already doing the hard part: contributing regularly. A small tweak—like nudging RRSP to the full match or automating a $25 monthly FHSA boost—can quietly add up over the next decade.
          </p>
        </div>
      </div>

      {showToast && <Toast message={toastMessage} onClose={() => setShowToast(false)} />}
    </>
  );
};
