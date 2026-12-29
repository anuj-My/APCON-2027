"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { useState } from "react";
import { agraPlaces } from "./conference";
import { placePositions } from "./page-content";

const centre = [48, 50];

/** A sketch map around the venue. Each pin opens its postcard. */
export function PlacesMap() {
  const [active, setActive] = useState(0);
  const place = agraPlaces[active];
  return (
    <div className="map-grid">
      <div className="place-map" role="group" aria-label="Places around the venue">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {[14, 27, 42].map(radius => <ellipse key={radius} cx={centre[0]} cy={centre[1]} rx={radius} ry={radius} />)}
          <path className="map-river" d="M36 -2C44 14 58 18 60 34S70 48 80 54s8 18 24 20" />
          {agraPlaces.map(({ name }, index) => {
            const [x, y] = placePositions[name];
            return <line key={name} data-on={index === active} pathLength="1" x1={centre[0]} y1={centre[1]} x2={x} y2={y} />;
          })}
        </svg>
        <span className="map-venue" style={{ left: `${centre[0]}%`, top: `${centre[1]}%` }}>Venue</span>
        {agraPlaces.map(({ name, distance }, index) => {
          const [x, y] = placePositions[name];
          return (
            <button key={name} type="button" className="map-pin" aria-pressed={index === active} style={{ left: `${x}%`, top: `${y}%` }} onClick={() => setActive(index)}>
              <MapPin size={20} aria-hidden="true" /><strong>{name}</strong><span>{distance}</span>
            </button>
          );
        })}
        <small>Sketch map, not to scale</small>
      </div>
      <div className="map-card" aria-live="polite">
        <div key={place.name} className="place-card swap">
          <Image src={`/assets/${place.image}`} alt={place.alt} width={900} height={1100} unoptimized />
          <div className="place-copy">
            <span className="chip">{place.tag}</span>
            <h3>{place.name}</h3>
            <p className="place-distance"><MapPin size={16} aria-hidden="true" />{place.distance} from the venue</p>
            <p>{place.text}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
