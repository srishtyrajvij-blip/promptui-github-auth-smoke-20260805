import type { Metadata } from "next";
import { Archivo, Oswald } from "next/font/google";
import { Zap as _lr_Zap } from 'lucide-react';
import "./globals.css";
const Zap = _lr_Zap || (() => null);
const archivo = Archivo({
    variable: "--font-body",
    subsets: ["latin"],
});
const oswald = Oswald({
    variable: "--font-display",
    subsets: ["latin"],
});
export const metadata: Metadata = {
    title: {
        default: "MK AIR ID Cup 2026",
        template: "%s · MK AIR ID Cup 2026",
    },
    description: "The official public tournament experience for the 21st MK AIR Independence Cup in Milton Keynes.",
    metadataBase: new URL("https://mkairidcup.play-cricket.com"),
    openGraph: {
        title: "MK AIR ID Cup 2026",
        description: "The 21st MK AIR Independence Cup. Ten teams, three Milton Keynes grounds and one champion.",
        images: ["/media/id-cup-hero.jpeg"],
    },
    other: {
        "codex-preview": "development",
    },
    icons: { icon: "/favicon.svg" },
};
export default function RootLayout({ children }: Readonly<{
    children: React.ReactNode;
}>) {
    return (<html lang="en">
      <body data-promptui-id="promptui-app-layout-body-2" className={`${archivo.variable} ${oswald.variable}`}>
        {children}
        <a data-promptui-id="promptui-app-layout-a-3" className="promptui-watermark transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95" href="https://promptui.co?ref=badge" target="_blank" rel="noreferrer" aria-label="Built with PromptUI (opens in a new tab)">
          <Zap aria-hidden="true"/>
          <span>Built with <strong>PromptUI</strong></span>
        </a>
      </body>
    </html>);
}
