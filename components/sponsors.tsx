// import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import { organizer, sponsorTiers } from "./conference";
import { SectionHeading } from "./section-heading";

type Sponsor = (typeof sponsorTiers)[number]["sponsors"][number];

/**
 * One tier's logo boxes, empty for now, drifting sideways in an endless loop (CSS only). The row holds two identical halves,
 * each wide enough to fill the lane. Repeats are hidden from screen readers and with reduced motion.
 */
function LogoLane({ sponsors }: { sponsors: Sponsor[] }) {
  const half = sponsors.length * Math.ceil(6 / sponsors.length);
  return (
    <div className="logo-lane" aria-hidden="true">
      <ul style={{ "--cards": half } as CSSProperties}>
        {Array.from({ length: half * 2 }, (_, index) => (
          <li key={index} aria-hidden={index >= sponsors.length || undefined}>
            <span className="sponsor-logo" />
            {/* Logos and names are hidden for now. To restore them, uncomment the Image import, remove aria-hidden from .logo-lane,
                read { name, logo, width, height } from sponsors[index % sponsors.length], and replace the empty box with:
            <span className="sponsor-logo"><Image src={`/assets/partners/${logo}`} alt="" width={width} height={height} unoptimized /></span>
            {name} */}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Partner tiers. */
export function Sponsors() {
  return (
    <section className="section sponsors" id="sponsors" tabIndex={-1} aria-labelledby="sponsors-title">
      <div className="container">
        <SectionHeading id="sponsors-title" label="Partners & industry leaders" title={<>Our trade <span className="gradient-text">partners</span></>} text="The companies that supported APCON 2026. Partners for APCON 2027 will be listed here as each one is confirmed." />
        <div className="sponsor-tiers" data-stagger="">
          {sponsorTiers.map(({ name, role, sponsors }) => (
            <div key={name} className="sponsor-tier" data-tier={name.toLowerCase()}>
              <h3>{name}<span>{role}</span></h3>
              <LogoLane sponsors={sponsors} />
            </div>
          ))}
        </div>
        <div className="registration-foot" data-reveal="up">
          <p><strong>Exhibit at the Platinum Jubilee.</strong> Ask the secretariat about sponsorship and stalls.</p>
          <a className="button button-gradient" href={`mailto:${organizer.email}`}>Enquire about sponsorship <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
