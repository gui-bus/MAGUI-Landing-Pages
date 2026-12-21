import { DM_Sans, Instrument_Serif } from "next/font/google";

export const auroraDisplay = Instrument_Serif({
  subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--aurora-display",
});
export const auroraText = DM_Sans({ subsets: ["latin"], variable: "--aurora-text" });
