"use client";

import { Check, Mail, Minus } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { sponsorTiers } from "./conference";
import { Choices } from "./choices";
import { enquiryHref, sponsorBenefits } from "./page-content";

/** Compare partner tiers. The sample stage shows how prominent the logo would be. */
export function SponsorExplorer() {
  const [name, setName] = useState(sponsorTiers[0].name);
  const level = sponsorTiers.length - 1 - sponsorTiers.findIndex(tier => tier.name === name);
  return (
    <div className="tier-explorer">
      <Choices legend="Partner tier" name="tier" options={sponsorTiers.map(tier => tier.name)} value={name} onChange={setName} />
      <div className="tier-grid">
        <div className="stage-preview" data-tier={name.toLowerCase()} style={{ "--level": level } as CSSProperties} aria-hidden="true">
          <div className="stage-screen"><strong>APCON 2027</strong><span className="stage-logo">Your logo</span></div>
          <div className="stage-floor"><i /><i /><i /><i /><i /><i /><i /></div>
        </div>
        <div className="benefits">
          <h3>{name} partner</h3>
          <ul>
            {sponsorBenefits.map(({ name: benefit, from }) => {
              const included = level >= from;
              return <li key={benefit} data-on={included}>{included ? <Check size={18} aria-hidden="true" /> : <Minus size={18} aria-hidden="true" />}<span>{benefit}{!included && <span className="visually-hidden"> (not included)</span>}</span></li>;
            })}
          </ul>
          <a className="button button-gradient" href={enquiryHref("Sponsorship enquiry", [`We are interested in the ${name} partner tier. Please share the details.`, "", "Company: ", "Contact person: ", "Phone: "])}>
            <Mail size={18} aria-hidden="true" /> Enquire about {name}
          </a>
        </div>
      </div>
    </div>
  );
}
