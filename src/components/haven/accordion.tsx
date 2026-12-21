"use client";

import { useId, useState } from "react";

type Item = { title: string; text: string };

export function HavenAccordion({ items }: { items: Item[] }) {
  const [active, setActive] = useState<number | null>(null);
  const id = useId();
  return (
    <div className="hn-accordion">
      {items.map(({ title, text }, index) => {
        const open = active === index;
        const panelId = id + "-panel-" + index;
        return (
          <div key={title} className="hn-accordion-item">
            <h3>
              <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setActive(open ? null : index)}>
                {title}
                <span className="hn-accordion-icon" aria-hidden="true"><span /><span /></span>
              </button>
            </h3>
            <div id={panelId} aria-hidden={!open} className="hn-accordion-content">
              <div><p className="hn-accordion-answer">{text}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
