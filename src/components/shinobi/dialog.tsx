"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

function DialogContent({ children, onClose, labelledBy }: { children: ReactNode; onClose: () => void; labelledBy: string }) {
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  const reduced = useReducedMotion();
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("button,a[href]")?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close.current();
      if (event.key !== "Tab") return;
      const items = panel.current?.querySelectorAll<HTMLElement>("button,a[href]");
      if (!items?.length) return;
      const first = items[0]; const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", keydown);
    return () => { document.body.style.overflow = overflow; document.removeEventListener("keydown", keydown); previous?.focus(); };
  }, []);
  return <motion.div role="dialog" aria-modal="true" aria-labelledby={labelledBy}
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    transition={{ duration: reduced ? 0 : 0.25 }}
    className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-4 backdrop-blur-md">
    <button type="button" tabIndex={-1} aria-label="Fechar tabela nutricional" onClick={onClose} className="absolute inset-0 cursor-zoom-out" />
    <motion.div ref={panel} initial={{ y: reduced ? 0 : 14 }} animate={{ y: 0 }} exit={{ y: reduced ? 0 : 8 }}
      transition={{ duration: reduced ? 0 : 0.4, ease: [0.22,1,0.36,1] }} className="relative z-10 w-full max-w-5xl">
      {children}
    </motion.div>
  </motion.div>;
}

export function ShinobiDialog({ open, ...props }: { open: boolean; children: ReactNode; onClose: () => void; labelledBy: string }) {
  return <AnimatePresence>{open && <DialogContent {...props} />}</AnimatePresence>;
}
