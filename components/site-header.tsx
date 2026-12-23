import { ArrowUpRight } from "lucide-react";
import { ConferenceMark, PartnerMarks } from "./brand";
import { MenuDialog } from "./conference-dialogs";
import { siteNavigation } from "./conference";
import { ModeToggle } from "./theme-controls";

export function SiteHeader({ onContact = false }: { onContact?: boolean }) {
  return (
    <header className="site-header">
      <div className="header-shell">
        <a className="header-mark logo-badge" href={onContact ? "/" : "#home"} aria-label="APCON 2027 home">
          <ConferenceMark />
        </a>
        <p className="header-title">75th Annual Conference<span>of IAPM and IAP-ID</span></p>
        <nav className="site-nav" aria-label="Main navigation">
          {siteNavigation(onContact).map(({ name, href }) => (
            <a aria-current={onContact && href === "/contact" ? "page" : undefined} href={href} key={href}>{name}</a>
          ))}
        </nav>
        <div className="header-partners logo-badge"><PartnerMarks /></div>
        <ModeToggle />
        <a className="button button-gold header-cta" href={onContact ? "/#registration" : "#registration"}>
          Register <ArrowUpRight size={17} aria-hidden="true" />
        </a>
        <MenuDialog onContact={onContact} />
        <span className="header-progress" aria-hidden="true" />
      </div>
    </header>
  );
}
