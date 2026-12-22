"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

const slides = [
  { label: "Host city", title: "Along the Yamuna", text: "Agra is the setting for the Jubilee. Start your visit on the riverfront, where the Taj Mahal rises above the water.", image: "/assets/agra-dusk.jpg", alt: "Taj Mahal at dusk in Agra", link: "#agra", action: "Explore Agra" },
  { label: "Scientific exchange", title: "From slide to discussion", text: "Have a case or research finding to share? Follow the call for abstracts for presentation formats and instructions for authors.", image: "/assets/pathology-lab.webp", alt: "A pathologist at the microscope", link: "#abstracts", action: "Abstract submissions" },
  { label: "Platinum Jubilee", title: "The 75th edition", text: "The Annual Conference of IAPM and IAP-ID brings the pathology community together in Agra for APCON 2027.", image: "/assets/jubilee-poster.webp", alt: "The APCON Jubilee lion and Taj Mahal artwork", link: "#about", action: "About APCON" },
];

const slideDuration = 7500;

export function ConferenceSlider() {
  const [index, setIndex] = useState(0);
  const [enabled, setEnabled] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [tabVisible, setTabVisible] = useState(false);
  const section = useRef<HTMLElement>(null);
  const running = enabled && onScreen && tabVisible && !hovered;
  const slide = slides[index];

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setEnabled(!motion.matches);
    const syncTab = () => setTabVisible(!document.hidden);
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.intersectionRatio >= .25), { threshold: [0, .25] });
    observer.observe(section.current!);
    syncMotion();
    syncTab();
    motion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncTab);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncTab);
    };
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setIndex(current => (current + 1) % slides.length), slideDuration);
    return () => window.clearInterval(timer);
  }, [running]);

  function choose(next: number) {
    setEnabled(false);
    setIndex((next + slides.length) % slides.length);
  }

  return (
    <section ref={section} className="feature-gallery container" aria-labelledby="gallery-title" aria-roledescription="carousel"
      onPointerEnter={event => setHovered(event.pointerType === "mouse")} onPointerLeave={() => setHovered(false)}
      onFocusCapture={event => { if (event.target.matches(":focus-visible")) setEnabled(false); }}>
      <div className="gallery-heading">
        <h2 id="gallery-title">Conference highlights</h2>
        <div className="gallery-controls">
          <button type="button" onClick={() => setEnabled(value => !value)} aria-label={enabled ? "Pause slideshow" : "Play slideshow"}>
            {enabled ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button type="button" onClick={() => choose(index - 1)} aria-label="Previous highlight"><ArrowLeft /></button>
          <button type="button" onClick={() => choose(index + 1)} aria-label="Next highlight"><ArrowRight /></button>
        </div>
      </div>
      <div className="highlight-stage" data-running={running}>
        <div className="highlight-images">
          {slides.map((item, i) => (
            <div className="highlight-layer" data-active={i === index} key={item.image} aria-hidden={i !== index}>
              <Image src={item.image} alt={item.alt} width={1100} height={620} unoptimized />
            </div>
          ))}
        </div>
        <div className="highlight-story" aria-live={running ? "off" : "polite"} aria-atomic="true">
          <div key={slide.title}>
            <p className="label">{slide.label}</p>
            <h3>{slide.title}</h3>
            <p>{slide.text}</p>
            <a href={slide.link}>{slide.action} <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="highlight-strip" role="group" aria-label="Choose a highlight">
          {slides.map((item, i) => <button type="button" key={item.label} aria-pressed={i === index} onClick={() => choose(i)}>
            <small>0{i + 1}</small><span>{item.label}</span>
          </button>)}
        </div>
      </div>
    </section>
  );
}
