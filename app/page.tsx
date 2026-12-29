import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import {
  ArrowUpRight, Award, BookOpen, CalendarPlus, Car, FileText, FlaskConical, Plane, Play, Quote, TrainFront,
} from "lucide-react";
import {
  calendarFile, conference, delegateCategories, executiveCommittee, keyDates, programmeTracks, registrationWindows, stats, travel, venueFacts,
} from "../components/conference";
import { partners } from "../components/brand";
import { HeroStage } from "../components/hero-stage";
import { SiteHeader } from "../components/site-header";
import { JubileeMedallion } from "../components/jubilee-medallion";
import { AgraGallery } from "../components/agra-gallery";
import { ArchPortrait } from "../components/arch-portrait";
import { MovingBackdrop } from "../components/moving-backdrop";
import { OrganizingPanels } from "../components/organizing-panels";
import { SectionFilm } from "../components/section-film";
import { DelegateHub } from "../components/delegate-hub";
import { Diagnostics } from "../components/diagnostics";
import { SectionHeading } from "../components/section-heading";
import { Sponsors } from "../components/sponsors";
import { SupportDesks } from "../components/support-desks";
import "./home.css";
import "./committee.css";
import "./home-sections.css";

export const metadata: Metadata = {
  title: "APCON 2027 · Platinum Jubilee in Agra",
  description: "The 75th Annual Conference of IAPM and IAP-ID in Agra. Find programme, abstract and registration updates.",
};

