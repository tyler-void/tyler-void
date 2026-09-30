import type { Metadata } from "next";
import { display, map, ui } from "./fonts";
import { LEAD } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tyler-void.dev"),
  title: { default: "Tyler — full-stack & cloud engineer", template: "%s — Tyler" },
  description: LEAD,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="night" suppressHydrationWarning className={`${display.variable} ${map.variable} ${ui.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html:
          "try{var t=localStorage.getItem('nn-theme')||(matchMedia('(prefers-color-scheme: light)').matches?'paper':'night');document.documentElement.dataset.theme=t}catch(e){}" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
