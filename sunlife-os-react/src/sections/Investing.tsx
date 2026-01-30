import React, { useState } from "react";
import { Modal } from "../components/Modal";
import { Toast } from "../components/Toast";
import { Markets } from "./Markets";

const riskDescriptions: Record<number, string> = {
  1: "Very steady. Mostly cash and bonds. Lower growth, smoother ride.",
  2: "Conservative mix. Designed to grow slowly while staying fairly calm.",
  3: "Balanced. A mix of stocks and bonds for long‑term growth.",
  4: "Growth focused. More stocks, more movement, higher expected return.",
  5: "Aggressive. Mostly stocks. Best suited for long timelines and steady nerves."
};

type AccountType = "tfsa" | "rrsp" | "fhsa";

export const Investing: React.FC = () => {
  const [risk, setRisk] = useState<number>(3);
  const [activeAccount, setActiveAccount] = useState<AccountType>("tfsa");
  const [showAutoInvestModal, setShowAutoInvestModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [investMode, setInvestMode] = useState<"managed" | "self-directed">("managed");
  const [activeView, setActiveView] = useState<"accounts" | "markets">("accounts");

  const accounts = {
    tfsa: { label: "TFSA", balance: 24300, description: "Tax‑free growth for flexible goals" },
    rrsp: { label: "RRSP", balance: 38900, description: "Designed for retirement" },
    fhsa: { label: "FHSA", balance: 9150, description: "First‑home savings account" }
  };

  const handleAutoInvest = () => {
    setShowAutoInvestModal(false);
    setToastMessage("Auto-investment settings saved");
    setShowToast(true);
  };

  if (activeView === "markets") {
    return <Markets />;
  }

  return (
    <>
      <div className="investing-view-toggle">
        <button
          className={`view-toggle ${activeView === "accounts" ? "view-toggle--active" : ""}`}
          onClick={() => setActiveView("accounts")}
        >
          Your accounts
        </button>
        <button
          className={`view-toggle ${activeView === "markets" ? "view-toggle--active" : ""}`}
          onClick={() => setActiveView("markets")}
        >
          Markets
        </button>
      </div>
      <div className="stack">
        <div className="card">
          <h2>Your accounts</h2>
          <p className="muted">
            These are the accounts most Canadians in their late 20s lean on to grow long‑term wealth.
          </p>
          <div className="account-tabs">
            {(["tfsa", "rrsp", "fhsa"] as AccountType[]).map((type) => (
              <button
                key={type}
                className={`account-tab ${activeAccount === type ? "account-tab--active" : ""}`}
                onClick={() => setActiveAccount(type)}
              >
                {accounts[type].label}
              </button>
            ))}
          </div>
          <div className="account-detail">
            <div className="account-balance-large">
              ${accounts[activeAccount].balance.toLocaleString("en-CA")}
            </div>
            <p className="muted">{accounts[activeAccount].description}</p>
          </div>
        </div>

        <div className="grid grid-2">
          <div className="card">
            <h2>How you invest</h2>
            <div className="invest-mode-toggle">
              <button
                className={`mode-toggle ${investMode === "managed" ? "mode-toggle--active" : ""}`}
                onClick={() => setInvestMode("managed")}
              >
                Managed
              </button>
              <button
                className={`mode-toggle ${investMode === "self-directed" ? "mode-toggle--active" : ""}`}
                onClick={() => setInvestMode("self-directed")}
              >
                Self‑directed
              </button>
            </div>
            <p className="muted small" style={{ marginTop: "10px" }}>
              {investMode === "managed"
                ? "A robo‑style portfolio that automatically rebalances and stays on target for you."
                : "For the part of your portfolio where you enjoy picking investments directly."}
            </p>
            <button
              className="btn btn-primary"
              style={{ marginTop: "12px" }}
              onClick={() => setShowAutoInvestModal(true)}
            >
              Set auto-invest
            </button>
          </div>

          <div className="card">
            <h2>Risk level</h2>
            <label className="slider-label">
              Comfort with ups and downs
              <input
                type="range"
                min={1}
                max={5}
                value={risk}
                onChange={(e) => setRisk(Number(e.target.value))}
                className="risk-slider"
              />
            </label>
            <div className="risk-scale">
              {[1, 2, 3, 4, 5].map((level) => (
                <span
                  key={level}
                  className={`risk-dot ${level === risk ? "risk-dot--active" : ""}`}
                >
                  {level}
                </span>
              ))}
            </div>
            <p className="muted">{riskDescriptions[risk]}</p>
          </div>
        </div>

        <div className="card">
          <h2>Auto‑contributions</h2>
          <p className="muted">
            Small, automatic moves keep things growing even when life is busy.
          </p>
          <div className="auto-grid">
            <div className="auto-row">
              <div>
                <strong>Weekly</strong>
                <p className="muted small">$75 to TFSA every Friday</p>
              </div>
              <span className="tag tag-soft">Active</span>
            </div>
            <div className="auto-row">
              <div>
                <strong>Bi‑weekly</strong>
                <p className="muted small">
                  4% of paycheque to RRSP from your employer payroll.
                </p>
              </div>
              <span className="tag tag-soft">Employer match</span>
            </div>
            <div className="auto-row">
              <div>
                <strong>Monthly</strong>
                <p className="muted small">
                  $150 to FHSA on the 1st, aimed at a future down payment.
                </p>
              </div>
              <span className="tag">Optional boost</span>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={showAutoInvestModal}
        onClose={() => setShowAutoInvestModal(false)}
        title="Set up auto-investment"
      >
        <div className="form">
          <label className="form-label">
            Account
            <select className="select" defaultValue={activeAccount}>
              <option value="tfsa">TFSA</option>
              <option value="rrsp">RRSP</option>
              <option value="fhsa">FHSA</option>
            </select>
          </label>
          <label className="form-label">
            Amount per contribution
            <input type="number" className="select" placeholder="e.g. 100" />
          </label>
          <label className="form-label">
            Frequency
            <select className="select">
              <option>Weekly</option>
              <option>Bi-weekly</option>
              <option>Monthly</option>
            </select>
          </label>
          <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
            <button className="btn btn-primary" onClick={handleAutoInvest}>
              Save settings
            </button>
            <button className="btn btn-outline" onClick={() => setShowAutoInvestModal(false)}>
              Cancel
            </button>
          </div>
        </div>
      </Modal>

      {showToast && (
        <Toast message={toastMessage} onClose={() => setShowToast(false)} />
      )}
    </>
  );
};
