"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

const detailsId = "venue-details";
const VenueContext = createContext({ open: false, toggle: () => {} });

/** Shares the open state between the Read more button and the cards below it. */
export function VenueDisclosure({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return <VenueContext value={{ open, toggle: () => setOpen(value => !value) }}>{children}</VenueContext>;
}

export function VenueToggle() {
  const { open, toggle } = useContext(VenueContext);
  return (
    <button type="button" className="button button-gradient venue-toggle" aria-expanded={open} aria-controls={detailsId} onClick={toggle}>
      {open ? "Read less" : "Read more"}<span className="visually-hidden"> about the venue</span> <ChevronDown size={18} aria-hidden="true" />
    </button>
  );
}

export function VenueDetails({ children }: { children: ReactNode }) {
  const { open } = useContext(VenueContext);
  return <div id={detailsId} className="venue-details" data-open={open}><div>{children}</div></div>;
}
