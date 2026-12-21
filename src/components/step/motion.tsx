"use client";

import { useId, useState } from "react";
import { Plus } from "@phosphor-icons/react";

export function StepAccordion({ items, initial = -1 }: { items: string[][]; initial?: number }) {
  const [open, setOpen] = useState(initial);
  const id = useId();
  return <div className="st-list">
    {items.map(([title, body], i) => (
      <div key={title}>
        <h3><button aria-expanded={open === i} aria-controls={id+i} onClick={() => setOpen(open === i ? -1 : i)}>
          {title}<Plus />
        </button></h3>
        <div id={id+i} className="st-answer" aria-hidden={open !== i}><div><p>{body}</p></div></div>
      </div>
    ))}
  </div>;
}
