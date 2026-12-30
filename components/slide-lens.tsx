"use client";

import Image from "next/image";
import { useState, type CSSProperties, type PointerEvent } from "react";
import { Choices } from "./choices";
import { slideSpots } from "./page-content";

const powers: Record<string, number> = { Low: 1.7, Medium: 2.4, High: 3.4 };

/** A magnifier over a tissue slide. Move it with the pointer, or use the numbered stops. */
export function SlideLens() {
  const [spot, setSpot] = useState<number | null>(0);
  const [point, setPoint] = useState({ x: slideSpots[0].x, y: slideSpots[0].y });
  const [power, setPower] = useState("Medium");

  function follow(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" && event.type === "pointermove") return;
    const box = event.currentTarget.getBoundingClientRect();
    setPoint({ x: (event.clientX - box.left) / box.width * 100, y: (event.clientY - box.top) / box.height * 100 });
    setSpot(null);
  }

  return (
    <div className="lens-grid">
      <div className="lens-stage" data-following={spot === null} onPointerMove={follow} onPointerDown={follow}
        style={{ "--x": point.x, "--y": point.y, "--power": powers[power] } as CSSProperties}>
        <Image src="/assets/photos/home-histology-slides.webp" alt="Illustration of three glass slides with violet and pink tissue" fill sizes="(max-width: 1023px) 100vw, 760px" />
        <div className="lens" aria-hidden="true"><i /></div>
      </div>
      <div className="lens-panel">
        <Choices legend="Magnification" name="power" options={Object.keys(powers)} value={power} onChange={setPower} />
        <ol className="lens-stops">
          {slideSpots.map(({ name, text, x, y }, index) => (
            <li key={name}>
              <button type="button" aria-pressed={spot === index} onClick={() => { setSpot(index); setPoint({ x, y }); }}>
                <span aria-hidden="true">{index + 1}</span><strong>{name}</strong>
              </button>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <small>An illustration, not a diagnostic image.</small>
      </div>
    </div>
  );
}
