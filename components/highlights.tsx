import { FileText, Landmark, MessagesSquare, Microscope, Presentation, Users } from "lucide-react";
import { highlights } from "./conference";
import { SectionHeading } from "./section-heading";

const icons = [Microscope, Presentation, MessagesSquare, FileText, Users, Landmark];

/** Six cards, each with an icon in the same order as `highlights`. */
export function Highlights() {
  return (
    <section className="section highlights" id="highlights" tabIndex={-1} aria-labelledby="highlights-title">
      <div className="container">
        <SectionHeading id="highlights-title" label="Five days in Agra" title={<>Conference <span className="gradient-text">highlights</span></>} text="What we are planning for the Platinum Jubilee. The scientific committee will confirm the final programme." />
        <ul className="highlight-grid" data-stagger="">
          {highlights.map(({ title, text }, index) => {
            const Icon = icons[index];
            return (
              <li key={title} className="highlight card">
                <span className="highlight-icon"><Icon size={30} strokeWidth={1.6} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
