import Link from "next/link";
import type { Metadata } from "next";
import { ConferenceMark } from "../../components/brand";
import { ModeToggle } from "../../components/theme-controls";
import { Colours, Gradients, Identity, LayoutGuide, ThemeOptions, Typography } from "./foundations";
import { Actions, Fields, Media, Motion, Patterns } from "./examples";
import { GuideInteractions } from "./interactions";
import "../committee.css";
import "./guide.css";

export const metadata: Metadata = {
  title: "APCON 2027 · Visual style guide",
  robots: { index: false, follow: false },
};

const contents = [
  { group: "Theme", links: [["themes", "Theme options"], ["colour", "Colour tokens"], ["gradients", "Gradients"], ["type", "Typography"]] },
  { group: "Foundations", links: [["layout", "Container and grid"], ["identity", "Logo placement"]] },
  { group: "Components", links: [["controls", "Buttons and controls"], ["forms", "Form controls"], ["feedback", "Messages"]] },
  { group: "Motion and media", links: [["motion", "Motion"], ["media", "Imagery and film"]] },
];

export default function StyleGuide() {
  return (
    <div id="top" className="guide">
      <a className="skip-link" href="#contents">Skip to guide contents</a>
      <header className="guide-bar container">
        <Link href="/" className="guide-mark" aria-label="APCON 2027 homepage"><ConferenceMark /></Link>
        <span className="guide-bar-title">APCON 2027</span>
        <Link className="text-link" href="/">View homepage</Link>
        <ModeToggle />
      </header>
      <main>
        <div className="container">
          <div className="cover">
            <div className="cover-copy">
              <h1>Style guide</h1>
              <p className="lead">Choose a palette, a font pairing and light or dark mode. The homepage and contact page follow your choice.</p>
            </div>
          </div>
        </div>
        <div className="guide-body grid container">
          <nav id="contents" aria-label="Guide contents" tabIndex={-1}>
            {contents.map(({ group, links }) => (
              <div key={group}>
                <p className="label">{group}</p>
                {links.map(([id, name]) => <a key={id} href={`#${id}`}>{name}</a>)}
              </div>
            ))}
          </nav>
          <div className="chapters">
            <ThemeOptions />
            <Colours />
            <Gradients />
            <Typography />
            <LayoutGuide />
            <Identity />
            <Actions />
            <Fields />
            <Patterns />
            <Motion />
            <Media />
          </div>
        </div>
      </main>
      <GuideInteractions />
    </div>
  );
}
