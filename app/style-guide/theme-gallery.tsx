"use client";

import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import { useThemeSetting } from "../../components/theme-controls";
import { palettes, statusColours, typeSets } from "../theme";

const tokenLabels = [
  ["brand", "Main blue", "Buttons, links and rules"],
  ["brandDeep", "Band blue", "Coloured bands and table heads"],
  ["glow", "Light blue", "Gradient midpoint"],
  ["night", "Photo scrim", "Behind white text on photographs"],
  ["accent", "Gold", "Accents, rules and focus on blue"],
  ["bg", "Background", "Page ground"],
  ["surface", "Surface", "Cards and fields"],
  ["raised", "Raised", "Panels and alternate sections"],
  ["text", "Text", "Body and headings"],
  ["muted", "Muted", "Secondary text"],
  ["line", "Line", "Rules and borders"],
] as const;

/** Each palette previewed in its own colours, light and dark. Choosing one applies it site-wide. */
export function PaletteCards() {
  const [active, setPalette] = useThemeSetting("palette");
  return (
    <div className="palette-cards" role="radiogroup" aria-label="Colour palette">
      {palettes.map(({ id, name, note, light, dark }) => (
        <button key={id} type="button" role="radio" aria-checked={active === id} className="palette-card" onClick={() => setPalette(id)}>
          <span className="palette-hero" style={{ background: `linear-gradient(100deg, ${light.brandDeep} 20%, ${light.glow} 62%, white)` }}>
            <span className="palette-title">{name}</span>
            {active === id && <span className="palette-check"><Check size={16} aria-hidden="true" /> In use</span>}
          </span>
          <span className="palette-modes">
            {[light, dark].map((tokens, index) => (
              <span key={index} className="palette-mode" style={{ background: tokens.bg, color: tokens.text }}>
                <small>{index ? "Dark" : "Light"}</small>
                <span className="palette-dots">
                  {[tokens.brand, tokens.glow, tokens.raised, tokens.accent].map(colour => <i key={colour} style={{ background: colour }} />)}
                </span>
              </span>
            ))}
          </span>
          <span className="palette-note">{note}</span>
        </button>
      ))}
    </div>
  );
}

export function TypeCards() {
  const [active, setType] = useThemeSetting("type");
  return (
    <div className="type-cards" role="radiogroup" aria-label="Font pairing">
      {typeSets.map(({ id, name, display, body, note }) => (
        <button key={id} type="button" role="radio" aria-checked={active === id} className="type-card"
          style={{ "--card-display": `"${display}"`, "--card-body": `"${body}"` } as CSSProperties} onClick={() => setType(id)}>
          <span className="type-card-head"><span>{name}</span>{active === id && <Check size={16} aria-label="In use" />}</span>
          <span className="type-card-display">Platinum Jubilee</span>
          <span className="type-card-body">Agra welcomes the pathology community for the 75th Annual Conference of IAPM and IAP-ID.</span>
          <span className="type-card-meta">{display} · {body}</span>
          <small>{note}</small>
        </button>
      ))}
    </div>
  );
}

export function TokenSwatches() {
  const [paletteId] = useThemeSetting("palette");
  const [mode] = useThemeSetting("mode");
  const palette = palettes.find(({ id }) => id === paletteId) ?? palettes[0];
  const tokens = mode === "dark" ? palette.dark : palette.light;
  const swatches = [
    ...tokenLabels.map(([key, name, use]) => ({ key: key as string, name, use, hex: tokens[key] })),
    ...statusColours.map(({ token, name, hex, use }) => ({ key: token, name, use, hex })),
  ];
  return (
    <div className="swatches">
      {swatches.map(({ key, name, use, hex }) => (
        <button type="button" key={key} className="swatch" data-copy={hex} aria-label={`Copy ${name} ${hex}`}>
          <span className="colour-sample" style={{ background: hex }} />
          <strong>{name}</strong>
          <span className="hex"><code>{hex}</code><span className="copy-icon" aria-hidden="true" /></span>
          <small>{use}</small>
        </button>
      ))}
    </div>
  );
}
