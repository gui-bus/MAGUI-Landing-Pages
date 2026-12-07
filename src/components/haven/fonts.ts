import { Cormorant_Garamond, DM_Sans } from "next/font/google";

export const havenDisplay = Cormorant_Garamond({
  subsets: ["latin"], weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap", variable: "--font-haven-display",
});
export const havenText = DM_Sans({
  subsets: ["latin"], weight: ["400", "500", "600", "700"],
  display: "swap", variable: "--font-haven-text",
});
