"use client";

import Image from "next/image";
import { ArrowDown, ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { conference, heroSlides } from "./conference";
import { Countdown } from "./countdown";
import { HeroVideo } from "./hero-video";

const slideDuration = 3000;
const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** A pointed arch that grows from the film's panel until it covers the stage. */
function archOutline(open: number, width: number, height: number) {
  const half = width / 2 * open;
  const spring = height * .62 * (1 - open);
  const base = height * (.75 + .25 * open);
  const rise = half * 1.15;
  const steps = 18;
  const side = (direction: number) => Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    return [width / 2 + direction * half * (1 - t ** 2.6), spring - rise * t];
  });
  return [[width / 2 - half, base], ...side(-1), ...side(1).reverse(), [width / 2 + half, base]];
}

export function HeroStage() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLDivElement>(null);
  const carousel = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const edge = useRef<SVGPathElement>(null);
  const [covered, setCovered] = useState(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const slide = heroSlides[index];

  // Scroll position opens the arch. Reduced motion shows the two scenes one after the other.
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const scene = carousel.current!;
    let frame = 0;
    function draw() {
      frame = 0;
      if (reduced.matches) {
        scene.style.visibility = "visible";
        scene.style.clipPath = "none";
        scene.inert = false;
        content.current!.style.opacity = "1";
        film.current!.style.transform = "none";
        edge.current!.setAttribute("d", "");
        setPlaying(false);
        setCovered(false);
        return;
      }
      const { offsetWidth: width, offsetHeight: height } = stage.current!;
      const distance = track.current!.offsetHeight - height;
      const travelled = stage.current!.getBoundingClientRect().top - track.current!.getBoundingClientRect().top;
      const open = clamp((travelled / distance - .04) / .8);
      const points = archOutline(open, width, height).map(([x, y]) => [x.toFixed(1), y.toFixed(1)]);
      const moving = open > 0 && open < 1;
      scene.style.visibility = open > 0 ? "visible" : "hidden";
      scene.style.clipPath = moving ? `polygon(${points.map(([x, y]) => `${x}px ${y}px`).join(",")})` : "none";
      scene.inert = open < .9;
      // The text waits until the arch is wide enough not to cut through it.
      content.current!.style.opacity = String(clamp((open - .78) / .2));
      film.current!.style.transform = `scale(${1 + open * .14})`;
      edge.current!.setAttribute("d", moving ? "M" + points.map(point => point.join(" ")).join("L") : "");
      setCovered(open > .95);
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw); };
    draw();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    reduced.addEventListener("change", queue);
    return () => {
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      reduced.removeEventListener("change", queue);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!playing || !covered) return;
    const timer = setTimeout(() => setIndex(current => (current + 1) % heroSlides.length), slideDuration);
    return () => clearTimeout(timer);
  }, [playing, covered, index]);

  // Choosing a photograph restarts the timer. Only the pause button stops the carousel.
  function choose(next: number) {
    setIndex((next + heroSlides.length) % heroSlides.length);
  }

  return (
    <section ref={track} className="hero-track" aria-labelledby="conference-name">
      <div ref={stage} className="hero-stage">
        <div className="scene-film">
          <div ref={film} className="film-box">
            <HeroVideo covered={covered} />
            <a className="film-cue" href="#welcome">Scroll to enter <ArrowDown size={18} aria-hidden="true" /></a>
          </div>
        </div>

        <div ref={carousel} className="scene-carousel" data-tone={slide.tone}>
          <div className="hero-slides">
            {heroSlides.map(({ image, alt, position }, i) => (
              <div key={image} className="hero-slide" data-active={i === index} aria-hidden={i !== index}>
                <Image src={`/assets/${image}`} alt={alt} fill sizes="100vw" unoptimized loading={i ? "lazy" : "eager"} style={{ objectPosition: position }} />
              </div>
            ))}
          </div>
          <div ref={content} className="container hero-content">
            <div className="hero-copy">
              <h1 id="conference-name">{conference.name}</h1>
              <p className="hero-jubilee">Platinum Jubilee</p>
              <p className="hero-subtitle">75th Annual Conference of IAPM and <span className="nowrap">IAP-ID</span></p>
              <p className="hero-detail"><strong>Theme:</strong> {conference.theme}</p>
              <p className="hero-detail"><strong>Venue:</strong> {conference.venue}, {conference.venueHost}</p>
              <p className="hero-when"><strong>{conference.dates}</strong> <span>{conference.city}</span></p>
              <div className="hero-actions">
                <a className="button" href="/registration">Registration details</a>
                <a className="hero-link" href="/programme">See the programme</a>
              </div>
              <Countdown start={conference.startDate} />
            </div>
            <div className="hero-carousel-nav" role="group" aria-label="Photographs">
              <p aria-live={playing ? "off" : "polite"}><strong>{slide.title}</strong>{slide.text}</p>
              <div>
                <button type="button" onClick={() => choose(index - 1)} aria-label="Previous photograph"><ArrowLeft size={20} aria-hidden="true" /></button>
                <button type="button" onClick={() => setPlaying(value => !value)} aria-label={playing ? "Pause carousel" : "Play carousel"}>
                  {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
                </button>
                <button type="button" onClick={() => choose(index + 1)} aria-label="Next photograph"><ArrowRight size={20} aria-hidden="true" /></button>
                <span>{index + 1} of {heroSlides.length}</span>
              </div>
            </div>
          </div>
        </div>
        <svg className="arch-edge" aria-hidden="true"><path ref={edge} /></svg>
      </div>
      <span id="welcome" className="welcome-anchor" />
    </section>
  );
}
