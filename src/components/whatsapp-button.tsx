"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { WhatsappLogoIcon } from "@phosphor-icons/react/ssr";

type WhatsappButtonProps = {
  phoneNumber: string;
  message: string;
};

export function buildWhatsappHref(phoneNumber: string, message: string) {
  const normalizedPhone = phoneNumber.replace(/\D/g, "");

  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}

export function WhatsappButton({ phoneNumber, message }: WhatsappButtonProps) {
  const pathname = usePathname();
  const [footerVisible, setFooterVisible] = useState(false);
  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      setFooterVisible(visible.size > 0);
    });
    document.querySelectorAll("[data-scroll-top-link]").forEach((link) => observer.observe(link));
    return () => observer.disconnect();
  }, [pathname]);
  return (
    <div
      data-whatsapp-float
      className="pointer-events-none [--footer-gap:5rem] md:[--footer-gap:7rem] fixed inset-x-0 bottom-[calc(12px+env(safe-area-inset-bottom))] z-70 mx-auto flex w-full max-w-440 justify-end px-3 transition-[bottom] duration-300 motion-reduce:transition-none md:bottom-7 md:px-7"
      style={footerVisible ? { bottom: "calc(var(--footer-gap) + env(safe-area-inset-bottom, 0px))" } : undefined}
    >
      <Link
        href={buildWhatsappHref(phoneNumber, message)}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar pelo WhatsApp"
        title="Falar pelo WhatsApp"
        className="group pointer-events-auto grid size-12 place-items-center rounded-full bg-[#25D366] text-[#25D366] shadow-[0_12px_32px_rgba(37,211,102,0.26)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(37,211,102,0.34)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-4 md:size-16"
      >
        <WhatsappLogoIcon
          size={40}
          weight="duotone"
          className="relative z-10 size-8 md:size-10 text-white transition-transform duration-300 group-hover:scale-105"
        />
      </Link>
    </div>
  );
}
