"use client";

import { Check, Moon, Palette, Sun, X } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { defaults, palettes, themeStorageKey, typeSets } from "../app/theme";

type Setting = "mode" | "palette" | "type";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributeFilter: ["data-mode", "data-palette", "data-type"] });
  return () => observer.disconnect();
}

export function useThemeSetting(setting: Setting) {
  const value = useSyncExternalStore(subscribe, () => document.documentElement.dataset[setting] ?? defaults[setting], () => defaults[setting]);
  function update(next: string) {
    const root = document.documentElement;
    root.dataset[setting] = next;
    const { mode, palette, type } = root.dataset;
    try { localStorage.setItem(themeStorageKey, JSON.stringify({ mode, palette, type })); } catch { /* Private mode. */ }
  }
  return [value, update] as const;
}

export function ModeToggle() {
  const [mode, setMode] = useThemeSetting("mode");
  const dark = mode === "dark";
  const label = dark ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button type="button" className="icon-button mode-toggle" aria-label={label} title={label} onClick={() => setMode(dark ? "light" : "dark")}>
      <Sun className="mode-sun" size={19} aria-hidden="true" />
      <Moon className="mode-moon" size={19} aria-hidden="true" />
    </button>
  );
}

export function ModeOptions() {
  const [mode, setMode] = useThemeSetting("mode");
  return (
    <div className="segmented" role="radiogroup" aria-label="Colour mode">
      {["light", "dark"].map(option => (
        <button key={option} type="button" role="radio" aria-checked={mode === option} onClick={() => setMode(option)}>
          {option === "light" ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />} {option === "light" ? "Light" : "Dark"}
        </button>
      ))}
    </div>
  );
}

export function PaletteOptions() {
  const [palette, setPalette] = useThemeSetting("palette");
  return (
    <div className="option-grid" role="radiogroup" aria-label="Colour palette">
      {palettes.map(({ id, name, light }) => (
        <button key={id} type="button" role="radio" aria-checked={palette === id} className="theme-option" onClick={() => setPalette(id)}>
          <span className="option-swatch" aria-hidden="true"
            style={{ background: `linear-gradient(135deg, ${light.brandDeep}, ${light.glow} 55%, white)` }} />
          <span>{name}</span>
          {palette === id && <Check size={15} aria-hidden="true" />}
        </button>
      ))}
    </div>
  );
}

export function TypeOptions() {
  const [type, setType] = useThemeSetting("type");
  return (
    <div className="option-grid" role="radiogroup" aria-label="Font pairing">
      {typeSets.map(({ id, name, display, body }) => (
        <button key={id} type="button" role="radio" aria-checked={type === id} className="theme-option type-option" onClick={() => setType(id)}>
          <span className="option-type" style={{ fontFamily: `"${display}", serif` }} aria-hidden="true">Aa</span>
          <span>{name}<small style={{ fontFamily: `"${body}", sans-serif` }}>{display} · {body}</small></span>
          {type === id && <Check size={15} aria-hidden="true" />}
        </button>
      ))}
    </div>
  );
}

export function ThemeLab() {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>("[aria-checked='true']")?.focus();
    const close = (event: KeyboardEvent | PointerEvent) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !panel.current?.parentElement?.contains(event.target as Node)) {
        setOpen(false);
        if (event instanceof KeyboardEvent) trigger.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, [open]);

  return (
    <div className="theme-lab" data-lenis-prevent="">
      <button ref={trigger} type="button" className="theme-lab-trigger" aria-expanded={open} aria-controls="theme-lab-panel" onClick={() => setOpen(value => !value)}>
        <Palette size={20} aria-hidden="true" /><span>Theme lab</span>
      </button>
      <div ref={panel} id="theme-lab-panel" className="theme-lab-panel" role="dialog" aria-label="Theme lab" hidden={!open}>
        <div className="theme-lab-head">
          <strong>Try a theme</strong>
          <button type="button" className="icon-button" aria-label="Close theme lab" onClick={() => setOpen(false)}><X size={18} aria-hidden="true" /></button>
        </div>
        <p className="theme-lab-label">Mode</p>
        <ModeOptions />
        <p className="theme-lab-label">Palette</p>
        <PaletteOptions />
        <p className="theme-lab-label">Typography</p>
        <TypeOptions />
        <a className="theme-lab-link" href="/style-guide">Open the style guide</a>
      </div>
    </div>
  );
}
