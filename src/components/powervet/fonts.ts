import { Instrument_Serif, Onest } from "next/font/google";

export const powervetDisplay = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-powervet-display",
});

export const powervetText = Onest({
  subsets: ["latin"],
  variable: "--font-powervet-text",
});
