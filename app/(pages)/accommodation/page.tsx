import type { Metadata } from "next";
import { conference } from "../../../components/conference";
import { stayTips } from "../../../components/page-content";
import { DraftNote, NextPages, PageBanner, Questions } from "../../../components/page-shell";
import { SectionHeading } from "../../../components/section-heading";
import { StayPlanner } from "../../../components/stay-planner";

export const metadata: Metadata = { title: "Accommodation | APCON 2027", description: "Compare areas to stay in Agra and plan your nights for APCON 2027." };

export default function AccommodationPage() {
  return (
    <>
      <PageBanner page="Accommodation" title="Accommodation" lead="Wake up near the lecture hall, the market or the Taj Mahal. Agra has a corner for every kind of traveller." image="photos/contact-sandstone-arcade.webp"
        facts={[["Conference days", conference.dates], ["Partner hotels", "To be announced"], ["Season", "Busy, so plan early"]]}>
        <a className="button button-gold" href="#stay">Plan my stay</a>
      </PageBanner>

      <section className="section wash" id="stay" aria-labelledby="stay-title">
        <div className="container">
          <SectionHeading id="stay-title" label="Stay planner" title={<>Choose your side of <span className="gradient-text">Agra</span></>} text="Compare four areas, set your nights and send us the request." />
          <DraftNote>Area ratings are a general guide. Official hotels and rates have not been confirmed.</DraftNote>
          <StayPlanner />
        </div>
      </section>

      <section className="section" aria-labelledby="tips-title">
        <div className="container split">
          <SectionHeading id="tips-title" label="Before you book" title="A few things worth knowing" />
          <Questions items={stayTips} />
        </div>
      </section>
      <NextPages links={[{ href: "/venue", name: "Venue", text: "See where you are going" }, { href: "/registration", name: "Registration", text: "Plan your delegate pass" }]} />
    </>
  );
}
