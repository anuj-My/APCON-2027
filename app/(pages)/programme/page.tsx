import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Award, CalendarPlus } from "lucide-react";
import { calendarFile, conference } from "../../../components/conference";
import { Diagnostics } from "../../../components/diagnostics";
import { workshops } from "../../../components/page-content";
import { DraftNote, NextPages, PageBanner } from "../../../components/page-shell";
import { ProgrammeExplorer } from "../../../components/programme-explorer";
import { SectionHeading } from "../../../components/section-heading";

export const metadata: Metadata = { title: "Scientific Programme | APCON 2027", description: "An outline of the five days of APCON 2027: workshops, lectures, research sessions and Jubilee events." };

export default function ProgrammePage() {
  return (
    <>
      <PageBanner page="Scientific Programme" title="Scientific Programme" lead="Five days of cases, research and conversation, from hands-on workshops to the closing awards." image="photos/pathology-lab.webp"
        facts={[["Opens", "Wednesday, 1st December"], ["Closes", "Sunday, 5th December"], ["Theme", conference.theme]]}>
        <a className="button button-gold" download="APCON-2027.ics" href={calendarFile()}><CalendarPlus size={18} aria-hidden="true" /> Add to calendar</a>
        <Link className="text-link" href="/abstracts">Submit your work</Link>
      </PageBanner>

      <section className="section wash" aria-labelledby="days-title">
        <div className="container">
          <SectionHeading id="days-title" label="Day by day" title={<>Find <span className="gradient-text">your week</span></>} text="Choose a day, then filter by the kind of session you enjoy." />
          <DraftNote>This is a planning outline. The scientific committee will confirm sessions, speakers and times.</DraftNote>
          <ProgrammeExplorer />
        </div>
      </section>

      <section className="section on-dark band" id="workshops" aria-labelledby="workshops-title">
        <div className="container split">
          <SectionHeading id="workshops-title" label="Workshops & CME" title="Learn it at the bench" text="Topics under consideration for the pre-conference day. Seats and final topics will be announced." />
          <ul className="reason-list" data-stagger="list">
            {workshops.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
          </ul>
        </div>
      </section>

      <Diagnostics />

      <section className="section" id="awards" aria-labelledby="awards-title">
        <div className="container">
          <div className="callout" data-reveal="zoom">
            <Award size={44} strokeWidth={1.5} aria-hidden="true" />
            <div><h2 id="awards-title">Awards & orations</h2><p>Jubilee orations, young pathologist awards and poster prizes. Eligibility and nomination details will be posted here.</p></div>
            <Link className="button button-gradient" href="/abstracts">Prepare an abstract <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <NextPages links={[{ href: "/abstracts", name: "Abstract Submission", text: "Share your research" }, { href: "/registration", name: "Registration", text: "Plan your place" }]} />
    </>
  );
}
