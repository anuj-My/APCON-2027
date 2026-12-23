"use client";

import { useState } from "react";
import { ArchPortrait } from "./arch-portrait";
import { organisingCommittee } from "./conference";

/** Panels that open on hover, focus or tap. One is always open. */
export function OrganisingPanels() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="organisers" data-reveal="up">
      {organisingCommittee.map(({ role, name, photo, remit }, index) => (
        <li key={role} className="organiser" data-open={open === index}
          onPointerEnter={event => { if (event.pointerType === "mouse") setOpen(index); }}>
          <button type="button" aria-expanded={open === index} aria-controls={`organiser-${index}`}
            onClick={() => setOpen(index)} onFocus={() => setOpen(index)}>
            <ArchPortrait photo={photo} />
            <span className="organiser-title"><strong>{role}</strong><span>{name ?? "To be announced"}</span></span>
          </button>
          <div className="organiser-remit" id={`organiser-${index}`} aria-hidden={open !== index}><p>{remit}</p></div>
        </li>
      ))}
    </ul>
  );
}
