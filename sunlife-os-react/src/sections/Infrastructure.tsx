import React from "react";

export const Infrastructure: React.FC = () => {
  return (
    <div className="stack">
      <div className="card">
        <h2>Insurance overview</h2>
        <p className="muted">
          Sun Life insurance sits quietly under your plan to keep{" "}
          <strong>income, recovery time, and long‑term commitments</strong>{" "}
          more stable when life changes.
        </p>
        <div className="infra-grid">
          <div className="infra-block">
            <h3>Income continuity (disability)</h3>
            <p className="muted small">
              Roughly 70% of your take‑home pay is protected if a long‑term
              illness or injury makes it hard to work.
            </p>
            <p className="infra-number">70% of income</p>
            <p className="muted small">
              Many people your age sit between 60–75%. You’re right in the zone.
            </p>
          </div>
          <div className="infra-block">
            <h3>Short‑term buffer (health & benefits)</h3>
            <p className="muted small">
              Between savings, group benefits, and provincial coverage, you
              could cover about <strong>4–5 months</strong> of essential
              expenses.
            </p>
            <p className="infra-number">4‑5 months</p>
            <p className="muted small">
              Think of this as the runway that lets you make calm decisions.
            </p>
          </div>
          <div className="infra-block">
            <h3>Long‑term support (life coverage)</h3>
            <p className="muted small">
              A mix of existing coverage and savings support your family if you
              aren’t around in the long run.
            </p>
            <p className="infra-number">$400k–$550k</p>
            <p className="muted small">
              This is presented as a range, not a product. Details live with
              your advisor.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2>Coverage ranges</h2>
          <ul className="infra-list">
            <li>
              <span>Life protection range</span>
              <span className="tag tag-soft">$350k–$500k</span>
            </li>
            <li>
              <span>Disability income range</span>
              <span className="tag tag-soft">$2,800–$3,200 / month</span>
            </li>
            <li>
              <span>Health & recovery</span>
              <span className="tag tag-soft">Solid base</span>
            </li>
          </ul>
          <p className="muted small">
            All of this is designed to support your investing plan, not replace
            it. The goal is to keep contributions going, even when life zigs.
          </p>
        </div>

        <div className="card">
          <h2>Locking in at today’s rate</h2>
          <p className="muted">
            You’re in an age range where you can still{" "}
            <strong>lock in</strong> a lot of this insulation at today’s rates.
            That doesn’t mean buying everything now; it means setting the{" "}
            <strong>right floor</strong> while it’s affordable.
          </p>
          <p className="muted small">
            If you’d like, a Prospr advisor can translate these ranges into one
            or two simple pieces of infrastructure that sit quietly in the
            background.
          </p>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2>Life insurance details</h2>
          <p className="muted small">
            You currently have a **Sun Life term policy** plus basic coverage
            through work. Together, they’re designed to clear debts and support
            loved ones for several years.
          </p>
          <ul className="infra-list">
            <li>
              <span>Individual Sun Life coverage</span>
              <span className="tag tag-soft">$350k</span>
            </li>
            <li>
              <span>Employer life benefit</span>
              <span className="tag tag-soft">1× salary</span>
            </li>
            <li>
              <span>Suggested long‑term target</span>
              <span className="tag tag-soft">$500k–$600k</span>
            </li>
          </ul>
        </div>

        <div className="card">
          <h2>Disability & health</h2>
          <p className="muted small">
            Disability and health coverage focus on **income stability and
            recovery time**, so your investing plan can keep going in the
            background.
          </p>
          <ul className="infra-list">
            <li>
              <span>Sun Life disability benefit</span>
              <span className="tag tag-soft">$3,000 / month</span>
            </li>
            <li>
              <span>Waiting period</span>
              <span className="tag tag-soft">90 days</span>
            </li>
            <li>
              <span>Health extras</span>
              <span className="tag tag-soft">
                Mental health & physio top‑ups available
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="card">
        <h2>Claims & support</h2>
        <p className="muted">
          If something happens, you don’t have to remember policy names. Sun
          Life and Prospr can see this whole picture and help you use the right
          coverage in the right order.
        </p>
        <ul className="infra-list">
          <li>
            <span>Start a claim</span>
            <span className="tag tag-soft">Chat or phone, 7 days a week</span>
          </li>
          <li>
            <span>Share this view</span>
            <span className="tag tag-soft">
              With a partner or trusted contact
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
};

