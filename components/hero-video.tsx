"use client";

import { useEffect, useRef } from "react";

/** The Jubilee film. It starts muted, and the sound button in the hero turns its sound on. It plays while on screen and shows its poster with reduced motion or data saving. */
export function HeroVideo({ covered = false, muted = true }: { covered?: boolean; muted?: boolean }) {
  const player = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = player.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let visible = false;

    function syncPlayback() {
      if (visible && !covered && !document.hidden && !motion.matches && !connection?.saveData) {
        video.play().catch(() => { /* Autoplay may be restricted. The poster remains. */ });
      } else {
        video.pause();
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(video.parentElement!);
    document.addEventListener("visibilitychange", syncPlayback);
    motion.addEventListener("change", syncPlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      motion.removeEventListener("change", syncPlayback);
      video.pause();
    };
  }, [covered]);

  return (
    <div className="jubilee-film">
      <video
        ref={player}
        src="/assets/video/hero-film.mp4"
        poster="/assets/video/hero-film-poster.webp"
        preload="none"
        aria-label="A lion steps out and roars, and birds fly across the APCON 2027 Platinum Jubilee mark, with the Taj Mahal and the Yamuna behind it"
        playsInline
        muted={muted}
        loop
      />
    </div>
  );
}
