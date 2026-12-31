import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { bootScript, defaults, fontStylesheet, themeCss } from "./theme";
import { SiteFooter } from "../components/site-footer";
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
  themeColor: "#FFFFFF",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-palette={defaults.palette} data-type={defaults.type} data-mode={defaults.mode} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <style dangerouslySetInnerHTML={{ __html: themeCss() }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={fontStylesheet} />
      </head>
      <body id="site-top">
        {children}
        <SiteFooter />
        <ScrollMotion />
      </body>
    </html>
  );
}
