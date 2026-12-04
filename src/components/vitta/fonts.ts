import { Bricolage_Grotesque, Manrope, Syncopate } from "next/font/google";

export const display = Bricolage_Grotesque({
  subsets: ["latin"], weight: ["400", "500", "600", "700", "800"],
  display: "swap", variable: "--vitta-display",
});
export const inter = Manrope({
  subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap",
});
export const syncopate = Syncopate({ subsets: ["latin"], weight: ["400", "700"], display: "swap" });
