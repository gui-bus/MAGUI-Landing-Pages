"use client";

import { type ReactNode, useState } from "react";

type PhotoProps = { title: string; caption: string; children: ReactNode };

export function AuroraPhoto({ title, caption, children }: PhotoProps) {
  const [open, setOpen] = useState(false);
  return (
    <button type="button" aria-expanded={open} aria-label={open ? `${title}. ${caption}` : title}
      onPointerEnter={event => { if (event.pointerType === "mouse") setOpen(true); }}
      onPointerLeave={event => { if (event.pointerType === "mouse") setOpen(false); }}
      onClick={() => setOpen(value => !value)}
      onBlur={() => setOpen(false)}
      onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
      {children}
      <span className="au-caption" aria-hidden={!open}>
        <svg viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 20Q75 -14 150 20T300 20T450 20T600 20V40H0Z" />
        </svg>
        <span>{title}</span>
        {caption}
      </span>
    </button>
  );
}
