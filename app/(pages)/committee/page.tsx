import type { Metadata } from "next";
import { ArchPortrait } from "../../../components/arch-portrait";
import { executiveCommittee, secretariat } from "../../../components/conference";
import { DeskFinder } from "../../../components/desk-finder";
import { MovingBackdrop } from "../../../components/moving-backdrop";
import { OrganizingPanels } from "../../../components/organizing-panels";
import { NextPages, PageBanner } from "../../../components/page-shell";
import { SectionHeading } from "../../../components/section-heading";

export const metadata: Metadata = { title: "Organizing Committee | APCON 2027", description: "The organizing and executive committees of APCON 2027 in Agra." };

export default function CommitteePage() {
  return (
    <>
      <PageBanner page="Organizing Committee" title="Organizing Committee" lead={"The team in Agra preparing the 75th Annual Conference of IAPM and IAP-\u2060ID."} image="agra-fort-print.webp"
        facts={[[secretariat.role, secretariat.name], ["Department", "Pathology"], ["Institution", "Sarojini Naidu Medical College, Agra"]]} />

      <section className="section on-dark has-backdrop" aria-labelledby="team-title">
        <MovingBackdrop label="organizing committee" />
        <div className="container">
          <SectionHeading id="team-title" label="Agra 2027" title="Meet the organizers" text="Choose a role to see what it covers. More names and portraits will follow." />
          <OrganizingPanels />
        </div>
      </section>

      <section className="section wash" aria-labelledby="finder-title">
        <div className="container">
          <SectionHeading id="finder-title" label="Who to ask" title={<>What do you <span className="gradient-text">need help</span> with?</>} text="Pick a question and we will point you to the right desk." />
          <DeskFinder />
        </div>
      </section>

      <section className="section has-backdrop" aria-labelledby="executive-title">
        <MovingBackdrop label="executive committee" />
        <div className="container">
          <SectionHeading id="executive-title" label="The association" title="Executive Committee" text="The office bearers and members who guide the association." />
          <ul className="executive-grid" data-stagger="">
            {executiveCommittee.map(({ role, name, photo }, index) => (
              <li key={index} className={`executive-card card${index === 0 ? " executive-lead" : ""}`} data-tilt="">
                <ArchPortrait photo={photo} /><div><strong>{role}</strong><p>{name ?? "To be announced"}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <NextPages links={[{ href: "/programme", name: "Scientific Programme", text: "What they are planning" }, { href: "/contact", name: "Contact Us", text: "Speak to the organizers" }]} />
    </>
  );
}
