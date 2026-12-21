import { ArrowLineUpRightIcon, NotebookIcon } from "@phosphor-icons/react/ssr";
import { whatsapp } from "./data";
import Link from "next/link";

type ButtonLabelProps = {
  children: string;
  hover?: string;
};

export function ButtonLabel({ children, hover = children }: ButtonLabelProps) {
  return (
    <span className="lc-label">
      <span className="sr-only">{children}</span>
      {[children, hover].map((label, layer) => (
        <span key={layer} aria-hidden="true">
          {label.split(" ").map((word, index) => (
            <span key={index} className="lc-word">
              <span style={{ transitionDelay: index * 32 + "ms" }}>{word}</span>
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export function CTA({
  children,
  hover,
  href,
  light = false,
}: {
  hover: string;
  children: string;
  href: string;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      className={
        light
          ? "group inline-flex items-center  justify-center gap-3 bg-white hover:bg-[#ffd8df] px-7 py-5 text-sm font-semibold text-[#2b1714] transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0094C8] focus-visible:ring-offset-2"
          : "group inline-flex items-center justify-center gap-3 bg-[#2b1714] hover:bg-[#843044] px-7 py-5 text-sm font-semibold text-white transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0094C8] focus-visible:ring-offset-2"
      }
    >
      <ButtonLabel hover={hover}>{children}</ButtonLabel>
      <NotebookIcon size={20} aria-hidden="true" weight="duotone" />
    </Link>
  );
}

export function WhatsAppCTA({
  children,
  hover,
  light = false,
  className,
}: ButtonLabelProps & {
  light?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={whatsapp}
      className={`${className} ${
        light
          ? "group inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#138549] px-7 py-5 text-sm font-semibold text-white shadow-[0_18px_48px_rgba(37,211,102,0.22)] transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0094C8] focus-visible:ring-offset-2"
          : "group inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#138549] px-7 py-5 text-sm font-semibold text-white transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0094C8] focus-visible:ring-offset-2"
      }`}
      target="_blank"
      rel="noopener noreferrer"
    >
      <ButtonLabel hover={hover}>{children}</ButtonLabel>
      <ArrowLineUpRightIcon
        size={20}
        aria-hidden="true"
        className="lc-arrow-up"
      />
    </Link>
  );
}
