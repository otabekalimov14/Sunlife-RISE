import React, { useState } from "react";
import { Modal } from "../components/Modal";
import { Toast } from "../components/Toast";
import { QuoteEstimator } from "../components/QuoteEstimator";

type CoverageType = "life" | "disability" | "critical" | "health" | "permanent";

type CoverageCard = {
  type: CoverageType;
  title: string;
  description: string;
  currentCoverage: string;
  suggestedRange: string;
  monthlyCostRange: string;
  whatItProtects: string[];
  status: "covered" | "partial" | "gap";
  dtcEligible: boolean;
};

const COVERAGE_CARDS: CoverageCard[] = [
  {
    type: "life",
    title: "Term life protection",
    description: "Financial support for loved ones if you're not around",
    currentCoverage: "$350k",
    suggestedRange: "$500k–$600k",
    monthlyCostRange: "$25–$45",
    whatItProtects: ["Mortgage and debts", "Living expenses for family", "Future goals like education"],
    status: "partial",
    dtcEligible: true
  },
  {
    type: "disability",
    title: "Income protection",
    description: "Monthly income if you can't work due to illness or injury",
    currentCoverage: "$3,000/month",
    suggestedRange: "$3,500–$4,200/month",
    monthlyCostRange: "$35–$60",
    whatItProtects: ["70% of take-home pay", "Essential expenses", "Continued investing"],
    status: "covered",
    dtcEligible: true
  },
  {
    type: "critical",
    title: "Critical illness",
    description: "Lump sum if you're diagnosed with a serious condition",
    currentCoverage: "Not covered",
    suggestedRange: "$50k–$100k",
    monthlyCostRange: "$20–$40",
    whatItProtects: ["Medical expenses", "Time off work", "Home modifications"],
    status: "gap",
    dtcEligible: false
  },
  {
    type: "health",
    title: "Health & dental",
    description: "Extended coverage beyond provincial health plans",
    currentCoverage: "Basic employer plan",
    suggestedRange: "Enhanced coverage available",
    monthlyCostRange: "$15–$30",
    whatItProtects: ["Prescription drugs", "Dental care", "Mental health support"],
    status: "partial",
    dtcEligible: true
  },
  {
    type: "permanent",
    title: "Permanent life insurance",
    description: "Lifelong coverage with cash value component",
    currentCoverage: "Not covered",
    suggestedRange: "Consider later (age 30+)",
    monthlyCostRange: "$100–$300",
    whatItProtects: ["Lifetime protection", "Cash value growth", "Estate planning"],
    status: "gap",
    dtcEligible: false
  }
];

const INSURANCE_PACKAGES = [
  {
    id: "early-career",
    name: "Early Career",
    description: "For professionals just starting out",
    coverage: ["$400k life protection", "$3,200/month income protection", "Basic health & dental"],
    monthlyCost: "$60–$90",
    whoItsFor: "First job, renting, building savings",
    dtcEligible: true
  },
  {
    id: "freelancer",
    name: "Freelancer / Contract",
    description: "For self-employed and contract workers",
    coverage: ["$300k life protection", "$2,500/month income protection", "Flexible health options"],
    monthlyCost: "$50–$80",
    whoItsFor: "No employer benefits, variable income",
    dtcEligible: false
  },
  {
    id: "new-renter",
    name: "New Renter",
    description: "For those who just moved out",
    coverage: ["$250k life protection", "$2,000/month income protection", "Renters insurance bundle"],
    monthlyCost: "$40–$65",
    whoItsFor: "First apartment, new financial independence",
    dtcEligible: true
  },
  {
    id: "growing",
    name: "Growing Responsibilities",
    description: "For those with dependents or major commitments",
    coverage: ["$600k life protection", "$4,500/month income protection", "Family health coverage"],
    monthlyCost: "$90–$140",
    whoItsFor: "Partner, kids, or significant financial obligations",
    dtcEligible: false
  }
];

