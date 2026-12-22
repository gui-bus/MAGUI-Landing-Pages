import { Instrument_Serif, DM_Sans } from "next/font/google";

export const flowDisplay = Instrument_Serif({
  subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--fl-display",
});
export const flowText = DM_Sans({ subsets: ["latin"], variable: "--fl-body" });
