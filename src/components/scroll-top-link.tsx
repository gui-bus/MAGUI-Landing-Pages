"use client";

import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";
import Link from "next/link";

type ScrollTopLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  children: ReactNode;
  targetId?: string;
};

export function ScrollTopLink({
  children,
  onClick,
  targetId = "inicio",
  ...props
}: ScrollTopLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);

    if (event.defaultPrevented) {
      return;
    }

    event.preventDefault();

    const target = document.getElementById(targetId);
    const nextUrl = `${window.location.pathname}${window.location.search}`;
    const behavior = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

    window.history.replaceState(null, "", nextUrl);

    if (targetId === "inicio") {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY;

      window.scrollTo({ top, behavior });
      return;
    }

    window.scrollTo({ top: 0, behavior });
  }

  return (
    <Link href={`#${targetId}`} onClick={handleClick} {...props} data-scroll-top-link>
      {children}
    </Link>
  );
}
