import type { Metadata } from "next";
import { BedDouble, Compass, FileText, Handshake, HeartHandshake, IndianRupee, MapPin, Microscope, Newspaper } from "lucide-react";
import { conferenceCommittees, secretariat } from "../../../components/conference";
import { DeskFinder } from "../../../components/desk-finder";
import { MovingBackdrop } from "../../../components/moving-backdrop";
import { OfficeBearers } from "../../../components/office-bearers";
import { OrganizingPanels } from "../../../components/organizing-panels";
import { NextPages, PageBanner } from "../../../components/page-shell";
import { SectionHeading } from "../../../components/section-heading";

export const metadata: Metadata = { title: "Organizing Committee | APCON 2027", description: "The organizing committee, conference committees and IAPM office bearers for APCON 2027 in Agra." };

const committeeIcons = [Microscope, FileText, Newspaper, IndianRupee, HeartHandshake, MapPin, BedDouble, Compass, Handshake];

export default function CommitteePage() {
  return (
    <>
      <PageBanner page="Organizing Committee" title="Organizing Committee" lead={"The team in Agra preparing the 75th Annual Conference of IAPM and IAP-\u2060ID."} image="agra/agra-fort-print.webp"
        facts={[[secretariat.role, secretariat.name], ["Institution", secretariat.institution], ["Host college", "Sarojini Naidu Medical College, Agra"]]} />

      <section className="section on-dark has-backdrop" aria-labelledby="team-title">
        <MovingBackdrop />
        <div className="container">
          <SectionHeading id="team-title" label="Agra 2027" title="Meet the organizers" text="Choose a role to see what it covers. More names and portraits will follow." />
          <OrganizingPanels />
        </div>
      </section>

      <section className="section wash" aria-labelledby="committees-title">
        <div className="container">
          <SectionHeading id="committees-title" label="Behind the scenes" title={<>Nine committees, <span className="gradient-text">one conference</span></>} text="Each committee looks after one part of APCON 2027. Members will be listed as they are confirmed." />
          <ul className="committees" data-stagger="">
            {conferenceCommittees.map(({ name, text, members }, index) => {
              const Icon = committeeIcons[index];
              return (
                <li key={name} className="committee card" data-tilt="">
                  <span className="committee-icon"><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></span>
                  <h3>{name} <span>Committee</span></h3>
                  <p>{text}</p>
                  {members && <p className="committee-members">{members.join(", ")}</p>}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <OfficeBearers />

      <section className="section wash-flip" aria-labelledby="finder-title">
        <div className="container">
          <SectionHeading id="finder-title" label="Who to ask" title={<>What do you <span className="gradient-text">need help</span> with?</>} text="Pick a question and we will point you to the right desk." />
          <DeskFinder />
        </div>
      </section>

      <NextPages links={[{ href: "/programme", name: "Scientific Programme", text: "What they are planning" }, { href: "/contact", name: "Contact Us", text: "Speak to the organizers" }]} />
    </>
  );
}
