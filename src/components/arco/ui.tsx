import { ArrowUpRight, Sparkle } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { ReactNode } from "react";
import { whatsapp } from "./data";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="arc-kicker"><Sparkle weight="fill" size={17} />{children}</span>;
}

export function Action({ children = "Agendar avaliação", message, href }: {
  children?: ReactNode; message?: string; href?: string;
}) {
  return <Link href={href ?? whatsapp(message)} className="arc-action"
    target={href ? undefined : "_blank"} rel={href ? undefined : "noreferrer"}>
    {children}<ArrowUpRight size={20} weight="bold" />
  </Link>;
}

export function Curve({ reverse = false }: { reverse?: boolean }) {
  return <svg viewBox="0 0 1440 120" className="arc-curve" preserveAspectRatio="none" aria-hidden="true">
    <path fill="currentColor" d={reverse
      ? "M0 115 C340 -14 1080 -14 1440 115V120H0Z"
      : "M0 2 Q720 206 1440 2V120H0Z"} />
  </svg>;
}

export function Contours() {
  return <svg className="arc-contours" viewBox="0 0 1200 500" fill="none" preserveAspectRatio="none" aria-hidden="true">
    {Array.from({length: 7}, (_,i) => (
      <path key={i} d={`M-50 ${55+i*35} C320 ${540-i*23} 820 ${570+i*12} 1250 ${95-i*22}`}
        stroke="currentColor" strokeWidth="1" pathLength="1" style={{ animationDelay: `${i * .09}s` }} />
    ))}
  </svg>;
}
