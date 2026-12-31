"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const edgeLayers = 12;

/**
 * A CSS 3D medallion. Scroll turns it, the pointer tilts it.
 * Only transforms change, so it stays on the compositor with no WebGL or canvas cost.
 */
export function JubileeMedallion() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const holder = stage.current!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let visible = false;
    let tiltX = 0, tiltY = 0;

    function render() {
      frame = 0;
      const box = holder.getBoundingClientRect();
      const progress = 1 - (box.top + box.height / 2) / (innerHeight + box.height);
      holder.style.setProperty("--spin", `${(progress * 400 - 200).toFixed(1)}deg`);
      holder.style.setProperty("--tilt-x", `${tiltX.toFixed(1)}deg`);
      holder.style.setProperty("--tilt-y", `${tiltY.toFixed(1)}deg`);
    }
    const queue = () => { if (visible && !frame) frame = requestAnimationFrame(render); };
    const tilt = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = holder.getBoundingClientRect();
      tiltX = ((event.clientY - box.top) / box.height - .5) * -24;
      tiltY = ((event.clientX - box.left) / box.width - .5) * 30;
      queue();
    };
    const settle = () => { tiltX = 0; tiltY = 0; queue(); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; queue(); });

    function start() {
      if (!motion.matches) return;
      observer.observe(holder);
      addEventListener("scroll", queue, { passive: true });
      holder.addEventListener("pointermove", tilt);
      holder.addEventListener("pointerleave", settle);
    }
    function stop() {
      observer.disconnect();
      removeEventListener("scroll", queue);
      holder.removeEventListener("pointermove", tilt);
      holder.removeEventListener("pointerleave", settle);
      cancelAnimationFrame(frame);
      frame = 0;
      holder.style.removeProperty("--spin");
    }
    const restart = () => { stop(); start(); };
    motion.addEventListener("change", restart);
    start();
    return () => { motion.removeEventListener("change", restart); stop(); };
  }, []);

  return (
    <div ref={stage} className="medallion-stage" aria-hidden="true">
      <div className="medallion">
        {Array.from({ length: edgeLayers }, (_, i) => (
          <div key={i} className="medallion-edge" style={{ transform: `translateZ(${(i - edgeLayers / 2) * 1.2}px)` }} />
        ))}
        <div className="medallion-face medallion-front">
          <svg className="medallion-ring-text" viewBox="0 0 200 200">
            <defs><path id="medallion-ring" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" /></defs>
            <text><textPath href="#medallion-ring" textLength="505"><tspan className="medallion-jubilee">Platinum Jubilee</tspan>  •  Agra 2027  •  IAPM and IAP-ID  •</textPath></text>
          </svg>
          <small>APCON</small>
          <b>75<sup>th</sup></b>
          <small>Edition</small>
        </div>
        <div className="medallion-face medallion-back">
          <Image src="/assets/logos/apcon-logo.jpg" alt="" width={1122} height={876} unoptimized />
        </div>
      </div>
    </div>
  );
}
