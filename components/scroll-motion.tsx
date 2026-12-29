"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    Lenis?: new (options: { autoRaf: boolean; lerp: number; prevent: (node: Element) => boolean; virtualScroll: (move: { deltaX: number; deltaY: number }) => boolean }) => LenisScroller;
  }
}
type LenisScroller = { destroy(): void; scrollTo(top: number, options: { duration: number; easing: (t: number) => number }): void };

/** Milliseconds between one card and the next. */
const CARD_STEP = 140;

const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

/** Scroll reveals, count-ups, header state and progress for every page. CSS does the animating. */
export function ScrollMotion() {
  const pathname = usePathname();
  const [smooth, setSmooth] = useState(false);
  const [lenisReady, setLenisReady] = useState(false);
  const scroller = useRef<LenisScroller | null>(null);

  useEffect(() => {
    const media = matchMedia("(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)");
    const update = () => setSmooth(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!smooth || !lenisReady || !window.Lenis) return;
    const lenis = new window.Lenis({
      autoRaf: true, lerp: .12,
      prevent: node => node.closest("[data-lenis-prevent]") !== null || document.body.hasAttribute("data-scroll-locked"),
      // Sideways swipes belong to sliders, so the page leaves them alone.
      virtualScroll: ({ deltaX, deltaY }) => Math.abs(deltaX) <= Math.abs(deltaY),
    });
    scroller.current = lenis;
    return () => {
      scroller.current = null;
      lenis.destroy();
    };
  }, [smooth, lenisReady]);

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    function measure() {
      frame = 0;
      const max = root.scrollHeight - innerHeight;
      root.style.setProperty("--scroll-progress", String(max > 0 ? Math.min(1, scrollY / max) : 0));
      root.toggleAttribute("data-scrolled", scrollY > 24);
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // The footer slides over the pinned page (see footer.css).
  useEffect(() => {
    const root = document.documentElement;
    const page = document.getElementById("main")?.parentElement;
    const footer = document.querySelector<HTMLElement>(".site-footer");
    if (!page || !footer) return;
    const observer = new ResizeObserver(() => root.style.setProperty("--page-h", `${page.offsetHeight}px`));
    observer.observe(page);

    // Keyboard focus must not land on something the footer is covering.
    const uncover = (event: FocusEvent) => {
      const hidden = (event.target as Element).getBoundingClientRect().bottom + 24 - footer.getBoundingClientRect().top;
      if (hidden > 0 && (event.target as Element).matches(":focus-visible")) scrollBy(0, -hidden);
    };
    page.addEventListener("focusin", uncover);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--page-h");
      page.removeEventListener("focusin", uncover);
    };
  }, [pathname]);

  // Links to a section on the same page glide to it. Skip links stay instant for keyboard users.
  useEffect(() => {
    const root = document.documentElement;
    function glide(event: MouseEvent) {
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href*="#"]');
      if (!link || link.target || link.matches(".skip-link") || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (link.origin !== location.origin || link.pathname !== location.pathname) return;
      const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (!target) return;
      event.preventDefault();

      // A pinned page reports shifted positions, so release it while measuring.
      root.setAttribute("data-unpinned", "");
      const offset = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      const top = Math.max(0, target.getBoundingClientRect().top + scrollY - offset);
      root.removeAttribute("data-unpinned");

      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      if (scroller.current) scroller.current.scrollTo(top, { duration: 1.2, easing: easeOut });
      else scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
    document.addEventListener("click", glide, true);
    return () => document.removeEventListener("click", glide, true);
  }, []);

  // Cards marked data-tilt lean toward the pointer and carry a soft spotlight.
  useEffect(() => {
    if (!smooth) return;
    let active: HTMLElement | null = null;
    const reset = () => {
      active?.style.removeProperty("--tilt-x");
      active?.style.removeProperty("--tilt-y");
      active = null;
    };
    const move = (event: PointerEvent) => {
      const card = (event.target as Element).closest<HTMLElement>("[data-tilt]");
      if (card !== active) reset();
      if (!card) return;
      active = card;
      const box = card.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      card.style.setProperty("--tilt-x", `${((.5 - y) * 8).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${((x - .5) * 10).toFixed(2)}deg`);
      card.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      reset();
    };
  }, [smooth]);

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll<HTMLElement>("[data-stagger='list']").forEach(group => {
      Array.from(group.children).forEach((child, index) => (child as HTMLElement).style.setProperty("--i", String(index)));
    });
    // When the next card in each group may start, so cards that arrive together still take turns.
    const nextStart = new Map<Element, number>();
    function queueCard(card: HTMLElement) {
      const group = card.parentElement;
      if (!group?.matches("[data-stagger='']")) return;
      const now = performance.now();
      const start = Math.max(now, nextStart.get(group) ?? 0);
      nextStart.set(group, start + CARD_STEP);
      card.style.setProperty("--wait", `${Math.round(start - now)}ms`);
    }
    const frames = new Set<number>();

    function countUp(element: HTMLElement) {
      const target = Number(element.dataset.count);
      const format = new Intl.NumberFormat("en-IN");
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / 1600);
        element.textContent = format.format(Math.round(target * easeOut(progress)));
        if (progress < 1) frames.add(requestAnimationFrame(step));
      };
      frames.add(requestAnimationFrame(step));
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        queueCard(element);
        element.classList.add("is-in");
        if (element.dataset.count && !reduced) countUp(element);
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: .12 });

    document.querySelectorAll("[data-reveal], [data-stagger='list'], [data-stagger=''] > *, [data-count]").forEach(element => observer.observe(element));
    return () => {
      observer.disconnect();
      frames.forEach(cancelAnimationFrame);
    };
  }, [pathname]);

  return smooth
    ? <Script src="https://cdn.jsdelivr.net/npm/lenis@1.3.17/dist/lenis.min.js" strategy="lazyOnload" onReady={() => setLenisReady(true)} />
    : null;
}
