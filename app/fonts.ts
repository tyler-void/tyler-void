import { Bodoni_Moda, Martian_Mono, JetBrains_Mono } from "next/font/google";

export const display = Bodoni_Moda({ subsets: ["latin"], axes: ["opsz"], variable: "--nn-display", display: "swap" });
export const map = Martian_Mono({ subsets: ["latin"], axes: ["wdth"], variable: "--nn-map", display: "swap" });
export const ui = JetBrains_Mono({ subsets: ["latin", "vietnamese"], style: ["normal", "italic"], variable: "--nn-ui", display: "swap" });
