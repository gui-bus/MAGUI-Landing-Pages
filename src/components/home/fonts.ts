import { Cormorant_Garamond, Manrope, Onest } from "next/font/google";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
});

export const homeFontClassName = `${manrope.variable} ${cormorant.variable} ${onest.variable}`;

export const homeFonts = {
  display: "var(--font-cormorant), Georgia, serif",
  text: "var(--font-manrope), sans-serif",
};
