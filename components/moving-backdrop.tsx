"use client";

import { useEffect, useRef, useState } from "react";

/** Drifting light and a jali lattice behind a section. Runs only while the section is on screen. */
export function MovingBackdrop() {
  const layer = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(layer.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={layer} className="backdrop" data-running={visible} aria-hidden="true">
      <i className="backdrop-light" /><i className="backdrop-light" /><i className="backdrop-light" />
      <div className="backdrop-jali"><i /></div>
    </div>
  );
}