const trackIcons = [BookOpen, FileText, FlaskConical, Award];
const travelIcons = [Plane, TrainFront, Car];
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default function HomePage() {
  return (
    <div className="home" id="home" tabIndex={-1}>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <HeroStage />
        <DelegateHub />

        {/* About and welcome */}
        <section className="section about" id="about" tabIndex={-1} aria-labelledby="about-title">
          <div className="container about-grid">
            <div className="about-media">
              <div className="about-photo" data-reveal="mask">
                <Image src="/assets/home-histology-slides.webp" width={1536} height={1024} sizes="(max-width: 600px) 100vw, 540px" alt="Overlapping glass slides with pink and violet tissue patterns" />
              </div>
              <div className="about-float card" data-reveal="zoom" style={delay(300)}>
                <span className="gold-text">75<sup>th</sup></span>
                <p>Annual conference<br />of IAPM and IAP-ID</p>
              </div>
            </div>
            <div>
              <SectionHeading id="about-title" label="Welcome to APCON 2027" title={<>Seventy-five years of <span className="gradient-text">pathology</span>, meeting in Agra</>} />
              <p className="lead" data-reveal="up" style={delay(100)}>Join us in celebrating a remarkable milestone in the field of pathology. APCON 2027 marks the 75th Platinum Jubilee of the Annual Conference of IAPM and IAP-ID.</p>
              <p className="about-body" data-reveal="up" style={delay(180)}>For a trainee presenting a first case or a colleague returning for the 75th edition, APCON is a place to compare observations, discuss diagnostic challenges and meet the people behind the research.</p>
              <p className="section-more" data-reveal="up"><Link className="text-link" href="/about">More about APCON 2027 <ArrowUpRight size={17} aria-hidden="true" /></Link></p>
              <figure className="welcome-note card card-gradient" data-reveal="up" style={delay(260)}>
                <Quote className="welcome-quote" size={30} aria-hidden="true" />
                <p className="welcome-text">The President’s message to delegates will appear here once it is supplied.</p>
                <figcaption><span className="avatar" aria-hidden="true">P</span><span><strong>Message from the President</strong>Name and portrait to be confirmed</span></figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Video messages */}
        <section className="section messages has-backdrop" id="messages" aria-labelledby="messages-title">
          <MovingBackdrop label="video messages" />
          <div className="container">
            <SectionHeading id="messages-title" label="Video messages" title="A word from the organizers" />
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

        {/* Key dates */}
        <section className="section dates" id="dates" aria-labelledby="dates-title">
          <div className="container">
            <SectionHeading id="dates-title" label="Important dates" title="Your Jubilee timeline" />
            <ol className="timeline" data-stagger="">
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

        <Diagnostics />

        {/* Registration */}
        <section className="section registration" id="registration" tabIndex={-1} aria-labelledby="registration-title">
          <div className="container">
            <SectionHeading id="registration-title" label="Delegate registration" title="Registration opens soon" text="Fees for each category will be announced with the registration window. Here is how the tiers will work." />
            <div className="tiers" data-stagger="">
              {registrationWindows.map(({ name, period, note, featured }) => (
                <article key={name} className={`tier card${featured ? " tier-featured" : ""}`} data-tilt="">
                  <h3>{name}</h3>
                  <p className="tier-period">{period}</p>
                  <p className="tier-price">Fee <span>TBA</span></p>
                  <p>{note}</p>
                  <ul>{delegateCategories.slice(0, 4).map(category => <li key={category}>{category}</li>)}</ul>
                </article>
              ))}
            </div>
            <div className="registration-foot" data-reveal="up">
              <div className="category-chips">{delegateCategories.map(category => <span className="chip" key={category}>{category}</span>)}</div>
              <Link className="button button-gradient" href="/registration">Plan your registration <ArrowUpRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>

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

        {/* Organizing committee */}
        <section className="section on-dark has-backdrop" id="committee" tabIndex={-1} aria-labelledby="committee-title">
          <MovingBackdrop label="organizing committee" />
          <div className="container">
            <SectionHeading id="committee-title" label="APCON 2027, Agra" title={<>Organizing <span className="gold-text">Committee</span></>} text="The team preparing the Jubilee conference. Names and portraits will be added once confirmed." />
            <OrganizingPanels />
            <p className="section-more" data-reveal="up"><Link className="button button-white" href="/committee">Meet the committees <ArrowUpRight size={18} aria-hidden="true" /></Link></p>
          </div>
        </section>

        {/* Executive committee */}
        <section className="section has-backdrop" id="executive-committee" tabIndex={-1} aria-labelledby="executive-title">
          <MovingBackdrop label="executive committee" />
          <div className="container">
            <SectionHeading id="executive-title" label="The association" title={<>Executive <span className="gold-text gold-text-deep">Committee</span></>} text="The office bearers and members who guide the association." />
            <ul className="executive-grid" data-stagger="">
              {executiveCommittee.map(({ role, name, photo }, index) => (
                <li key={index} className={`executive-card card${index === 0 ? " executive-lead" : ""}`} data-tilt="">
                  <ArchPortrait photo={photo} />
                  <div><strong>{role}</strong><p>{name ?? "To be announced"}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Sponsors />

        {/* Agra */}
        <section className="section agra" id="agra" tabIndex={-1} aria-labelledby="agra-title">
          <div className="container agra-head">
            <SectionHeading id="agra-title" label="Tours & sightseeing" title={<>Postcards from <span className="gradient-text">Agra</span></>} text="Six places to see around the conference, from the Taj Mahal to the wetlands of Bharatpur. Distances are from the venue." />
          </div>
          <div className="container"><AgraGallery /></div>
        </section>

        {/* Venue and travel */}
        <section className="venue" id="venue" aria-labelledby="venue-title">
          <Image className="venue-image" src="/assets/travel-railway-platform.webp" alt="" width={1600} height={800} sizes="100vw" />
          <SectionFilm src="/assets/travel-platform-loop.mp4" className="venue-image" label="travel background video" />
          <div className="container venue-grid">
            <div data-reveal="left">
              <p className="label">Venue & travel</p>
              <h2 id="venue-title">Getting to Agra</h2>
              <p className="venue-lead">{conference.venueStatus}: {conference.venue}, {conference.venueHost}. Agra is well connected by air, rail and expressway from Delhi and across India.</p>
              <a className="button button-white" href="/venue">
                Explore the venue <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
            <ul className="travel" data-stagger="">
              {travel.map(({ mode, text }, index) => {
                const Icon = travelIcons[index];
                return (
                  <li key={mode} className="travel-card">
                    <Icon size={22} aria-hidden="true" />
                    <div><h3>{mode}</h3><p>{text}</p></div>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="container">
            <dl className="venue-facts" data-stagger="">
              {venueFacts.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>
        </section>

        <SupportDesks />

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
