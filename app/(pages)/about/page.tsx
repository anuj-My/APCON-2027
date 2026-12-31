import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { partners } from "../../../components/brand";
import { conference, host } from "../../../components/conference";
import { JubileeMedallion } from "../../../components/jubilee-medallion";
import { reasons } from "../../../components/page-content";
import { NextPages, PageBanner } from "../../../components/page-shell";
import { SectionHeading } from "../../../components/section-heading";
import { SlideLens } from "../../../components/slide-lens";

export const metadata: Metadata = { title: "About | APCON 2027", description: "The 75th Platinum Jubilee Annual Conference of IAPM and IAP-ID, in Agra from 1st to 5th December 2027." };

export default function AboutPage() {
  return (
    <>
      <PageBanner page="About" title="About APCON 2027" lead={`Theme: ${conference.theme}`} image="agra/agra-inlay-print.webp"
        facts={[["Dates", conference.dates], [conference.venueStatus, conference.venue], ["Organized by", host.department + ", SNMC Agra"]]}>
        <Link className="button button-gold" href="/registration">Plan your registration <ArrowUpRight size={18} aria-hidden="true" /></Link>
        <Link className="text-link" href="/programme">See the programme</Link>
      </PageBanner>

      <section className="jubilee-band" aria-labelledby="milestone">
        <div className="container jubilee-grid">
          <JubileeMedallion />
          <div>
            <SectionHeading id="milestone" label="75th Platinum Jubilee" title="A remarkable milestone in pathology" />
            <div className="prose" data-reveal="up">
              <p>Join us in celebrating a remarkable milestone in the field of pathology. APCON 2027 marks the 75<sup className="ordinal">th</sup> Platinum Jubilee of the Annual Conference of IAPM and <span className="nowrap">IAP-ID</span>.</p>
              <p>For five days, Agra becomes a meeting place for people who read tissue, cells and molecules for a living, and for those just learning how.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section wash" aria-labelledby="lens-title">
        <div className="container">
          <SectionHeading id="lens-title" label="Look closer" title={<>Every diagnosis starts with a <span className="gradient-text">careful look</span></>} text="Move the lens across the slide, or follow the three stops a pathologist might make." />
          <SlideLens />
        </div>
      </section>

      <section className="section" aria-labelledby="reasons-title">
        <div className="container split">
          <SectionHeading id="reasons-title" label="Why attend" title="Come with a question. Leave with colleagues." />
          <ul className="reason-list" data-stagger="list">
            {reasons.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="section hosts" aria-labelledby="hosts-title">
        <div className="container">
          <SectionHeading id="hosts-title" label="Our hosts" title="The institutions behind the Jubilee" text={`Organized by the ${host.department}, ${host.institution}.`} />
          <div className="institutions" data-stagger="">
            {partners.map(({ file, name, width, height }) => (
              <figure key={file} className="institution card" data-tilt="">
                <div className="logo-badge"><Image src={`/assets/logos/${file}.jpg`} alt="" width={width} height={height} unoptimized loading="lazy" /></div>
                <figcaption><strong>{name}</strong></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <NextPages links={[{ href: "/committee", name: "Organizing Committee", text: "Who is behind it" }, { href: "/programme", name: "Scientific Programme", text: "What happens each day" }]} />
    </>
  );
}
