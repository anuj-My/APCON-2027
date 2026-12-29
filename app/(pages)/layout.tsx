import type { ReactNode } from "react";
import { SiteHeader } from "../../components/site-header";
import "../home.css";
import "../committee.css";
import "../home-sections.css";
import "./pages.css";

/** Shared frame for every page except the homepage and style guide. */
export default function PagesLayout({ children }: { children: ReactNode }) {
  return (
    <div className="inner">
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>{children}</main>
    </div>
  );
}
