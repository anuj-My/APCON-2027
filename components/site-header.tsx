import { ConferenceMark, PartnerMarks } from "./brand";
import { MenuDialog } from "./conference-dialogs";
import { ArrowUpRight } from "lucide-react";
import { siteNavigation } from "./conference";

export function SiteHeader({ onContact = false }: { onContact?: boolean }) {
  return (
    <>
      <header className="site-header">
      <div className="container mast">
        <a href={onContact ? "/" : "#home"} aria-label="APCON 2027 home"><ConferenceMark /></a>
        <div className="conference-name">75th Annual Conference<br />of IAPM and IAP-ID</div>
        <PartnerMarks />
      </div>
      </header>
      <div className="site-nav-band"><div className="container header-inner">
        <nav className="site-nav" aria-label="Main navigation">
          {siteNavigation(onContact).map(({ name, href }) => <a aria-current={onContact && href === "/contact" ? "page" : undefined} href={href} key={href}>{name}</a>)}
        </nav>
        <MenuDialog onContact={onContact} />
        <a className="button button-gold" href={onContact ? "/#registration" : "#registration"}>Register now <ArrowUpRight size={17} aria-hidden="true" /></a>
      </div></div>
    </>
  );
}
