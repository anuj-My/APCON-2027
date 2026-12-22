"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    Lenis?: new (options: { autoRaf: boolean; lerp: number; prevent: () => boolean }) => { destroy(): void };
  }
}

export function HomeMotion() {
  const [desktop, setDesktop] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const media = matchMedia("(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)");
    const update = () => setDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!desktop || !loaded || !window.Lenis) return;
    const scroll = new window.Lenis({ autoRaf: true, lerp: .15, prevent: () => document.body.hasAttribute("data-scroll-locked") });
    return () => scroll.destroy();
  }, [desktop, loaded]);

  useEffect(() => {
    const home = document.querySelector(".home");
    if (!home || !("IntersectionObserver" in window) || !Element.prototype.animate) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    const seen = new WeakSet<Element>();

    function reveal(element: Element, stagger = 0) {
      const animation = element.animate(
        [{ opacity: .35, transform: "translateY(24px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 740, delay: stagger, easing: "cubic-bezier(.18,.75,.25,1)", fill: "backwards" }
      );
      animations.add(animation);
      animation.onfinish = () => animations.delete(animation);
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || preference.matches) continue;
        const block = entry.target;
        observer.unobserve(block);
        seen.add(block);
        const children = block.matches("[data-reveal], .footer-columns, .date-card, .postcard-layout, .hero-copy")
          ? Array.from(block.children) : [block];
        children.forEach((child, index) => reveal(child, Math.min(index, 4) * 75));
      }
    }, { rootMargin: "0px 0px -4% 0px", threshold: .04 });

    const blocks = document.querySelectorAll(".hero-copy, [data-reveal], .about-photo, .notebook-pages, .scope-frame, .gallery-heading, .postcard-layout, .date-card, .footer-columns");
    function sync() {
      observer.disconnect();
      for (const animation of animations) animation.cancel();
      animations.clear();
      if (!preference.matches) blocks.forEach(block => { if (!seen.has(block)) observer.observe(block); });
    }
    sync();
    preference.addEventListener("change", sync);
    return () => {
      preference.removeEventListener("change", sync);
      observer.disconnect();
      for (const animation of animations) animation.cancel();
    };
  }, []);
  return desktop ? <Script src="https://cdn.jsdelivr.net/npm/lenis@1.3.17/dist/lenis.min.js" strategy="lazyOnload" onReady={() => setLoaded(true)} /> : null;
}
