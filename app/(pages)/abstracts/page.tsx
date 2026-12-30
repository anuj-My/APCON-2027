import type { Metadata } from "next";
import { AbstractDesk } from "../../../components/abstract-desk";
import { abstractLimit, abstractSteps, abstractThemes } from "../../../components/page-content";
import { DraftNote, NextPages, PageBanner, Steps } from "../../../components/page-shell";
import { SectionHeading } from "../../../components/section-heading";

export const metadata: Metadata = { title: "Abstract Submission | APCON 2027", description: "Prepare an abstract for APCON 2027 with draft guidelines and a live word count." };

export default function AbstractsPage() {
  return (
    <>
      <PageBanner page="Abstract Submission" title="Abstract Submission" lead="A case, a series or original research. If it taught you something, it can teach the room." image="photos/home-histology-slides.webp"
        facts={[["Status", "Call opens soon"], ["Deadline", "To be announced"], ["Suggested length", `Up to ${abstractLimit} words`]]}>
        <a className="button button-gold" href="#draft">Start a draft</a>
      </PageBanner>

      <section className="section" aria-labelledby="guide-title">
        <div className="container">
          <SectionHeading id="guide-title" label="Before you write" title={<>Four habits of a <span className="gradient-text">strong abstract</span></>} />
          <Steps items={abstractSteps} />
        </div>
      </section>

      <section className="section wash" id="draft" aria-labelledby="draft-title">
        <div className="container">
          <SectionHeading id="draft-title" label="Drafting desk" title="Write it here, submit it later" text="A quiet place to shape your abstract while you wait for the call to open." />
          <DraftNote>The formats and word limit are suggestions until the scientific committee publishes the official rules.</DraftNote>
          <AbstractDesk />
        </div>
      </section>

      <section className="section on-dark band" aria-labelledby="themes-title">
        <div className="container">
          <SectionHeading id="themes-title" label="Suggested topics" title="Where does your work belong?" text="Topic areas under consideration for oral and poster sessions." />
          <ul className="theme-cloud" data-stagger="list">{abstractThemes.map(theme => <li key={theme}>{theme}</li>)}</ul>
        </div>
      </section>
      <NextPages links={[{ href: "/programme", name: "Scientific Programme", text: "See where it fits" }, { href: "/registration", name: "Registration", text: "Presenters attend too" }]} />
    </>
  );
}
