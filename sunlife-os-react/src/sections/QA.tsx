import React, { useState } from "react";

type QAItem = {
  id: number;
  question: string;
  answer: string;
};

const STARTER_QA: QAItem[] = [
  {
    id: 1,
    question: "Should I max my TFSA before putting more into RRSP?",
    answer:
      "There isn’t a one‑size‑fits‑all rule. Many people in their 20s start by filling TFSA first because withdrawals are flexible. If your income is already high and you’re being taxed at a steep rate, nudging RRSP at the same time can make sense. A simple rule: if you’re expecting your income to be higher later, TFSA often gets the first boost."
  },
  {
    id: 2,
    question: "How much of my paycheque should go to investing right now?",
    answer:
      "If your essentials are covered and high‑interest debt is under control, 10–15% of take‑home pay into long‑term accounts is a solid target for many 24–34‑year‑olds. If that feels like too much today, starting with any consistent amount—like 3–5%—still builds the habit and can be increased over time."
  }
];

export const QA: React.FC = () => {
  const [items, setItems] = useState<QAItem[]>(STARTER_QA);
  const [draft, setDraft] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;

    const mockAnswer =
      "Here’s a calm, non‑salesy take: it depends on your income, debt, and how steady your cash flow feels. This OS can help you map that out, and a Prospr advisor can layer in the details. For now, aim for a move that’s small enough to feel boring, but big enough to notice a year from now.";

    setItems((prev) => [
      {
        id: prev.length + 1,
        question: trimmed,
        answer: mockAnswer
      },
      ...prev
    ]);
    setDraft("");
  };

  return (
    <div className="stack">
      <div className="card">
        <h2>Ask anything, anonymously</h2>
        <p className="muted">
          The kinds of questions you’d normally type into a search bar—now in
          one place, answered in plain English.
        </p>
        <form className="form" onSubmit={handleSubmit}>
          <label className="form-label">
            Your question
            <textarea
              className="textarea"
              rows={3}
              placeholder="For example: “If I got laid off, how long could I keep my contributions going?”"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
          </label>
          <button type="submit" className="btn btn-primary">
            Get a calm explanation
          </button>
        </form>
      </div>

      <div className="card">
        <h2>Recent questions</h2>
        <ul className="qa-list">
          {items.map((item) => (
            <li key={item.id} className="qa-item">
              <p className="qa-question">{item.question}</p>
              <p className="qa-answer">{item.answer}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

