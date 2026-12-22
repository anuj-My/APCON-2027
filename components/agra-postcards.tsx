"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

const postcards = [
  { title: "Sandstone & shadow", place: "Agra Fort", file: "agra-fort-print", alt: "An illustrated sandstone courtyard framed by a scalloped arch" },
  { title: "Across the Yamuna", place: "Mehtab Bagh", file: "yamuna-print", alt: "Illustrated view of the Taj Mahal across the Yamuna at dawn" },
  { title: "A flower set in stone", place: "Marble inlay", file: "agra-inlay-print", alt: "An artisan placing coloured stone petals into white marble" },
];

export function AgraPostcards() {
  const [index, setIndex] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const card = postcards[index];
  function move(step: number) {
    setIndex(current => (current + step + postcards.length) % postcards.length);
  }
  return (
    <section className="postcard-section" aria-labelledby="postcards-heading" aria-roledescription="carousel">
      <div className="container postcard-layout">
        <div>
          <p className="label">Illustrated city guide</p>
          <h2 id="postcards-heading">Postcards from Agra</h2>
          <div className="postcard-index" aria-label="Choose an illustration" role="group">
            {postcards.map((item, i) => (
              <button key={item.file} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>
                <span aria-hidden="true">0{i + 1}</span>{item.place}<ArrowRight size={16} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <figure className="postcard-print"
          onTouchStart={event => {
            const point = event.touches[0];
            touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
          }}
          onTouchCancel={() => { touch.current = null; }}
          onTouchEnd={event => {
            const start = touch.current;
            touch.current = null;
            if (!start) return;
            const dx = event.changedTouches[0].clientX - start.x;
            const dy = event.changedTouches[0].clientY - start.y;
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
          }}>
          <Image key={card.file} src={`/assets/${card.file}.webp`} alt={card.alt} width={1200} height={800} unoptimized />
          <figcaption>
            <span aria-live="polite" aria-atomic="true"><small>Plate 0{index + 1} / 03</small><strong>{card.title}</strong></span>
            <div className="gallery-controls">
              <button type="button" onClick={() => move(-1)} aria-label="Previous postcard"><ArrowLeft size={18} /></button>
              <button type="button" onClick={() => move(1)} aria-label="Next postcard"><ArrowRight size={18} /></button>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
