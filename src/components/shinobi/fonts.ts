import { Anton, DM_Sans } from "next/font/google";

export const shinobiDisplay = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--sn-display",
});

export const shinobiText = DM_Sans({
  subsets: ["latin"],
  variable: "--sn-text",
});