export const Infrastructure: React.FC = () => {
  const [expandedCoverage, setExpandedCoverage] = useState<CoverageType | null>(null);
  const [showQuoteEstimator, setShowQuoteEstimator] = useState(false);
  const [selectedCoverage, setSelectedCoverage] = useState<CoverageType | null>(null);
  const [showPackageModal, setShowPackageModal] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [expandedEducation, setExpandedEducation] = useState<string | null>(null);
  const [showDTCFlow, setShowDTCFlow] = useState(false);
  const [showBeneficiariesModal, setShowBeneficiariesModal] = useState(false);

  const handleGetQuote = (type: CoverageType) => {
    setSelectedCoverage(type);
    setShowQuoteEstimator(true);
  };

  const handleDTCContinue = () => {
    setShowQuoteEstimator(false);
    setShowDTCFlow(true);
    setToastMessage("Opening online application...");
    setShowToast(true);
  };

  const handleProsprBook = () => {
    setShowQuoteEstimator(false);
    setToastMessage("Opening Prospr advisor booking...");
    setShowToast(true);
    setTimeout(() => {
      const prosprButton = document.querySelector('[data-section="prospr"]') as HTMLButtonElement;
      if (prosprButton) prosprButton.click();
    }, 500);
  };

  const handleExplorePackage = (pkgId: string) => {
    setSelectedPackage(pkgId);
    setShowPackageModal(true);
  };

  const handleRequestQuote = () => {
    setShowPackageModal(false);
    setToastMessage("Quote request sent. An advisor will contact you within 24 hours.");
    setShowToast(true);
  };

  const getStatusTag = (status: string) => {
    if (status === "covered") return "tag tag-ok";
    if (status === "partial") return "tag tag-light";
    return "tag tag-soft";
  };

  const getStatusLabel = (status: string) => {
    if (status === "covered") return "Well covered";
    if (status === "partial") return "Room to grow";
    return "Consider adding";
  };

  return (
    <>
      <div className="stack">
        {/* Insurance Overview Dashboard */}
        <div className="card card-highlight">
          <h2>Insurance overview</h2>
          <p className="muted">
            Your protection layer keeps your investing plan stable, even when life changes. Get quotes online or talk to a Prospr advisor—your choice.
          </p>
          <div className="infra-grid" style={{ marginTop: "16px" }}>
            <div className="infra-block">
              <h3>Active coverage</h3>
              <p className="infra-number">3 of 5</p>
              <p className="muted small">Life, income, and health are in place</p>
            </div>
            <div className="infra-block">
              <h3>Coverage gaps</h3>
              <p className="infra-number">2</p>
              <p className="muted small">Critical illness and permanent life</p>
            </div>
            <div className="infra-block">
              <h3>Next review</h3>
              <p className="infra-number">6 months</p>
              <p className="muted small">Annual check-in recommended</p>
            </div>
          </div>
        </div>

        {/* DTC vs Prospr Guidance */}
        <div className="card">
          <h2>How to get coverage</h2>
          <p className="muted">Sun Life offers two ways to get insurance—choose what works for you.</p>
          <div className="dtc-prospr-comparison">
            <div className="dtc-prospr-option">
              <div className="dtc-prospr-header">
                <h3>Get a quote online (DTC)</h3>
                <span className="tag tag-ok">Fast & simple</span>
              </div>
              <p className="muted small">
                For straightforward needs like term life or basic income protection. Get an estimate, apply online, and complete in about 15 minutes.
              </p>
              <ul className="dtc-prospr-features">
                <li>✓ Instant quote estimates</li>
                <li>✓ Online application</li>
                <li>✓ No phone calls required</li>
                <li>✓ Best for: Simple term life, basic income protection</li>
              </ul>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setSelectedCoverage("life");
                  setShowQuoteEstimator(true);
                }}
                style={{ marginTop: "12px" }}
              >
                Get a quote online
              </button>
            </div>
            <div className="dtc-prospr-option">
              <div className="dtc-prospr-header">
                <h3>Talk to a Prospr advisor</h3>
                <span className="tag tag-light">Free guidance</span>
              </div>
              <p className="muted small">
                Free, on-demand, personalized guidance. A Prospr advisor can walk you through options in 10 minutes—no pressure, just clarity.
              </p>
              <ul className="dtc-prospr-features">
                <li>✓ Free 10–15 minute sessions</li>
                <li>✓ Personalized recommendations</li>
                <li>✓ Help with complex situations</li>
                <li>✓ Best for: Guidance, complex needs, questions</li>
              </ul>
              <button
                className="btn btn-outline"
                onClick={() => {
                  setToastMessage("Opening Prospr advisor booking...");
                  setShowToast(true);
                  setTimeout(() => {
                    const prosprButton = document.querySelector('[data-section="prospr"]') as HTMLButtonElement;
                    if (prosprButton) prosprButton.click();
                  }, 500);
                }}
                style={{ marginTop: "12px" }}
              >
                Book a Prospr session
              </button>
            </div>
          </div>
        </div>

        {/* Coverage Types */}
        <div className="card">
          <h2>Your coverage</h2>
          <p className="muted">Expand any card to see details, get a quote, or talk to an advisor.</p>
          <div className="coverage-cards">
            {COVERAGE_CARDS.map((coverage) => (
              <div key={coverage.type} className="coverage-card">
                <div
                  className="coverage-card-header"
                  onClick={() => setExpandedCoverage(expandedCoverage === coverage.type ? null : coverage.type)}
                >
                  <div>
                    <h3>{coverage.title}</h3>
                    <p className="muted small">{coverage.description}</p>
                  </div>
                  <div className="coverage-card-status">
                    <span className={getStatusTag(coverage.status)}>{getStatusLabel(coverage.status)}</span>
                    {coverage.dtcEligible && <span className="tag tag-ok" style={{ fontSize: "10px", marginLeft: "6px" }}>DTC</span>}
                    <span className="coverage-toggle">{expandedCoverage === coverage.type ? "−" : "+"}</span>
                  </div>
                </div>
                {expandedCoverage === coverage.type && (
                  <div className="coverage-card-body">
                    <div className="coverage-details">
                      <div className="coverage-detail-row">
                        <span>Current coverage</span>
                        <strong>{coverage.currentCoverage}</strong>
                      </div>
                      <div className="coverage-detail-row">
                        <span>Suggested range</span>
                        <strong>{coverage.suggestedRange}</strong>
                      </div>
                      <div className="coverage-detail-row">
                        <span>Estimated monthly cost</span>
                        <strong>{coverage.monthlyCostRange}</strong>
                      </div>
                    </div>
                    <div className="coverage-protects">
                      <strong>What this protects:</strong>
                      <ul>
                        {coverage.whatItProtects.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="coverage-actions">
                      <button className="btn btn-outline" onClick={() => handleGetQuote(coverage.type)}>
                        Get a quote
                      </button>
                      {coverage.dtcEligible && (
                        <button
                          className="btn btn-primary"
                          onClick={() => {
                            setSelectedCoverage(coverage.type);
                            setShowQuoteEstimator(true);
                          }}
                        >
                          Continue online (DTC)
                        </button>
                      )}
                      <button
                        className="btn btn-outline"
                        onClick={() => {
                          setToastMessage("A Prospr advisor can walk you through this in 10 minutes");
                          setShowToast(true);
                          setTimeout(() => {
                            const prosprButton = document.querySelector('[data-section="prospr"]') as HTMLButtonElement;
                            if (prosprButton) prosprButton.click();
                          }, 1000);
                        }}
                      >
                        Talk to Prospr
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Permanent Life Insurance */}
        <div className="card">
          <h2>Permanent life insurance</h2>
          <p className="muted">
            Lifelong coverage with a cash value component. Relevant later, but worth understanding early.
          </p>
          <div className="permanent-life-explainer">
            <div className="permanent-life-grid">
              <div>
                <h3>What it is</h3>
                <p className="muted small">
                  Permanent life insurance (PAR or Universal Life) provides coverage for your entire life, not just a set term. It also builds cash value over time that you can access.
                </p>
              </div>
              <div>
                <h3>When it makes sense</h3>
                <p className="muted small">
                  Most people consider permanent life in their 30s or 40s when they have long-term estate planning needs or want to build cash value alongside protection.
                </p>
              </div>
              <div>
                <h3>For you right now</h3>
                <p className="muted small">
                  Term life is usually the better fit in your 20s. Permanent life is worth understanding, but you're not behind if you wait.
                </p>
              </div>
            </div>
            <button
              className="btn btn-outline"
              onClick={() => {
                setToastMessage("A Prospr advisor can explain permanent life options");
                setShowToast(true);
                setTimeout(() => {
                  const prosprButton = document.querySelector('[data-section="prospr"]') as HTMLButtonElement;
                  if (prosprButton) prosprButton.click();
                }, 1000);
              }}
              style={{ marginTop: "12px" }}
            >
              Learn more with Prospr
            </button>
          </div>
        </div>

        {/* Critical Illness Details */}
        <div className="card">
          <h2>Critical illness insurance</h2>
          <p className="muted">
            A lump-sum payout if you're diagnosed with a serious condition like cancer, heart attack, or stroke.
          </p>
          <div className="critical-illness-details">
            <div className="grid grid-2" style={{ marginTop: "12px" }}>
              <div>
                <strong>How it works</strong>
                <p className="muted small" style={{ marginTop: "4px" }}>
                  If you're diagnosed with a covered condition, you receive a tax-free lump sum (typically $25k–$250k). You can use it for anything—medical bills, time off work, home modifications, or just peace of mind.
                </p>
              </div>
              <div>
                <strong>Why it matters</strong>
                <p className="muted small" style={{ marginTop: "4px" }}>
                  Even with good health coverage, a serious diagnosis can mean time off work, travel for treatment, or unexpected expenses. Critical illness insurance provides a financial buffer.
                </p>
              </div>
            </div>
            <div style={{ marginTop: "16px", padding: "12px", background: "#f9fafb", borderRadius: "8px" }}>
              <strong>Your status:</strong> Not currently covered. Consider adding if you want extra protection beyond income protection.
            </div>
            <div className="coverage-actions" style={{ marginTop: "12px" }}>
              <button className="btn btn-outline" onClick={() => handleGetQuote("critical")}>
                Get a quote
              </button>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setToastMessage("A Prospr advisor can help you understand critical illness coverage");
                  setShowToast(true);
                  setTimeout(() => {
                    const prosprButton = document.querySelector('[data-section="prospr"]') as HTMLButtonElement;
                    if (prosprButton) prosprButton.click();
                  }, 1000);
                }}
              >
                Talk to Prospr
              </button>
            </div>
          </div>
        </div>

        {/* Group & Employer Benefits */}
        <div className="card">
          <h2>Group & employer benefits</h2>
          <p className="muted">
            What you already have through work, and where individual coverage fills the gaps.
          </p>
          <div className="group-benefits-overview">
            <div className="group-benefits-grid">
              <div className="group-benefit-item">
                <strong>Life insurance</strong>
                <p className="muted small">1× salary through employer</p>
                <span className="tag tag-ok">Covered</span>
              </div>
              <div className="group-benefit-item">
                <strong>Disability</strong>
                <p className="muted small">60% of salary, 90-day wait</p>
                <span className="tag tag-light">Partial</span>
              </div>
              <div className="group-benefit-item">
                <strong>Health & dental</strong>
                <p className="muted small">Basic plan, 80% coverage</p>
                <span className="tag tag-light">Basic</span>
              </div>
              <div className="group-benefit-item">
                <strong>Critical illness</strong>
                <p className="muted small">Not included</p>
                <span className="tag tag-soft">Gap</span>
              </div>
            </div>
            <p className="muted small" style={{ marginTop: "12px" }}>
              Sun Life coordinates your employer benefits with individual coverage, so you see the full picture in one place.
            </p>
          </div>
        </div>

        {/* Insurance Education */}
        <div className="card">
          <h2>Insurance basics</h2>
          <p className="muted">Plain-English explanations of how insurance works.</p>
          <div className="education-modules">
            {[
              {
                id: "term-vs-permanent",
                title: "Term vs permanent life insurance",
                content: "Term life covers you for a set period (10, 20, or 30 years) and is typically more affordable. Permanent life covers you for life and builds cash value, but costs more. Most people in their 20s start with term life and consider permanent later."
              },
              {
                id: "income-protection",
                title: "What income protection actually does",
                content: "If you can't work due to illness or injury, income protection replaces a portion of your monthly income (typically 60–70%). This keeps your bills paid and your investing plan on track, even when you're focused on recovery."
              },
              {
                id: "when-to-review",
                title: "When to review your coverage",
                content: "Most people review coverage after major life changes: a new job, buying a home, getting married, or having kids. Otherwise, an annual check-in is a good habit. You're not behind if you haven't reviewed recently—you're just being thoughtful."
              }
            ].map((module) => (
              <div key={module.id} className="education-module">
                <button
                  className="education-module-header"
                  onClick={() => setExpandedEducation(expandedEducation === module.id ? null : module.id)}
                >
                  <strong>{module.title}</strong>
                  <span>{expandedEducation === module.id ? "−" : "+"}</span>
                </button>
                {expandedEducation === module.id && (
                  <div className="education-module-content">
                    <p className="muted">{module.content}</p>
                    <button
                      className="btn btn-outline"
                      style={{ marginTop: "8px", fontSize: "12px", padding: "4px 10px" }}
                      onClick={() => {
                        setToastMessage("A Prospr advisor can answer your questions");
                        setShowToast(true);
                        setTimeout(() => {
                          const prosprButton = document.querySelector('[data-section="prospr"]') as HTMLButtonElement;
                          if (prosprButton) prosprButton.click();
                        }, 1000);
                      }}
                    >
                      Ask Prospr about this
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Insurance Packages */}
        <div className="card">
          <h2>Insurance packages</h2>
          <p className="muted">
            Bundled options designed for common life stages. Explore what's included—no commitment.
          </p>
          <div className="packages-grid">
            {INSURANCE_PACKAGES.map((pkg) => (
              <div key={pkg.id} className="package-card">
                <h3>{pkg.name}</h3>
                <p className="muted small">{pkg.description}</p>
                {pkg.dtcEligible && <span className="tag tag-ok" style={{ fontSize: "10px", marginTop: "4px", display: "inline-block" }}>Available online</span>}
                <div className="package-coverage">
                  <strong>Includes:</strong>
                  <ul>
                    {pkg.coverage.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="package-footer">
                  <div>
                    <div className="package-cost">{pkg.monthlyCost}/month</div>
                    <div className="muted small">{pkg.whoItsFor}</div>
                  </div>
                  <button
                    className="btn btn-outline"
                    onClick={() => handleExplorePackage(pkg.id)}
                    style={{ fontSize: "12px", padding: "6px 12px" }}
                  >
                    Explore
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Policy Review Checkpoints */}
        <div className="card">
          <h2>Policy review checkpoints</h2>
          <p className="muted">
            Soft reminders for when coverage reviews typically make sense—no urgency, just awareness.
          </p>
          <div className="review-checkpoints">
            <div className="checkpoint-item">
              <div className="checkpoint-icon">✓</div>
              <div>
                <strong>After a job change</strong>
                <p className="muted small">New employer benefits may change your coverage needs</p>
              </div>
            </div>
            <div className="checkpoint-item">
              <div className="checkpoint-icon">✓</div>
              <div>
                <strong>When buying a home</strong>
                <p className="muted small">Mortgage and new responsibilities may require more coverage</p>
              </div>
            </div>
            <div className="checkpoint-item">
              <div className="checkpoint-icon">—</div>
              <div>
                <strong>Annual check-in</strong>
                <p className="muted small">A quick review once a year keeps everything aligned</p>
              </div>
            </div>
            <div className="checkpoint-item">
              <div className="checkpoint-icon">—</div>
              <div>
                <strong>Major life changes</strong>
                <p className="muted small">Marriage, kids, or other significant shifts</p>
              </div>
            </div>
          </div>
        </div>

        {/* Insurance Timeline */}
        <div className="card">
          <h2>How coverage typically evolves</h2>
          <p className="muted">You're early in your journey—this is where most people your age are.</p>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker timeline-marker--past">20</div>
              <div className="timeline-content">
                <strong>Starting out</strong>
                <p className="muted small">Basic coverage, employer benefits</p>
              </div>
            </div>
            <div className="timeline-item timeline-item--current">
              <div className="timeline-marker timeline-marker--current">26</div>
              <div className="timeline-content">
                <strong>You are here</strong>
                <p className="muted small">Building individual coverage, locking in rates</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker">30</div>
              <div className="timeline-content">
                <strong>Growing responsibilities</strong>
                <p className="muted small">Increased coverage, family considerations</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker">35</div>
              <div className="timeline-content">
                <strong>Established</strong>
                <p className="muted small">Comprehensive coverage, regular reviews</p>
              </div>
            </div>
          </div>
        </div>

        {/* Beneficiaries & Estate Basics */}
        <div className="grid grid-2">
          <div className="card">
            <h2>Beneficiaries</h2>
            <p className="muted small">Who your coverage protects.</p>
            <ul className="infra-list" style={{ marginTop: "10px" }}>
              <li>
                <span>Primary beneficiary</span>
                <span className="tag tag-soft">Mom (50%)</span>
              </li>
              <li>
                <span>Secondary beneficiary</span>
                <span className="tag tag-soft">Sister (50%)</span>
              </li>
            </ul>
            <button
              className="btn btn-outline"
              onClick={() => setShowBeneficiariesModal(true)}
              style={{ marginTop: "12px", fontSize: "12px", padding: "6px 12px" }}
            >
              Update beneficiaries
            </button>
          </div>

          <div className="card">
            <h2>Policy documents</h2>
            <p className="muted small">All your coverage in one place.</p>
            <ul className="infra-list" style={{ marginTop: "10px" }}>
              <li>
                <span>Life Protection Policy</span>
                <button className="btn btn-outline" style={{ fontSize: "11px", padding: "4px 8px" }}>
                  View PDF
                </button>
              </li>
              <li>
                <span>Income Protection Policy</span>
                <button className="btn btn-outline" style={{ fontSize: "11px", padding: "4px 8px" }}>
                  View PDF
                </button>
              </li>
              <li>
                <span>Health & Dental Plan</span>
                <button className="btn btn-outline" style={{ fontSize: "11px", padding: "4px 8px" }}>
                  View details
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="card">
          <h2>Claims overview</h2>
          <p className="muted">
            If something happens, you don't have to remember policy names. Sun Life and Prospr can see this whole picture and help you use the right coverage in the right order.
          </p>
          <div className="claims-actions" style={{ marginTop: "12px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button className="btn btn-primary">Start a claim</button>
            <button className="btn btn-outline">View claim history</button>
            <button className="btn btn-outline">Contact support</button>
          </div>
        </div>
      </div>

      {/* Quote Estimator Modal */}
      <Modal
        isOpen={showQuoteEstimator && selectedCoverage !== null}
        onClose={() => {
          setShowQuoteEstimator(false);
          setSelectedCoverage(null);
        }}
        title="Get an estimated quote"
      >
        {selectedCoverage && (
          <QuoteEstimator
            coverageType={selectedCoverage as "life" | "disability" | "critical" | "health"}
            onClose={() => {
              setShowQuoteEstimator(false);
              setSelectedCoverage(null);
            }}
            onDTCContinue={handleDTCContinue}
            onProsprBook={handleProsprBook}
          />
        )}
      </Modal>

      {/* DTC Flow Modal */}
      <Modal
        isOpen={showDTCFlow}
        onClose={() => setShowDTCFlow(false)}
        title="Continue online application"
      >
        <div>
          <p className="muted">
            You're applying for {COVERAGE_CARDS.find((c) => c.type === selectedCoverage)?.title} through Sun Life's direct-to-consumer platform.
          </p>
          <div className="form" style={{ marginTop: "16px" }}>
            <label className="form-label">
              Full name
              <input type="text" className="select" placeholder="Jordan Davis" />
            </label>
            <label className="form-label">
              Email
              <input type="email" className="select" placeholder="jordan@example.com" />
            </label>
            <label className="form-label">
              Phone
              <input type="tel" className="select" placeholder="(416) 555-0123" />
            </label>
            <p className="muted small" style={{ marginTop: "12px" }}>
              You'll complete health questions and finalize coverage in the next steps. This typically takes 10–15 minutes.
            </p>
            <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setShowDTCFlow(false);
                  setToastMessage("Application started. Check your email for next steps.");
                  setShowToast(true);
                }}
              >
                Continue application
              </button>
              <button className="btn btn-outline" onClick={() => setShowDTCFlow(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      </Modal>

      {/* Package Modal */}
      <Modal
        isOpen={showPackageModal}
        onClose={() => setShowPackageModal(false)}
        title={INSURANCE_PACKAGES.find((p) => p.id === selectedPackage)?.name + " Package"}
      >
        <div>
          <p className="muted">
            {INSURANCE_PACKAGES.find((p) => p.id === selectedPackage)?.description}
          </p>
          <div style={{ marginTop: "16px" }}>
            <strong>What's included:</strong>
            <ul style={{ marginTop: "8px" }}>
              {INSURANCE_PACKAGES.find((p) => p.id === selectedPackage)?.coverage.map((item, i) => (
                <li key={i} style={{ marginTop: "4px" }}>{item}</li>
              ))}
            </ul>
          </div>
          <div style={{ marginTop: "16px", padding: "12px", background: "#f9fafb", borderRadius: "8px" }}>
            <strong>Monthly cost:</strong> {INSURANCE_PACKAGES.find((p) => p.id === selectedPackage)?.monthlyCost}
          </div>
          {INSURANCE_PACKAGES.find((p) => p.id === selectedPackage)?.dtcEligible && (
            <p className="muted small" style={{ marginTop: "12px" }}>
              This package is available online. You can get a quote and apply directly.
            </p>
          )}
          <div style={{ display: "flex", gap: "8px", marginTop: "16px", flexWrap: "wrap" }}>
            {INSURANCE_PACKAGES.find((p) => p.id === selectedPackage)?.dtcEligible && (
              <button
                className="btn btn-primary"
                onClick={() => {
                  setShowPackageModal(false);
                  setShowDTCFlow(true);
                }}
              >
                Get quote online
              </button>
            )}
            <button
              className="btn btn-outline"
              onClick={() => {
                setShowPackageModal(false);
                handleRequestQuote();
              }}
            >
              Talk to Prospr
            </button>
            <button className="btn btn-outline" onClick={() => setShowPackageModal(false)}>
              Close
            </button>
          </div>
        </div>
      </Modal>

      {/* Beneficiaries Modal */}
      <Modal
        isOpen={showBeneficiariesModal}
        onClose={() => setShowBeneficiariesModal(false)}
        title="Update beneficiaries"
      >
        <div className="form">
          <p className="muted small">
            Beneficiaries receive the payout from your life insurance if something happens to you.
          </p>
          <label className="form-label">
            Primary beneficiary
            <input type="text" className="select" placeholder="Full name" defaultValue="Mom" />
            <input type="number" className="select" placeholder="Percentage" defaultValue="50" style={{ marginTop: "8px" }} />
          </label>
          <label className="form-label">
            Secondary beneficiary
            <input type="text" className="select" placeholder="Full name" defaultValue="Sister" />
            <input type="number" className="select" placeholder="Percentage" defaultValue="50" style={{ marginTop: "8px" }} />
          </label>
          <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
            <button
              className="btn btn-primary"
              onClick={() => {
                setShowBeneficiariesModal(false);
                setToastMessage("Beneficiaries updated successfully");
                setShowToast(true);
              }}
            >
              Save changes
            </button>
            <button className="btn btn-outline" onClick={() => setShowBeneficiariesModal(false)}>
              Cancel
            </button>
          </div>
        </div>
      </Modal>

      {showToast && <Toast message={toastMessage} onClose={() => setShowToast(false)} />}
    </>
  );
};
