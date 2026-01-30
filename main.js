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
// Wealth trajectory chart
function drawGrowthChart() {
  const container = document.querySelector(".chart-placeholder");
  if (!container) return;

  // Create canvas with higher DPI for crisp rendering
  const dpr = window.devicePixelRatio || 1;
  const canvas = document.createElement("canvas");
  canvas.width = container.offsetWidth * dpr;
  canvas.height = 160 * dpr;
  canvas.style.width = container.offsetWidth + "px";
  canvas.style.height = "160px";
  container.innerHTML = "";
  container.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const width = container.offsetWidth;
  const height = 160;
  const padding = { top: 16, bottom: 28, left: 50, right: 20 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  // Chart data
  const currentAge = 35;
  const targetAge = 65;
  const currentWealth = 428500;
  const targetWealth = 1200000;

  // Generate smooth curve data
  const steps = 100;
  const points = [];
  for (let i = 0; i <= steps; i++) {
    const progress = i / steps;
    const curve = progress < 0.5
      ? 2 * progress * progress
      : -1 + (4 - 2 * progress) * progress; // smooth easing
    const value = currentWealth + (targetWealth - currentWealth) * curve;
    points.push({
      age: currentAge + (targetAge - currentAge) * progress,
      value: value,
      x: padding.left + (chartWidth / steps) * i,
      y: 0 // will calculate below
    });
  }

  const minValue = Math.min(...points.map(p => p.value)) * 0.95;
  const maxValue = Math.max(...points.map(p => p.value)) * 1.02;
  const valueRange = maxValue - minValue;

  // Calculate Y positions
  points.forEach(point => {
    const normalized = (point.value - minValue) / valueRange;
    point.y = padding.top + chartHeight - (normalized * chartHeight);
  });

  // Background
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  // Draw subtle grid
  ctx.strokeStyle = "#f0f1f5";
  ctx.lineWidth = 1;
  for (let i = 1; i < 4; i++) {
    const y = padding.top + (chartHeight / 4) * i;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();
  }

  // Draw gradient area under curve
  const gradient = ctx.createLinearGradient(0, padding.top, 0, padding.top + chartHeight);
  gradient.addColorStop(0, "rgba(16, 185, 129, 0.12)");
  gradient.addColorStop(0.5, "rgba(16, 185, 129, 0.06)");
  gradient.addColorStop(1, "rgba(16, 185, 129, 0)");

  ctx.beginPath();
  ctx.moveTo(points[0].x, padding.top + chartHeight);
  points.forEach((point, i) => {
    ctx.lineTo(point.x, point.y);
  });
  ctx.lineTo(points[points.length - 1].x, padding.top + chartHeight);
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.fill();

  // Draw chart line with antialiasing
  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 2.8;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }
  ctx.stroke();

  // Draw start marker
  const startPoint = points[0];
  ctx.fillStyle = "rgba(0, 58, 125, 0.06)";
  ctx.beginPath();
  ctx.arc(startPoint.x, startPoint.y, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#003a7d";
  ctx.beginPath();
  ctx.arc(startPoint.x, startPoint.y, 4, 0, Math.PI * 2);
  ctx.fill();

  // Draw end marker
  const endPoint = points[points.length - 1];
  ctx.fillStyle = "rgba(16, 185, 129, 0.1)";
  ctx.beginPath();
  ctx.arc(endPoint.x, endPoint.y, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#10b981";
  ctx.beginPath();
  ctx.arc(endPoint.x, endPoint.y, 4, 0, Math.PI * 2);
  ctx.fill();

  // Y-axis labels (left side)
  ctx.fillStyle = "#7a8193";
  ctx.font = "11px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";

  for (let i = 0; i <= 4; i++) {
    const value = minValue + (valueRange / 4) * (4 - i);
    const label = "$" + Math.round(value / 1000) + "K";
    const y = padding.top + (chartHeight / 4) * i;
    ctx.fillText(label, padding.left - 12, y);
  }

  // X-axis labels (bottom)
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  const labelInterval = Math.ceil(steps / 4);
  for (let i = 0; i <= steps; i += labelInterval) {
    if (i < points.length) {
      const point = points[i];
      const age = Math.round(point.age);
      ctx.fillText(age, point.x, padding.top + chartHeight + 10);
    }
  }

  // Responsive redraw
  if (!window.chartResizeTimer) {
    window.addEventListener("resize", () => {
      clearTimeout(window.chartResizeTimer);
      window.chartResizeTimer = setTimeout(drawGrowthChart, 200);
    });
  }
}

// Initialize chart
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", drawGrowthChart);
} else {
  drawGrowthChart();
}