import { DM_Sans, Outfit, Instrument_Serif } from "next/font/google";

export const arcoDisplay = Outfit({ subsets: ["latin"], variable: "--arco-display" });
export const arcoText = DM_Sans({ subsets: ["latin"], variable: "--arco-text" });
export const arcoAccent = Instrument_Serif({
  subsets: ["latin"], weight: "400", style: "italic", variable: "--arco-accent",
});
