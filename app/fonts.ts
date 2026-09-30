import { Bodoni_Moda, Martian_Mono } from "next/font/google";
import localFont from "next/font/local";

export const display = Bodoni_Moda({ subsets: ["latin"], axes: ["opsz"], variable: "--nn-display", display: "swap" });
export const map = Martian_Mono({ subsets: ["latin"], axes: ["wdth"], variable: "--nn-map", display: "swap" });

/* Self-hosted, full character set: Google's subsets drop → ↗ ●, which the kit sets in JetBrains Mono.
   Licence: app/fonts/OFL-JetBrainsMono.txt. */
export const ui = localFont({
  src: [
    { path: "./fonts/JetBrainsMono-Variable.woff2", style: "normal" },
    { path: "./fonts/JetBrainsMono-Italic-Variable.woff2", style: "italic" },
  ],
  weight: "100 800",
  variable: "--nn-ui",
  display: "swap",
  fallback: ["ui-monospace", "SF Mono", "Menlo", "Consolas", "monospace"],
  // No Arial-metric fallback face: if the woff2 fails, text drops straight to the monospace stack above.
  adjustFontFallback: false,
});
