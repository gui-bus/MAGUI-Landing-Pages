"use client";

import { useId, useState } from "react";
import { motion } from "framer-motion";
import { useHavenReducedMotion } from "./motion-preference";

type Item = { title: string; text: string; number?: string };

export function HavenAccordion({ items, variant = "faq", initiallyOpen = null }: {
  items: Item[];
  variant?: "faq" | "visit";
  initiallyOpen?: number | null;
}) {
  const [active, setActive] = useState<number | null>(initiallyOpen);
  const reduced = useHavenReducedMotion();
  const id = useId();
  return (
    <div className={"hn-accordion hn-accordion-" + variant}>
      {items.map((item, index) => {
        const open = active === index;
        const triggerId = id + "-trigger-" + index;
        const panelId = id + "-panel-" + index;
        return (
          <div key={item.title} className="hn-accordion-item" data-open={open} data-hn-accordion-item>
            <h3><button type="button" id={triggerId} aria-label={item.number ? `${item.number} ${item.title}` : undefined} aria-expanded={open} aria-controls={panelId} onClick={() => setActive(open ? null : index)}>
              {item.number && <span className="hn-step-number">{item.number}</span>}
              <span className="hn-accordion-title">{item.title}</span>
              <span className="hn-accordion-icon" aria-hidden="true"><span /><span /></span>
            </button></h3>
            <motion.div id={panelId} role="region" aria-labelledby={triggerId} aria-hidden={!open} inert={!open} className="hn-accordion-content"
              initial={false} animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
              transition={{ height: { duration: reduced ? 0 : .52, ease: [.22, 1, .36, 1] }, opacity: { duration: reduced ? 0 : .28 } }}
              onAnimationComplete={() => window.dispatchEvent(new Event("haven:layout"))}>
              <div className="hn-accordion-answer"><p>{item.text}</p></div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
