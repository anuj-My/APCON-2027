"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { useRef } from "react";
import { agraPlaces } from "./conference";

/** A native scrolling rail. The buttons move to the next whole card, so touch and trackpads work as usual. */
export function AgraGallery() {
  const rail = useRef<HTMLUListElement>(null);
  function move(direction: number) {
    const track = rail.current!;
    const card = track.firstElementChild as HTMLElement;
    const smooth = matchMedia("(prefers-reduced-motion: no-preference)").matches;
    const step = card.offsetWidth + parseFloat(getComputedStyle(track).columnGap);
    track.scrollTo({ left: (Math.round(track.scrollLeft / step) + direction) * step, behavior: smooth ? "smooth" : "auto" });
  }
  return (
    <div className="agra-gallery">
      <div className="gallery-controls">
        <button type="button" className="icon-button" onClick={() => move(-1)} aria-label="Previous place"><ArrowLeft size={19} aria-hidden="true" /></button>
        <button type="button" className="icon-button" onClick={() => move(1)} aria-label="Next place"><ArrowRight size={19} aria-hidden="true" /></button>
      </div>
      <ul ref={rail} className="place-rail" data-stagger="" aria-label="Places to visit in and around Agra">
        {agraPlaces.map(({ name, tag, distance, text, image, alt }, index) => (
          <li key={name} className="place-card">
            <Image src={`/assets/${image}`} alt={alt} width={900} height={1100} unoptimized loading="lazy" />
            <div className="place-copy">
              <span className="chip">{String(index + 1).padStart(2, "0")} · {tag}</span>
              <h3>{name}</h3>
              <p className="place-distance"><MapPin size={16} aria-hidden="true" />{distance} from the venue</p>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
