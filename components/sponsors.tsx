import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { sponsorTiers } from "./conference";
import { SectionHeading } from "./section-heading";

/** Tiers without confirmed sponsors show empty slots. */
export function Sponsors() {
  return (
    <section className="section sponsors" id="sponsors" tabIndex={-1} aria-labelledby="sponsors-title">
      <div className="container">
        <SectionHeading id="sponsors-title" label="Partners & industry leaders" title={<>Our trade <span className="gradient-text">partners</span></>} text="Sponsors and exhibitors will be listed here by tier as each partnership is confirmed." />
        <div className="sponsor-tiers" data-stagger="">
          {sponsorTiers.map(({ name, role, slots, sponsors }) => (
            <div key={name} className="sponsor-tier" data-tier={name.toLowerCase()}>
              <h3>{name}<span>{role}</span></h3>
              {sponsors.length ? (
                <ul>{sponsors.map(sponsor => <li key={sponsor.name} className="sponsor-logo"><Image src={`/assets/${sponsor.logo}`} alt={sponsor.name} width={220} height={90} /></li>)}</ul>
              ) : (
                <div className="sponsor-slots">
                  <p>To be announced</p>
                  {Array.from({ length: slots - 1 }, (_, index) => <span key={index} aria-hidden="true" />)}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="registration-foot" data-reveal="up">
          <p><strong>Exhibit at the Platinum Jubilee.</strong> Ask the secretariat about sponsorship and stalls.</p>
          <a className="button button-gradient" href="/contact">Enquire about sponsorship <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
