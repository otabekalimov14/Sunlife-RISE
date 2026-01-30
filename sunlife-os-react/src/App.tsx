import React, { useState } from "react";
import { Dashboard } from "./sections/Dashboard";
import { Investing } from "./sections/Investing";
import { Contributions } from "./sections/Contributions";
import { Infrastructure } from "./sections/Infrastructure";
import { Advisors } from "./sections/Advisors";
import { QA } from "./sections/QA";

type SectionId =
  | "dashboard"
  | "investing"
  | "contributions"
  | "infrastructure"
  | "prospr"
  | "qa";

const sections: { id: SectionId; label: string }[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "investing", label: "Investing" },
  { id: "contributions", label: "Contributions" },
  { id: "infrastructure", label: "Infrastructure" },
  { id: "prospr", label: "Prospr" },
  { id: "qa", label: "Q&A" }
];

export const App: React.FC = () => {
  const [current, setCurrent] = useState<SectionId>("dashboard");

  const renderSection = () => {
    switch (current) {
      case "dashboard":
        return <Dashboard />;
      case "investing":
        return <Investing />;
      case "contributions":
        return <Contributions />;
      case "infrastructure":
        return <Infrastructure />;
      case "prospr":
        return <Advisors />;
      case "qa":
        return <QA />;
      default:
        return null;
    }
  };

  const activeSection = sections.find((s) => s.id === current);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <img
            src="/sunlife-logo.png"
            alt="Sun Life"
            className="brand-logo-img"
          />
          <div className="brand-text">
            <div className="brand-name">Sun Life OS</div>
            <div className="brand-tagline">
              Everyday money and protection for Canadians 24–34
            </div>
          </div>
        </div>
        <nav className="nav">
          {sections.map((section) => (
            <button
              key={section.id}
              data-section={section.id}
              className={
                "nav-item" + (current === section.id ? " nav-item--active" : "")
              }
              onClick={() => setCurrent(section.id)}
            >
              {section.label}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div className="profile-pill">
            <div className="profile-avatar">JD</div>
            <div className="profile-meta">
              <span className="profile-name">Jordan Davis</span>
              <span className="profile-sub">Toronto, ON · Age 26</span>
            </div>
          </div>
        </div>
      </aside>
      <main className="main">
        <header className="topbar">
          <div>
            <h1>{activeSection?.label}</h1>
            <p>
              {current === "dashboard" &&
                "A calm overview of your money, habits, and stability."}
              {current === "investing" &&
                "Invest in a way that fits your timeline, income, and attention span."}
              {current === "contributions" &&
                "See where every dollar goes and how to make the next one count."}
              {current === "infrastructure" &&
                "Your financial stability: income protection, life coverage, and health benefits in one calm overview."}
              {current === "prospr" &&
                "On-demand guidance from human advisors—no pressure, just clarity."}
              {current === "qa" &&
                "Ask the questions you’d usually Google. Get plain‑English answers."}
            </p>
          </div>
          <div className="topbar-actions">
            <button
              className="btn btn-outline"
              onClick={() => setCurrent("contributions")}
            >
              Tune contributions
            </button>
            <button
              className="btn btn-primary"
              onClick={() => setCurrent("prospr")}
            >
              Book Prospr session
            </button>
          </div>
        </header>
        <section className="content">{renderSection()}</section>
      </main>
    </div>
  );
};

