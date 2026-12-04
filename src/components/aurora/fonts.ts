import { Albert_Sans, Bodoni_Moda } from "next/font/google";

export const auroraDisplay = Bodoni_Moda({
  subsets: ["latin"], weight: ["400", "500"], display: "swap", variable: "--aurora-display",
});
export const auroraText = Albert_Sans({
  subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--aurora-text",
});
