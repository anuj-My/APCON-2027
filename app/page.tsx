import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowUpRight, Award, BookOpen, Building2, CalendarPlus, Check, FileText, FlaskConical, MapPin, Play, Quote, Route,
} from "lucide-react";
import {
  calendarFile, conference, keyDates, programmeTracks, secretariat, secretariatMessage, stats, university,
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
import { Sponsors } from "../components/sponsors";
import { VenueDetails, VenueDisclosure, VenueToggle } from "../components/venue-disclosure";
import { Ordinals } from "../components/ordinals";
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
              <p><strong>{secretariat.name}</strong><span>{secretariat.role}</span>{secretariat.position}, {secretariat.institution}</p>
            </div>
            <div>
              <SectionHeading id="message-title" label="Welcome to APCON 2027" title={<>Message from the <span className="gradient-text">Organizing Secretary</span></>} />
              <div className="message-body" data-reveal="up" style={delay(100)}>
                {secretariatMessage.map(paragraph => <p key={paragraph}>{paragraph.split("**").map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : <Ordinals key={index} text={part} />)}</p>)}
                <p>With warm regards,</p>
              </div>
              <div className="message-sign card card-gradient" data-reveal="up">
                <Quote size={30} aria-hidden="true" />
                <p><strong>{secretariat.name}</strong>{secretariat.role}, {conference.name}</p>
              </div>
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

        {/* Office bearers */}
        <section className="section on-dark has-backdrop" id="committee" tabIndex={-1} aria-labelledby="committee-title">
          <MovingBackdrop />
          <div className="container">
            <SectionHeading id="committee-title" label="APCON 2027, Agra" title={<>Office <span className="gold-text">Bearers</span></>} text="The people who lead IAPM, the Indian Association of Pathologists and Microbiologists." />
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
              <SectionHeading id="jubilee-title" label="The Platinum Jubilee" title="A milestone edition" text={`Theme: ${conference.theme}. Five days of science, fellowship and celebration.`} />
              <dl className="stats" data-stagger="">
                {stats.map(({ value, suffix, label, draft }) => (
                  <div key={label} className="stat">
                    <dt>{label}{draft && <sup aria-label="figure awaiting confirmation">*</sup>}</dt>
                    <dd><span data-count={value}>{value.toLocaleString("en-IN")}</span>{suffix === "th" ? <sup className="ordinal">th</sup> : suffix}</dd>
                  </div>
                ))}
              </dl>
              <p className="stats-note" data-reveal="up">* Expected figures. Awaiting organizer confirmation.</p>
            </div>
          </div>
        </section>

        {/* The separate Office Bearers section, hidden because the section above shows the same people. To restore it, also uncomment its import.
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
          <VenueDisclosure>
            <div className="container venue-split">
              <figure data-reveal="mask">
                <Image src="/assets/photos/ambedkar-university.webp" width={1280} height={853} sizes="(max-width: 1023px) 100vw, 600px" alt="The red brick building and arched entrance gate of Dr. Bhimrao Ambedkar University, Agra" />
              </figure>
              <div>
                <SectionHeading id="venue-title" label="Meet us in Agra" title={<>Conference <span className="gradient-text">venue</span></>} />
                <h3 className="venue-name" data-reveal="up">Dr. Bhimrao Ambedkar University, Agra</h3>
                <p className="lead venue-tagline" data-reveal="up">{university.tagline}</p>
                <p className="venue-former" data-reveal="up">{university.formerName}</p>
                <p className="venue-body" data-reveal="up" style={delay(100)}><Ordinals text={university.about} /></p>
                <p className="venue-body" data-reveal="up" style={delay(140)}><strong>{conference.venueStatus}:</strong> {conference.venue}</p>
                <div className="venue-actions" data-reveal="up" style={delay(180)}>
                  <VenueToggle />
                  <Link className="text-link" href="/venue#travel">How to get there</Link>
                </div>
              </div>
            </div>
            <VenueDetails>
              <div className="container venue-cards" data-stagger="">
                <div className="venue-card card">
                  <h3><Award size={22} aria-hidden="true" /> University highlights</h3>
                  <ul>{university.highlights.map(item => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}</ul>
                </div>
                <div className="venue-card card">
                  <h3><Building2 size={22} aria-hidden="true" /> Campus facilities</h3>
                  <ul>{university.facilities.map(item => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}</ul>
                </div>
                <div className="venue-card card">
                  <h3><Route size={22} aria-hidden="true" /> Convenient connectivity</h3>
                  <p className="venue-note">Approximate distances</p>
                  <dl>{university.distances.map(({ place, distance }) => <div key={place}><dt>{place}</dt><dd>{distance}</dd></div>)}</dl>
                  <address><MapPin size={20} aria-hidden="true" /><span><strong>Location</strong>{university.address}</span></address>
                </div>
              </div>
            </VenueDetails>
          </VenueDisclosure>
        </section>

        <RegistrationFees />

        {/* Host institutions */}
        <section className="section hosts" id="hosts" aria-labelledby="hosts-title">
          <div className="container">
            <SectionHeading id="hosts-title" label="Our hosts" title="The institutions behind the Jubilee" text="Organized by the associations and hosted in Agra." />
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
                  <p><Ordinals text={date} /></p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Sponsors />

        {/* Save the date */}
        <section className="section save-date" id="save-date" aria-labelledby="save-title">
          <div className="container">
            <div className="save-card" data-reveal="zoom">
              <span className="save-glow" aria-hidden="true" />
              <p className="label">Save the date</p>
              <h2 id="save-title"><span className="gold-text"><Ordinals text={conference.dates} /></span></h2>
              <p>Theme: {conference.theme}</p>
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
