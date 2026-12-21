import { Bricolage_Grotesque, Onest } from "next/font/google";

export const caioDisplay = Bricolage_Grotesque({
  subsets: ["latin"], weight: ["600", "700"], variable: "--caio-display", display: "swap",
});
export const caioText = Onest({
  subsets: ["latin"], weight: ["400", "500", "600"], variable: "--caio-text", display: "swap",
});
