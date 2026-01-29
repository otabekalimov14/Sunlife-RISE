import React, { useState } from "react";

const riskDescriptions: Record<number, string> = {
  1: "Very steady. Mostly cash and bonds. Lower growth, smoother ride.",
  2: "Conservative mix. Designed to grow slowly while staying fairly calm.",
  3: "Balanced. A mix of stocks and bonds for long‑term growth.",
  4: "Growth focused. More stocks, more movement, higher expected return.",
  5: "Aggressive. Mostly stocks. Best suited for long timelines and steady nerves."
};

export const Investing: React.FC = () => {
  const [risk, setRisk] = useState<number>(3);

  return (
    <div className="stack">
      <div className="card">
        <h2>Your accounts</h2>
        <p className="muted">
          These are the accounts most Canadians in their late 20s lean on to
          grow long‑term wealth.
        </p>
        <div className="accounts-grid">
          <div className="account-card">
            <div className="account-header">
              <span className="account-label">TFSA</span>
              <span className="account-balance">$24,300</span>
            </div>
            <p className="muted small">
              Tax‑free growth for flexible goals—travel, future home, or just
              options.
            </p>
          </div>
          <div className="account-card">
            <div className="account-header">
              <span className="account-label">RRSP</span>
              <span className="account-balance">$38,900</span>
            </div>
            <p className="muted small">
              Designed for retirement. Contributions often lower your tax bill.
            </p>
          </div>
          <div className="account-card">
            <div className="account-header">
              <span className="account-label">FHSA</span>
              <span className="account-balance">$9,150</span>
            </div>
            <p className="muted small">
              First‑home savings with combined RRSP + TFSA style advantages.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2>How you invest</h2>
          <div className="invest-mode">
            <div>
              <h3>Managed</h3>
              <p className="muted small">
                A robo‑style portfolio that automatically rebalances and stays
                on target for you.
              </p>
            </div>
            <span className="tag tag-primary">TFSA, RRSP</span>
          </div>
          <div className="invest-mode">
            <div>
              <h3>Self‑directed</h3>
              <p className="muted small">
                For the part of your portfolio where you enjoy picking
                investments directly.
              </p>
            </div>
            <span className="tag">Optional</span>
          </div>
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
            />
          </label>
          <div className="risk-scale">
            {[1, 2, 3, 4, 5].map((level) => (
              <span
                key={level}
                className={
                  "risk-dot" + (level === risk ? " risk-dot--active" : "")
                }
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
            <span className="tag tag-soft">Set</span>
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
  );
};

