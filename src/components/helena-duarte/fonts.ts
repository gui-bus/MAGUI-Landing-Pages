import { Cormorant_Garamond, Manrope } from "next/font/google";

export const helenaDisplay = Cormorant_Garamond({
  subsets: ["latin"], weight: "500", style: ["normal", "italic"], display: "swap", variable: "--font-helena-display",
});

export const helenaText = Manrope({
  subsets: ["latin"], display: "swap", variable: "--font-helena-text",
});
