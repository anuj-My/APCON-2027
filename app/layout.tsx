import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { defaults, fontStylesheet, themeBootScript, themeCss } from "./theme";
import { SiteFooter } from "../components/site-footer";
import { ThemeLab } from "../components/theme-controls";
import { ScrollMotion } from "../components/scroll-motion";
import "./globals.css";
import "./header.css";
import "./shared.css";
import "./footer.css";

export const metadata: Metadata = {
  title: "APCON 2027",
  description: "APCON 2027, the Platinum Jubilee conference in Agra.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F8FD" },
    { media: "(prefers-color-scheme: dark)", color: "#060B20" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-palette={defaults.palette} data-type={defaults.type} data-mode={defaults.mode} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <style dangerouslySetInnerHTML={{ __html: themeCss() }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={fontStylesheet} />
      </head>
      <body id="site-top">
        {children}
        <SiteFooter />
        <ThemeLab />
        <ScrollMotion />
      </body>
    </html>
  );
}
