import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ConferenceMark, PartnerMarks } from "./brand";
import { MenuDialog } from "./conference-dialogs";
import { SiteNav } from "./site-nav";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-shell">
        <Link className="header-mark logo-badge" href="/" aria-label="APCON 2027 home">
          <ConferenceMark />
        </Link>
        <p className="header-title">75<sup className="ordinal">th</sup> Annual Conference<span>of IAPM and IAP-ID</span></p>
        <div className="header-partners logo-badge"><PartnerMarks /></div>
        <Link className="button button-gold header-cta" href="/#registration">
          Register <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
        <MenuDialog />
        <SiteNav />
        <span className="header-progress" aria-hidden="true" />
      </div>
    </header>
  );
}
