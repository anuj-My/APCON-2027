import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Car, Plane, TrainFront } from "lucide-react";
import { conference, travel } from "../../../components/conference";
import { venueTips } from "../../../components/page-content";
import { NextPages, PageBanner, Questions } from "../../../components/page-shell";
import { PlacesMap } from "../../../components/places-map";
import { SectionFilm } from "../../../components/section-film";
import { SectionHeading } from "../../../components/section-heading";

export const metadata: Metadata = { title: "Venue | APCON 2027", description: "The proposed venue for APCON 2027 in Agra, how to get there and places to see nearby." };
const icons = [Plane, TrainFront, Car];

export default function VenuePage() {
  return (
    <>
      <PageBanner page="Venue" title="Venue" lead={`${conference.venueStatus}: ${conference.venue}, ${conference.venueHost}.`} image="tour-agra-fort.webp"
        facts={[["Hall", "Auditorium"], ["Campus", "Khandhari Campus"], ["University", conference.venueHost]]}>
        <a className="button button-gold" href={conference.mapUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps <ArrowUpRight size={18} aria-hidden="true" /></a>
        <a className="text-link" href="#travel">How to get there</a>
      </PageBanner>

      <section className="section wash" aria-labelledby="map-title">
        <div className="container">
          <SectionHeading id="map-title" label="Around the venue" title={<>Agra is <span className="gradient-text">all around you</span></>} text="Six places to see, from a short drive to a full day out. Choose a pin to open its postcard." />
          <PlacesMap />
        </div>
      </section>

      <section className="venue" id="travel" aria-labelledby="travel-title">
        <Image className="venue-image" src="/assets/travel-railway-platform.webp" alt="" width={1600} height={800} sizes="100vw" />
        <SectionFilm src="/assets/travel-platform-loop.mp4" className="venue-image" label="travel background video" />
        <div className="container venue-grid">
          <SectionHeading id="travel-title" label="Travel" title="Getting to Agra" text="Well connected by air, rail and expressway from Delhi and across India." />
          <ul className="travel" data-stagger="">
            {travel.map(({ mode, text }, index) => {
              const Icon = icons[index];
              return <li key={mode} className="travel-card"><Icon size={22} aria-hidden="true" /><div><h3>{mode}</h3><p>{text}</p></div></li>;
            })}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="venue-tips">
        <div className="container split">
          <SectionHeading id="venue-tips" label="Local knowledge" title="Plan around these" />
          <Questions items={venueTips} />
        </div>
      </section>
      <NextPages links={[{ href: "/accommodation", name: "Accommodation", text: "Choose where to stay" }, { href: "/contact", name: "Contact Us", text: "Ask about travel" }]} />
    </>
  );
}
