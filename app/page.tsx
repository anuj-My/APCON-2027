import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { conference } from "../components/conference";
import { ConferenceLinks } from "../components/conference-links";
import { HeroVideo } from "../components/hero-video";
import { HomeMotion } from "../components/home-motion";
import { JubileeEmblem } from "../components/jubilee-emblem";
import { SiteHeader } from "../components/site-header";
import { ConferenceSlider } from "../components/conference-slider";
import { MicroscopeExhibit } from "../components/microscope-exhibit";
import { AgraPostcards } from "../components/agra-postcards";
import { JubileeDateCard, PresentersNotebook } from "../components/delegate-features";
import "./home.css";

export const metadata: Metadata = {
  title: "APCON 2027 · Platinum Jubilee in Agra",
  description: "The 75th Annual Conference of IAPM and IAP-ID in Agra. Find programme, abstract and registration updates.",
};

const information = [
  {
    id: "programme",
    name: "Scientific programme",
    text: "The session schedule and speaker list will be published here once the scientific committee confirms the programme.",
  },
  {
    id: "abstracts",
    name: "Abstract submissions",
    text: "Submission dates, presentation formats and instructions for authors will be posted here when the call for abstracts opens.",
  },
  {
    id: "registration",
    name: "Registration",
    text: "Registration is yet to open. Delegate categories, fees and booking details will be published here.",
  },
];

export default function HomePage() {
  return (
    <div className="home" id="home" tabIndex={-1}>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <section className="event-hero" aria-labelledby="conference-name">
          <HeroVideo />
          <div className="container">
            <div className="hero-copy">
              <p className="label">Platinum Jubilee</p>
              <h1 id="conference-name">{conference.name}</h1>
              <p className="conference-title">{conference.title}</p>
              <div className="event-meta">
                <span><CalendarDays aria-hidden="true" size={19} />{conference.dates} <small>({conference.dateStatus})</small></span>
                <span><MapPin aria-hidden="true" size={19} />{conference.city}</span>
              </div>
              <div className="hero-actions">
                <a className="button button-gold" href="#delegates">Delegate information <ArrowDown size={18} aria-hidden="true" /></a>
                <a className="hero-link" href="#about">About APCON</a>
              </div>
            </div>
          </div>
        </section>
        <div className="delegate-bar"><div className="container"><ConferenceLinks /></div></div>

        <section className="container home-about" id="about" tabIndex={-1}>
          <div className="about-photo">
            <Image
              src="/assets/pathology-lab.webp"
              width={1100}
              height={733}
              alt="A pathologist examining a slide under a microscope"
              unoptimized
            />
            <JubileeEmblem />
          </div>
          <div data-reveal="">
            <p className="label">About the conference</p>
            <h2>Welcome to APCON 2027</h2>
            <p className="lead">Agra welcomes the pathology community for the Platinum Jubilee of the Annual Conference of IAPM and IAP-ID.</p>
            <p>For a trainee presenting a first case or a colleague returning for the 75th edition, APCON is a place to compare observations, discuss diagnostic challenges and meet the people behind the research.</p>
            <a className="text-link" href="#programme">Scientific programme <ArrowDown size={16} aria-hidden="true" /></a>
          </div>
        </section>

        <section id="delegates" className="delegate-info">
          <div className="container" data-reveal="">
            <div>
              <p className="label">For delegates</p>
              <h2>Plan your attendance</h2>
            </div>
            <div className="information-list">
              {information.map(({ id, name, text }) => (
                <article key={id} id={id} tabIndex={-1}>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <PresentersNotebook />
        <section className="scope-exhibit" id="microscope">
          <div className="container">
            <div data-reveal="">
              <p className="label">The pathology bench</p>
              <h2>Inside the microscope</h2>
              <p className="lead">Follow the optical path from eyepiece to objective, then find the glass slide on the stage.</p>
              <p>Drag the model to turn it, or use the rotation slider to examine it from any side.</p>
            </div>
            <MicroscopeExhibit />
          </div>
        </section>
        <ConferenceSlider />
        <section className="visit-agra" id="agra" tabIndex={-1}>
          <Image src="/assets/agra-sunrise.webp" width={1983} height={793} alt="" unoptimized />
          <div className="container" data-reveal="">
            <p className="label">Host city</p>
            <h2>Agra, India</h2>
            <p>Along the Yamuna, the white marble of the Taj Mahal and the red sandstone of Agra Fort tell two stories of the city. Leave time to explore both during your visit.</p>
            <a className="button button-gold" href="https://www.google.com/maps/search/?api=1&query=Agra%2C+Uttar+Pradesh%2C+India" target="_blank" rel="noopener noreferrer">
              Explore Agra on Maps <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>
        <AgraPostcards />
        <JubileeDateCard />
      </main>
      <HomeMotion />
    </div>
  );
}
