import type { Metadata } from "next";
import Image from "next/image";
import { ConferenceMark, PartnerMarks } from "../../components/brand";
import { Colours, Identity, LayoutGuide, Typography } from "./foundations";
import { Actions, Fields, Media, Patterns } from "./examples";
import { GuideInteractions } from "./interactions";
import "./guide.css";

export const metadata: Metadata = {
  title: "APCON 2027 · Visual style guide",
  robots: { index: false, follow: false },
};

const contents = [
  {
    group: "Foundations",
    links: [
      ["colour", "Colour palette"],
      ["type", "Typography"],
      ["layout", "Container & grid"],
      ["identity", "Logo placement"],
    ],
  },
  {
    group: "Components",
    links: [
      ["controls", "Buttons & links"],
      ["forms", "Form controls"],
      ["feedback", "Messages & disclosures"],
      ["media", "Imagery & motion"],
    ],
  },
];

export default function StyleGuide() {
  return (
    <div id="top" className="guide container">
      <a className="skip" href="#contents">Skip to guide contents</a>
      <header className="mast">
        <ConferenceMark />
        <div className="conference-name">75th Annual Conference<br />of IAPM and IAP-ID</div>
        <PartnerMarks />
      </header>
      <main>
        <div className="cover">
          <Image
            className="cover-image"
            src="/assets/agra-dusk.jpg"
            alt=""
            width={1536}
            height={1024}
            fetchPriority="high"
            loading="eager"
            unoptimized
          />
          <div className="cover-copy">
            <p className="label">APCON 2027 · Agra</p>
            <h1>Style <span>guide</span></h1>
          </div>
        </div>
        <div className="guide-body grid">
          <nav id="contents" aria-label="Guide contents" tabIndex={-1}>
            {contents.map(({ group, links }) => (
              <div key={group}>
                <p className="label">{group}</p>
                {links.map(([id, name]) => <a key={id} href={`#${id}`}>{name}</a>)}
              </div>
            ))}
          </nav>
          <div className="chapters">
            <Colours />
            <Typography />
            <LayoutGuide />
            <Identity />
            <Actions />
            <Fields />
            <Patterns />
            <Media />
          </div>
        </div>
      </main>
      <GuideInteractions />
    </div>
  );
}
