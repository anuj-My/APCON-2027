"use client";

import { useEffect, useRef } from "react";

export function JubileeEmblem() {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const holder = frame.current!;
    const coin = holder.querySelector<HTMLElement>(".medal")!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let cleanup: (() => void) | undefined;
    let disposed = false;

    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const { gsap } = await import("gsap");
      if (disposed || !motion.matches) return;
      const settle = () => gsap.to(coin, { rotationX: 0, rotationY: 0, duration: 0.6, overwrite: true });
      const tilt = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        const box = holder.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        gsap.to(coin, { rotationX: -32 * y, rotationY: 48 * x, duration: 0.32, overwrite: true });
      };
      gsap.fromTo(coin, { rotationY: -72, rotationX: 12 }, {
        rotationY: 0, rotationX: 0, duration: 1.5, ease: "power2.out",
      });
      holder.addEventListener("pointermove", tilt);
      holder.addEventListener("pointerleave", settle);
      cleanup = () => {
        holder.removeEventListener("pointermove", tilt);
        holder.removeEventListener("pointerleave", settle);
        gsap.killTweensOf(coin);
        coin.style.removeProperty("transform");
      };
    });
    function update() {
      observer.disconnect();
      cleanup?.();
      if (motion.matches) observer.observe(holder);
    }
    motion.addEventListener("change", update);
    update();
    return () => {
      disposed = true;
      motion.removeEventListener("change", update);
      observer.disconnect();
      cleanup?.();
    };
  }, []);

  return (
    <div ref={frame} className="medal-stage" aria-hidden="true">
      <div className="medal">
        <div className="medal-edge" />
        <div className="medal-face">
          <span>APCON</span>
          <b>75</b>
          <span>Jubilee</span>
        </div>
      </div>
    </div>
  );
}
