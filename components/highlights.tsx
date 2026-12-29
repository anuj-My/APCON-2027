import Image from "next/image";
import { Award, FileText, FlaskConical, Handshake } from "lucide-react";
import { highlights } from "./conference";
import { SectionHeading } from "./section-heading";

const icons = [FlaskConical, Award, FileText, Handshake];

/** The first and last highlights carry a photograph; the four between them are cards. */
export function Highlights() {
  return (
    <section className="section highlights" id="highlights" tabIndex={-1} aria-labelledby="highlights-title">
      <div className="container">
        <SectionHeading id="highlights-title" label="Five days in Agra" title={<>Conference <span className="gradient-text">highlights</span></>} text="What we are planning for the Platinum Jubilee. The scientific committee will confirm the final programme." />
        <ul className="highlight-grid" data-stagger="">
          {highlights.map(({ title, when, text }, index) => {
            const photo = index === 0 ? "pathology-lab.webp" : index === highlights.length - 1 ? "agra-night.webp" : null;
            const Icon = icons[index - 1];
            return (
              <li key={title} className={photo ? "highlight highlight-photo" : "highlight card"}>
                {photo
                  ? <Image src={`/assets/${photo}`} alt="" width={1536} height={1024} sizes={index ? "100vw" : "(max-width: 1023px) 100vw, 460px"} />
                  : <Icon size={30} strokeWidth={1.6} aria-hidden="true" />}
                <h3>{title}</h3>
                <p className="highlight-when">{when}</p>
                <p>{text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
