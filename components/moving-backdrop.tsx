"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** Drifting light and a jali lattice behind a section. Runs only while the section is on screen. */
export function MovingBackdrop({ label }: { label: string }) {
  const layer = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(layer.current!);
    return () => observer.disconnect();
  }, []);

  const action = `${paused ? "Play" : "Pause"} ${label} background motion`;
  return (
    <>
      <div ref={layer} className="backdrop" data-running={visible && !paused} aria-hidden="true">
        <i className="backdrop-light" /><i className="backdrop-light" /><i className="backdrop-light" />
        <div className="backdrop-jali"><i /></div>
      </div>
      <button type="button" className="film-toggle backdrop-toggle" onClick={() => setPaused(!paused)} aria-label={action} title={action}>
        {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
      </button>
    </>
  );
}
