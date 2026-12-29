import { ArchPortrait } from "./arch-portrait";
import { officeBearers } from "./conference";
import { MovingBackdrop } from "./moving-backdrop";
import { SectionHeading } from "./section-heading";

/** The IAPM office bearers, shown on the homepage and the committee page. */
export function OfficeBearers() {
  return (
    <section className="section has-backdrop" id="office-bearers" tabIndex={-1} aria-labelledby="bearers-title">
      <MovingBackdrop />
      <div className="container">
        <SectionHeading id="bearers-title" label="The association" title={<>Office <span className="gold-text gold-text-deep">Bearers</span></>} text="The people who lead IAPM, the Indian Association of Pathologists and Microbiologists." />
        <ul className="bearers" data-stagger="">
          {officeBearers.map(({ role, name, photo }) => (
            <li key={role} className="bearer card" data-tilt="">
              <ArchPortrait photo={photo} />
              <div><strong>{name ?? "To be announced"}</strong><p>{role}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
