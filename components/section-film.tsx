"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** The section's still stays visible until the first frame plays. */
export function SectionFilm({ src, className, label }: { src: string; className: string; label: string }) {
  const player = useRef<HTMLVideoElement>(null);
  const [hasFrame, setHasFrame] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const video = player.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;
    let visible = false;

    function sync() {
      if (motion.matches || connection?.saveData) {
        video.pause();
        setHasFrame(false);
        return;
      }
      if (!visible || document.hidden || userPaused) {
        video.pause();
        return;
      }
      if (video.getAttribute("src") !== src) video.src = src;
      video.play().catch(() => { /* Autoplay may be restricted. The still remains available. */ });
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    motion.addEventListener("change", sync);
    connection?.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      connection?.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [src, userPaused]);

  const action = `${userPaused ? "Play" : "Pause"} ${label}`;
  return (
    <>
      <video ref={player} className={className} style={{ opacity: hasFrame ? 1 : 0 }} muted loop playsInline
        preload="none" aria-hidden="true" onPlaying={() => setHasFrame(true)} onError={() => setHasFrame(false)} />
      {hasFrame && (
        <button type="button" className="film-toggle" onClick={() => setUserPaused(!userPaused)} aria-label={action} title={action}>
          {userPaused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
        </button>
      )}
    </>
  );
}
