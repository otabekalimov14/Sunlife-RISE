import React, { useState } from "react";
import { Modal } from "../components/Modal";
import { Toast } from "../components/Toast";

type Advisor = {
  id: string;
  name: string;
  specialty: string;
  available: boolean;
  avatar: string;
};

const ADVISORS: Advisor[] = [
  { id: "1", name: "Sarah Chen", specialty: "First job & income planning", available: true, avatar: "SC" },
  { id: "2", name: "Marcus Williams", specialty: "Protection & stability", available: true, avatar: "MW" },
  { id: "3", name: "Priya Patel", specialty: "Career transitions", available: false, avatar: "PP" }
];

type Slot = {
  id: string;
  label: string;
  length: string;
};

const MOCK_SLOTS: Slot[] = [
  { id: "slot-1", label: "Today · 7:30 pm", length: "15 min" },
  { id: "slot-2", label: "Tomorrow · 12:15 pm", length: "10–15 min" },
  { id: "slot-3", label: "Friday · 6:00 pm", length: "15 min" }
];

export const Advisors: React.FC = () => {
  const [selectedAdvisor, setSelectedAdvisor] = useState<Advisor | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string | null>("slot-2");
  const [topic, setTopic] = useState("check-in");
  const [submitted, setSubmitted] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleBook = (advisor: Advisor) => {
    setSelectedAdvisor(advisor);
    setShowBookingModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setShowBookingModal(false);
    setShowToast(true);
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <>
      <div className="stack">
        <div className="card">
          <div className="prospr-header">
            <h2>Prospr Advisors</h2>
            <span className="prospr-badge">Free, on-demand, personalized guidance</span>
          </div>
          <p className="muted">
            Free 10–15 minute sessions with human advisors who understand your situation. No scripts, no hard sell. Just clarity and calm decisions. A Prospr advisor can walk you through coverage options, answer questions, or help you understand what you need—all at no cost.
          </p>
        </div>

        <div className="card">
          <h2>Available advisors</h2>
          <p className="muted">Book a 10-minute session with an advisor who specializes in your situation.</p>
          <div className="advisors-grid">
            {ADVISORS.map((advisor) => (
              <div key={advisor.id} className="advisor-card">
                <div className="advisor-card-header">
                  <div className="advisor-avatar-large">{advisor.avatar}</div>
                  <div>
                    <div className="advisor-name">{advisor.name}</div>
                    <div className="advisor-specialty">{advisor.specialty}</div>
                  </div>
                </div>
                <div className="advisor-card-footer">
                  {advisor.available ? (
                    <>
                      <span className="tag tag-ok">Available today</span>
                      <button
                        className="btn btn-primary"
                        onClick={() => handleBook(advisor)}
                        style={{ fontSize: "12px", padding: "6px 12px" }}
                      >
                        Book session
                      </button>
                    </>
                  ) : (
                    <span className="tag tag-soft">Available tomorrow</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {submitted && (
          <div className="card card-highlight">
            <h2>Session booked</h2>
            <p className="muted">
              Your {MOCK_SLOTS.find((s) => s.id === selectedSlot)?.label} session with{" "}
              <strong>{selectedAdvisor?.name}</strong> is confirmed. You'll receive a calendar invite shortly.
            </p>
            <ul className="advisor-points">
              <li>Your advisor will review your OS before the call</li>
              <li>Focus on "What should I actually do next?"</li>
              <li>No product pitches—just guidance</li>
            </ul>
          </div>
        )}

        <div className="card">
          <h2>What to expect</h2>
          <p className="muted">
            A Prospr advisor will review your OS beforehand, so you can spend the session on{" "}
            <strong>"What should I actually do next?"</strong> rather than reading numbers on a screen.
          </p>
          <ul className="advisor-points">
            <li>10–15 minutes, focused on your actual situation.</li>
            <li>Advisor is paid to give advice, not to push a specific product.</li>
            <li>
              If infrastructure changes make sense, they'll show you <strong>one or two</strong> simple options—not a menu.
            </li>
          </ul>
        </div>
      </div>

      <Modal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        title={`Book with ${selectedAdvisor?.name}`}
      >
        <form className="form" onSubmit={handleSubmit}>
          <label className="form-label">
            What would you like to cover?
            <select value={topic} onChange={(e) => setTopic(e.target.value)} className="select">
              <option value="check-in">10‑minute money check‑in</option>
              <option value="investing">Investing questions</option>
              <option value="infrastructure">Income & stability</option>
              <option value="career">Career change & benefits</option>
            </select>
          </label>

          <div className="slots">
            {MOCK_SLOTS.map((slot) => (
              <button
                key={slot.id}
                type="button"
                className={`slot ${slot.id === selectedSlot ? "slot--active" : ""}`}
                onClick={() => setSelectedSlot(slot.id)}
              >
                <span>{slot.label}</span>
                <span className="slot-length">{slot.length}</span>
              </button>
            ))}
          </div>

          <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
            <button type="submit" className="btn btn-primary">
              Confirm booking
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setShowBookingModal(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>

      {showToast && (
        <Toast
          message={`Session booked with ${selectedAdvisor?.name} for ${MOCK_SLOTS.find((s) => s.id === selectedSlot)?.label}`}
          onClose={() => setShowToast(false)}
        />
      )}
    </>
  );
};
