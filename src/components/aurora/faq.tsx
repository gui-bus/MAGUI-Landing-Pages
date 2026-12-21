"use client";

import { Plus } from "@phosphor-icons/react";
import { useState } from "react";

export function AuroraFaq({ questions }: { questions: string[][] }) {
  const [active, setActive] = useState<number | null>(null);

  return <div className="au-faq">
    {questions.map(([question, answer], index) => {
      const open = index === active;
      const id = `au-answer-${index}`;
      return <div key={question}>
        <h3>
          <button type="button" aria-expanded={open} aria-controls={id}
            onClick={() => setActive(open ? null : index)}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            {question}
            <Plus aria-hidden />
          </button>
        </h3>
        <div id={id} className="au-answer" aria-hidden={!open}>
          <div><p>{answer}</p></div>
        </div>
      </div>;
    })}
  </div>;
}
