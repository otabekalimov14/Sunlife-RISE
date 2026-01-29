import React, { useState } from "react";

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
  const [selectedSlot, setSelectedSlot] = useState<string | null>("slot-2");
  const [topic, setTopic] = useState("check-in");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="grid grid-2">
      <div className="card">
        <h2>Book a Prospr advisor</h2>
        <div className="prospr-badge">Prospr · human advice, backed by Sun Life</div>
        <p className="muted">
          Short, focused sessions with a human guide. No scripts, no hard sell.
          Just context and calm decisions.
        </p>
        <form className="form" onSubmit={handleSubmit}>
          <label className="form-label">
            What would you like to cover?
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="select"
            >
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
                className={
                  "slot" + (slot.id === selectedSlot ? " slot--active" : "")
                }
                onClick={() => setSelectedSlot(slot.id)}
              >
                <span>{slot.label}</span>
                <span className="slot-length">{slot.length}</span>
              </button>
            ))}
          </div>

          <button type="submit" className="btn btn-primary">
            Request this time
          </button>
        </form>
      </div>

      <div className="card">
        <h2>What to expect</h2>
        {!submitted ? (
          <p className="muted">
            A Prospr advisor will review your OS beforehand, so you can spend
            the session on{" "}
            <strong>“What should I actually do next?”</strong> rather than
            reading numbers on a screen.
          </p>
        ) : (
          <p className="muted">
            Request received. A Prospr advisor will confirm your{" "}
            <strong>
              {
                MOCK_SLOTS.find((s) => s.id === selectedSlot)?.label ??
                "next available"
              }
            </strong>{" "}
            {topic === "check-in" && "check‑in"}
            {topic === "investing" && "investing chat"}
            {topic === "infrastructure" && "income & stability session"}
            {topic === "career" && "career & benefits conversation"}
            {" "}within the next few hours.
          </p>
        )}
        <ul className="advisor-points">
          <li>10–15 minutes, focused on your actual situation.</li>
          <li>
            Advisor is paid to give advice, not to push a specific product.
          </li>
          <li>
            If infrastructure changes make sense, they’ll show you{" "}
            <strong>one or two</strong> simple options—not a menu.
          </li>
        </ul>
      </div>
    </div>
  );
};

