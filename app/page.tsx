import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowUpRight, Award, BookOpen, CalendarPlus, FileText, FlaskConical, Play, Quote,
} from "lucide-react";
import {
  calendarFile, conference, keyDates, programmeTracks, secretariat, secretariatMessage, stats, venueFacts, welcomeText,
} from "../components/conference";
import { partners } from "../components/brand";
import { HeroStage } from "../components/hero-stage";
import { SiteHeader } from "../components/site-header";
import { JubileeMedallion } from "../components/jubilee-medallion";
import { ArchPortrait } from "../components/arch-portrait";
import { AgraGallery } from "../components/agra-gallery";
import { MovingBackdrop } from "../components/moving-backdrop";
import { BearerList } from "../components/office-bearers";
// import { OfficeBearers } from "../components/office-bearers";
// import { OrganizingPanels } from "../components/organizing-panels";
import { Highlights } from "../components/highlights";
import { RegistrationFees } from "../components/registration-fees";
import { SectionHeading } from "../components/section-heading";
// import { Sponsors } from "../components/sponsors";
import "./home.css";
import "./committee.css";
import "./home-sections.css";

export const metadata: Metadata = {
  title: "APCON 2027 · Platinum Jubilee in Agra",
  description: "The 75th Annual Conference of IAPM and IAP-ID in Agra. Find programme, abstract and registration updates.",
};

