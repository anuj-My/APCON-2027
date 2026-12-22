import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { themeVariables } from "./theme";
import { SiteFooter } from "../components/site-footer";
import "./globals.css";
import "./footer.css";

export const metadata: Metadata = {
  title: "APCON 2027",
  description: "APCON 2027, the Platinum Jubilee conference in Agra.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" style={themeVariables as CSSProperties}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body id="site-top">
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
