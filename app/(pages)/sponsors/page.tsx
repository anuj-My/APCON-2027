import type { Metadata } from "next";
import { partnerReasons } from "../../../components/page-content";
import { DraftNote, NextPages, PageBanner } from "../../../components/page-shell";
import { SectionHeading } from "../../../components/section-heading";
import { SponsorExplorer } from "../../../components/sponsor-explorer";
import { Sponsors } from "../../../components/sponsors";

export const metadata: Metadata = { title: "Sponsors & Partners | APCON 2027", description: "Partner tiers and exhibition opportunities at APCON 2027 in Agra." };

export default function SponsorsPage() {
  return (
    <>
      <PageBanner page="Sponsors & Partners" title="Sponsors & Partners" lead="Stand beside the pathology community as it celebrates its Platinum Jubilee." image="agra/yamuna-print.webp"
        facts={[["Partner tiers", "Five, from Associate to Diamond"], ["Exhibition", "During the conference"], ["Packages", "To be announced"]]}>
        <a className="button button-gold" href="#tiers">Compare tiers</a>
      </PageBanner>

      <section className="section wash" id="tiers" aria-labelledby="tiers-title">
        <div className="container">
          <SectionHeading id="tiers-title" label="Partner tiers" title={<>See your name <span className="gradient-text">in Agra</span></>} text="Choose a tier to compare what is included and how visible your logo could be." />
          <DraftNote>Benefits are proposals. Final packages and prices will come from the organizers.</DraftNote>
          <SponsorExplorer />
        </div>
      </section>

      <section className="section on-dark band" aria-labelledby="partner-title">
        <div className="container split">
          <SectionHeading id="partner-title" label="Why partner" title="Five days with the people who choose and use your work" />
          <ul className="reason-list" data-stagger="list">
            {partnerReasons.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
          </ul>
        </div>
      </section>
      <Sponsors />
      <NextPages links={[{ href: "/contact", name: "Contact Us", text: "Talk to the organizer" }, { href: "/about", name: "About APCON 2027", text: "Know the conference" }]} />
    </>
  );
}
