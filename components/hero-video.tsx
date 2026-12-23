"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function HeroVideo({ autoplay = true, covered = false }: { autoplay?: boolean; covered?: boolean }) {
  const player = useRef<HTMLVideoElement>(null);
  const requestedPlayback = useRef(false);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = player.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let visible = false;

    function syncPlayback() {
      const allowPlayback = requestedPlayback.current || (autoplay && !motion.matches && !connection?.saveData);
      if (visible && !covered && !document.hidden && allowPlayback) {
        video.play().catch(() => { /* Browsers may require a tap before playback. */ });
      } else {
        video.pause();
      }
    }
    function preferenceChanged() {
      if (motion.matches) {
        requestedPlayback.current = false;
        video.muted = true;
      }
      syncPlayback();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(video.parentElement!);
    document.addEventListener("visibilitychange", syncPlayback);
    motion.addEventListener("change", preferenceChanged);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      motion.removeEventListener("change", preferenceChanged);
      video.pause();
    };
  }, [autoplay, covered]);

  function toggleSound() {
    const video = player.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted) {
      requestedPlayback.current = true;
      video.play().catch(() => {
        if (video.paused) {
          video.muted = true;
          setMuted(true);
        }
      });
    }
  }

  const action = muted ? "Unmute Jubilee film" : "Mute Jubilee film";
  return (
    <div className="jubilee-film">
      <video
        ref={player}
        src="/assets/jubilee-film.mp4"
        poster="/assets/jubilee-film-poster.webp"
        preload="none"
        aria-label="A lion roars and birds fly across the APCON 2027 Platinum Jubilee mark, with the Taj Mahal and the Yamuna behind it"
        playsInline
        muted={muted}
        loop
        onVolumeChange={event => setMuted(event.currentTarget.muted)}
        onError={() => setFailed(true)}
      />
      <button className="film-toggle" type="button" hidden={failed} aria-label={action} title={action} onClick={toggleSound}>
        {muted ? <VolumeX size={20} aria-hidden="true" /> : <Volume2 size={20} aria-hidden="true" />}
      </button>
    </div>
  );
}
