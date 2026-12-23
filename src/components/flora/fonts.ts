import { Manrope, Onest } from "next/font/google";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const floraFontClassName = `${onest.variable} ${manrope.variable}`;

export const floraFonts = {
  "--garden-title": "var(--font-onest), sans-serif",
  "--garden-body": "var(--font-manrope), sans-serif",
} as const;
