"use client";

import Image from "next/image";
import Link from "next/link";
import { createPortal } from "react-dom";
import type { RefObject } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { havenImages, havenNav } from "./data";
import { havenDisplay, havenText } from "./fonts";
import { HavenMotionToggle } from "./motion-toggle";
import { useHavenReducedMotion } from "./motion-preference";

export function HavenMobileMenu({ open, panelRef, onClose, onExitComplete }: {
  open: boolean;
  panelRef: RefObject<HTMLDivElement | null>;
  onClose: () => void;
  onExitComplete: () => void;
}) {
  const reduced = useHavenReducedMotion();
  const ease: [number, number, number, number] = [.22, 1, .36, 1];
  const panel: Variants = {
    closed: { clipPath: "inset(0% 0% 100% 0%)", transition: { duration: reduced ? 0 : .42, ease: [.65, 0, .35, 1], when: "afterChildren", staggerChildren: reduced ? 0 : .018, staggerDirection: -1 } },
    open: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: reduced ? 0 : .62, ease, delayChildren: reduced ? 0 : .1, staggerChildren: reduced ? 0 : .045 } },
  };
  const item: Variants = {
    closed: { y: -10, opacity: 0, transition: { duration: reduced ? 0 : .15, ease } },
    open: { y: 0, opacity: 1, transition: { duration: reduced ? 0 : .5, ease } },
  };
  const link: Variants = {
    closed: { y: -15, opacity: 0, transition: { duration: reduced ? 0 : .16, ease } },
    open: { y: 0, opacity: 1, transition: { duration: reduced ? 0 : .55, ease } },
  };
  const list: Variants = {
    closed: { transition: { staggerChildren: reduced ? 0 : .022, staggerDirection: -1 } },
    open: { transition: { delayChildren: reduced ? 0 : .05, staggerChildren: reduced ? 0 : .055 } },
  };

  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence onExitComplete={onExitComplete}>
      {open && <motion.div key="haven-menu-backdrop" className="hn-menu-backdrop" aria-hidden="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: reduced ? 0 : .45, delay: reduced ? 0 : .15 } }} transition={{ duration: reduced ? 0 : .35 }} />}
      {open && <motion.div key="haven-menu-panel" id="haven-mobile-menu" ref={panelRef} className={`${havenDisplay.variable} ${havenText.variable} hn-mobile-menu`} role="dialog" aria-modal="true" aria-label="Menu Haven" variants={panel} initial={reduced ? false : "closed"} animate="open" exit="closed">
        <motion.div className="hn-mobile-top" variants={item}>
          <Image src={havenImages.logoBlack} width={1038} height={355} sizes="145px" alt="Haven" />
          <button type="button" onClick={onClose} aria-label="Fechar menu">Fechar <span aria-hidden="true">×</span></button>
        </motion.div>
        <motion.nav aria-label="Navegação móvel" variants={list}>
          {havenNav.map(nav => <div className="hn-menu-link-mask" key={nav.href}><motion.div variants={link}><Link href={nav.href} onClick={onClose}>{nav.label}<span aria-hidden="true">↗</span></Link></motion.div></div>)}
        </motion.nav>
        <motion.div className="hn-menu-footer" variants={list}>
          <motion.div variants={item}><Link href="#conversar" className="hn-button" onClick={onClose}>Planejar meu atendimento <span aria-hidden="true">↗</span></Link></motion.div>
          <motion.div variants={item}><HavenMotionToggle /></motion.div>
        </motion.div>
      </motion.div>}
    </AnimatePresence>,
    document.body,
  );
}