const trackIcons = [BookOpen, FileText, FlaskConical, Award];
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default function HomePage() {
  return (
    <div className="home" id="home" tabIndex={-1}>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <HeroStage />

        {/* Message from the Organizing Secretary */}
        <section className="section message" id="message" tabIndex={-1} aria-labelledby="message-title">
          <div className="container message-grid">
            <div className="message-portrait" data-reveal="up">
              <ArchPortrait photo={secretariat.photo} sizes="340px" />
              <p><strong>{secretariat.name}</strong>{secretariat.position}, {secretariat.institution}</p>
            </div>
            <div>
              <SectionHeading id="message-title" label="Welcome to APCON 2027" title={<>Message from the <span className="gradient-text">Organizing Secretary</span></>} />
              <p className="lead" data-reveal="up" style={delay(100)}>{welcomeText}</p>
              <figure className="message-note card card-gradient" data-reveal="zoom" style={delay(180)}>
                <Quote size={30} aria-hidden="true" />
                {secretariatMessage.length > 0
                  ? <blockquote>{secretariatMessage.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</blockquote>
                  : <p>{secretariat.about}</p>}
                <figcaption>{secretariat.qualifications}</figcaption>
              </figure>
              <p className="section-more" data-reveal="up"><Link className="text-link" href="/about">More about APCON 2027 <ArrowUpRight size={17} aria-hidden="true" /></Link></p>
            </div>
          </div>
        </section>

        {/* Video messages */}
        <section className="section messages has-backdrop" id="messages" aria-labelledby="messages-title">
          <MovingBackdrop />
          <div className="container">
            <SectionHeading id="messages-title" label="Organizing Committee" title="Video messages" />
            <div className="films" data-stagger="">
              {["Organizing Chairperson", "Organizing Secretary"].map(role => (
                <article key={role} className="film-slot card">
                  <div className="film-screen"><span><Play size={26} aria-hidden="true" /></span></div>
                  <h3>{role}</h3>
                  <p>Video to be supplied</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Organizing committee */}
        <section className="section on-dark has-backdrop" id="committee" tabIndex={-1} aria-labelledby="committee-title">
          <MovingBackdrop />
          <div className="container">
            <SectionHeading id="committee-title" label="APCON 2027, Agra" title={<>Organizing <span className="gold-text">Committee</span></>} text="The people who lead IAPM, the Indian Association of Pathologists and Microbiologists." />
            <BearerList />
            {/* The four organizing roles, kept for later: <OrganizingPanels /> */}
            <p className="section-more" data-reveal="up"><Link className="button button-white" href="/committee">Meet the committees <ArrowUpRight size={18} aria-hidden="true" /></Link></p>
          </div>
        </section>

        {/* 3D jubilee and stats */}
        <section className="jubilee-band" aria-labelledby="jubilee-title">
          <div className="container jubilee-grid">
            <JubileeMedallion />
            <div>
              <SectionHeading id="jubilee-title" label="The Platinum Jubilee" title="A milestone edition" text={`${conference.theme}. Five days of science, fellowship and celebration.`} />
              <dl className="stats" data-stagger="">
                {stats.map(({ value, suffix, label, draft }) => (
                  <div key={label} className="stat">
                    <dt>{label}{draft && <sup aria-label="figure awaiting confirmation">*</sup>}</dt>
                    <dd><span data-count={value}>{value.toLocaleString("en-IN")}</span>{suffix}</dd>
                  </div>
                ))}
              </dl>
              <p className="stats-note" data-reveal="up">* Figures shown on the draft poster. Awaiting organizer confirmation.</p>
            </div>
          </div>
        </section>

        {/* Office Bearers, hidden for now because its people are shown under Organizing Committee. To restore it, also uncomment its import.
        <OfficeBearers />
        */}

        <Highlights />

        {/* Programme */}
        <section className="section programme" id="programme" tabIndex={-1} aria-labelledby="programme-title">
          <div className="container">
            <SectionHeading id="programme-title" label="For delegates" title={<>Plan your <span className="gradient-text">attendance</span></>} text="Everything you need to take part, published here as each part of the programme is confirmed." />
            <div className="bento" data-stagger="">
              {programmeTracks.map(({ id, href, title, text, tag }, index) => {
                const Icon = trackIcons[index];
                return (
                  <article key={id} id={id} tabIndex={-1} className="bento-card card" data-tilt="">
                    <span className="bento-icon"><Icon size={26} strokeWidth={1.7} aria-hidden="true" /></span>
                    <span className="chip">{tag}</span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <Link className="text-link" href={href}>Read more<span className="visually-hidden"> about {title}</span> <ArrowUpRight size={17} aria-hidden="true" /></Link>
                    <span className="bento-number" aria-hidden="true">0{index + 1}</span>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Venue */}
        <section className="section venue-intro" id="venue" tabIndex={-1} aria-labelledby="venue-title">
          <div className="container venue-split">
            <figure data-reveal="mask">
              <Image src="/assets/contact-sandstone-arcade.webp" width={1536} height={1024} sizes="(max-width: 1023px) 100vw, 600px" alt="A sandstone arcade with carved arches opening onto a garden" />
            </figure>
            <div>
              <SectionHeading id="venue-title" label="Conference venue" title={<>Meet us in <span className="gradient-text">Agra</span></>} />
              <p className="lead" data-reveal="up">The proposed venue is the {conference.venue}, at {conference.venueHost}.</p>
              <p className="venue-body" data-reveal="up" style={delay(100)}>Agra is well connected by air, rail and expressway from Delhi and across India. The Taj Mahal is about 6 km from the venue and Agra Fort is closer still, so there is time to see the city around the sessions.</p>
              <div className="venue-actions" data-reveal="up" style={delay(180)}>
                <Link className="button button-gradient" href="/venue">Explore the venue <ArrowUpRight size={18} aria-hidden="true" /></Link>
                <Link className="text-link" href="/venue#travel">How to get there</Link>
              </div>
            </div>
          </div>
          <div className="container">
            <dl className="venue-facts" data-stagger="">
              {venueFacts.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>
        </section>

        <RegistrationFees />

        {/* Host institutions */}
        <section className="section hosts" id="hosts" aria-labelledby="hosts-title">
          <div className="container">
            <SectionHeading id="hosts-title" label="Our hosts" title="The institutions behind the Jubilee" text="Organized by the associations and hosted in Agra." />
            <div className="institutions" data-stagger="">
              {partners.map(({ file, name, width, height }) => (
                <figure key={file} className="institution card" data-tilt="">
                  <div className="logo-badge"><Image src={`/assets/${file}.jpg`} alt="" width={width} height={height} unoptimized loading="lazy" /></div>
                  <figcaption><strong>{name}</strong></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Agra */}
        <section className="section agra" id="agra" tabIndex={-1} aria-labelledby="agra-title">
          <div className="container agra-head">
            <SectionHeading id="agra-title" label="Tours & sightseeing" title={<>Postcards from <span className="gradient-text">Agra</span></>} text="Six places to see around the conference, from the Taj Mahal to the wetlands of Bharatpur. Distances are from the venue." />
          </div>
          <div className="container"><AgraGallery /></div>
        </section>

        {/* Key dates */}
        <section className="section dates" id="dates" aria-labelledby="dates-title">
          <div className="container">
            <SectionHeading id="dates-title" label="Important dates" title="Your Jubilee timeline" />
            <ol className="timeline" data-stagger="list">
              {keyDates.map(({ label, date, status }, index) => (
                <li key={label} className="timeline-item">
                  <span className="timeline-dot" aria-hidden="true">{index + 1}</span>
                  <span className="chip">{status}</span>
                  <h3>{label}</h3>
                  <p>{date}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Our trade partners, hidden for now. To restore it, also uncomment its import.
        <Sponsors />
        */}

        {/* Save the date */}
        <section className="section save-date" id="save-date" aria-labelledby="save-title">
          <div className="container">
            <div className="save-card" data-reveal="zoom">
              <span className="save-glow" aria-hidden="true" />
              <p className="label">Save the date</p>
              <h2 id="save-title"><span className="gold-text">{conference.dates}</span></h2>
              <p>{conference.theme}, in Agra.</p>
              <div className="hero-actions">
                <a className="button button-gold" download="APCON-2027.ics" href={calendarFile()}><CalendarPlus size={18} aria-hidden="true" /> Add to calendar</a>
                <a className="button button-glass" href="/contact">Contact the secretariat</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
