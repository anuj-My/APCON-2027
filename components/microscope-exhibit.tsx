"use client";

import Image from "next/image";
import { lazy, Suspense, useEffect, useRef, useState } from "react";

const Viewer = lazy(() => import("./microscope-viewer").then(module => ({ default: module.MicroscopeViewer })));

export function MicroscopeExhibit() {
  const exhibit = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: "160px" });
    observer.observe(exhibit.current!);
    return () => observer.disconnect();
  }, []);
  const still = <Image className="scope-still" src="/assets/pathology-lab.webp" width={1100} height={733} alt="A pathologist using a microscope" unoptimized />;
  return (
    <div ref={exhibit} className="scope-frame">
      {visible ? <Suspense fallback={still}><Viewer /></Suspense> : still}
    </div>
  );
}
