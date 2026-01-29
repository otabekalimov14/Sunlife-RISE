// Simple SPA controller for Sunrise OS

const views = Array.from(document.querySelectorAll(".view"));
const navItems = Array.from(document.querySelectorAll(".nav-item"));
const viewTitle = document.getElementById("view-title");
const viewSubtitle = document.getElementById("view-subtitle");

const subtitles = {
  dashboard: "Grow your wealth and protect your future in one simple workspace.",
  invest: "See your accounts, goals, and how your investments are tracking.",
  insure: "Review your coverage and close any protection gaps.",
  plans: "A coordinated plan that blends investing and insurance.",
  quotes: "Get quick, no‑obligation quotes tailored to your situation.",
  consultations: "Book time with a real person—online or in person.",
  services: "Find in‑person locations and partner services that come with your plan.",
  profile: "Manage your personal details, security, and documents.",
};

function showView(viewId) {
  views.forEach((v) => v.classList.remove("visible"));
  const section = document.getElementById(`view-${viewId}`);
  if (section) {
    section.classList.add("visible");
  }

  navItems.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewId);
  });

  if (viewTitle) {
    viewTitle.textContent =
      viewId === "plans"
        ? "Plans & tools"
        : viewId.charAt(0).toUpperCase() + viewId.slice(1);
  }
  if (viewSubtitle && subtitles[viewId]) {
    viewSubtitle.textContent = subtitles[viewId];
  }
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-view]");
  if (!target) return;
  const viewId = target.getAttribute("data-view");
  if (viewId) {
    showView(viewId);
  }
});

// Insurance needs quick estimator
const needsForm = document.getElementById("needs-form");
const needsResult = document.getElementById("needs-result");

if (needsForm && needsResult) {
  needsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const income = Number(
      document.getElementById("income-input")?.value || 0
    );
    const dependants = Number(
      document.getElementById("dependants-input")?.value || 0
    );
    const debts = Number(document.getElementById("debts-input")?.value || 0);

    if (!income && !dependants && !debts) {
      needsResult.textContent =
        "Add at least one number to see a quick estimate.";
      return;
    }

    const incomeReplacement = income * 10;
    const dependantBuffer = dependants * income * 1.5;
    const suggested = Math.max(0, incomeReplacement + dependantBuffer + debts);

    const pretty = suggested.toLocaleString(undefined, {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });

    needsResult.textContent = `A rough rule of thumb suggests about ${pretty} of life insurance coverage to fully protect your income, dependants, and debts. An advisor can refine this for your exact situation.`;
  });
}

// Online quote estimator (simple mock logic)
const quoteForm = document.getElementById("quote-form");
const quoteResult = document.getElementById("quote-result");

if (quoteForm && quoteResult) {
  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const type = document.getElementById("quote-type")?.value || "life";
    const age = Number(document.getElementById("quote-age")?.value || 0);
    const smoker = document.getElementById("quote-smoker")?.value || "no";
    const coverage = Number(
      document.getElementById("quote-coverage")?.value || 0
    );

    if (!age || !coverage) {
      quoteResult.textContent =
        "Please enter your age and desired coverage to see an estimate.";
      return;
    }

    let baseRate = 0.0009; // life
    if (type === "disability") baseRate = 0.012;
    if (type === "critical") baseRate = 0.004;

    const ageFactor = 1 + Math.max(0, age - 30) * 0.02;
    const smokerFactor = smoker === "yes" ? 1.8 : 1;

    const monthly = ((coverage * baseRate) / 12) * ageFactor * smokerFactor;

    const low = monthly * 0.85;
    const high = monthly * 1.15;

    const formatMoney = (value) =>
      value.toLocaleString(undefined, {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      });

    quoteResult.textContent = `Based on your inputs, a typical monthly premium range might be between ${formatMoney(
      low
    )} and ${formatMoney(
      high
    )}. This is a ballpark estimate only; a licensed advisor will confirm final pricing.`;
  });
}

// Consultation booking mock handler
const consultForm = document.getElementById("consult-form");
const consultResult = document.getElementById("consult-result");

if (consultForm && consultResult) {
  consultForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const topic = document.getElementById("consult-topic")?.value || "plan";
    const type = document.getElementById("consult-type")?.value || "video";
    const date = document.getElementById("consult-date")?.value;
    const time = document.getElementById("consult-time")?.value || "morning";

    if (!date) {
      consultResult.textContent =
        "Choose a preferred date so we can match you with an advisor.";
      return;
    }

    const label = {
      plan: "plan review",
      invest: "investing questions",
      insure: "insurance & coverage",
      claims: "claims support",
    }[topic];

    const typeLabel = {
      video: "video call",
      phone: "phone call",
      inperson: "in‑person meeting",
    }[type];

    const timeLabel = {
      morning: "morning",
      afternoon: "afternoon",
      evening: "early evening",
    }[time];

    consultResult.textContent = `We’ve received your request for a ${typeLabel} about ${label} on ${date} in the ${timeLabel}. A Sunrise advisor will send you a confirmation and calendar invite shortly.`;
  });
}

