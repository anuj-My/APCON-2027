import { ConferenceMark, PartnerMarks } from "../../components/brand";
import { ModeOptions } from "../../components/theme-controls";
import { layout, spacing, typeSets } from "../theme";
import { PaletteCards, TokenSwatches, TypeCards } from "./theme-gallery";

export function ThemeOptions() {
  return (
    <section id="themes">
      <div className="chapter-heading">
        <h2>Theme options</h2>
        <div className="guide-mode"><ModeOptions /></div>
      </div>
      <p className="guide-note">Royal Blue is the proposed palette. The other three are for comparison. Your choice applies to every page and is saved in this browser.</p>
      <h3>Colour palettes</h3>
      <PaletteCards />
      <h3>Font pairings</h3>
      <TypeCards />
      <p className="guide-note">All pairings come from Google Fonts. The browser downloads files only for the pairing in use.</p>
    </section>
  );
}

export function Colours() {
  return (
    <section id="colour">
      <div className="chapter-heading">
        <h2>Colour tokens</h2>
        <small role="status" id="copy-status">Select a swatch to copy its hex code.</small>
      </div>
      <p className="guide-note">Values for the active palette and mode. Components use the token names, so a palette change needs no component edits.</p>
      <TokenSwatches />
    </section>
  );
}

const gradients = [
  ["Linear, sky", "sky", "Soft section grounds"],
  ["Linear, band", "band", "Jubilee band, save the date and footer. Carries white text."],
  ["Linear, fade", "fade", "Video covers"],
  ["Radial, halo", "halo", "Page covers"],
  ["Mesh, wash", "wash", "Light homepage sections"],
  ["Mesh, cloud", "cloud", "Host institutions"],
  ["Linear, gold", "gold", "Register button and large figures on blue"],
  ["Text, deep gold", "gold-deep", "Gold words on white"],
  ["Conic, rim", "rim", "Medallion rim"],
  ["Linear, action", "action", "Main buttons and the lead programme card"],
  ["Linear, brand", "brand", "Blue accents and swatches"],
];

export function Gradients() {
  return (
    <section id="gradients">
      <h2>Gradients</h2>
      <p className="guide-note">Main gradients run between the palette’s main colour and white. Gold, taken from the logo, is the accent. Gradient text is for one or two words in a heading.</p>
      <div className="gradient-grid">
        {gradients.map(([type, name, use]) => (
          <figure key={name}>
            <div className="gradient-sample" style={{ background: `var(--grad-${name})` }} />
            <figcaption><strong>{type}</strong><code>--grad-{name}</code><small>{use}</small></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const typeScale = [
  ["Display", "800 · 64–144", "display", "APCON 2027"],
  ["Heading 2", "700 · 34–58", "title", "Platinum Jubilee"],
  ["Heading 3", "700 · 22–28", "subtitle", "Scientific programme"],
  ["Heading 4", "700 · 18", "heading", "Session details"],
  ["Introduction", "400 · 18–21", "lead", "75th Annual Conference of IAPM and IAP-ID"],
  ["Body", "400 · 17", "", "The conference brings pathologists and microbiologists together in Agra."],
  ["Caption", "400 · 14", "caption", "Agra, Uttar Pradesh"],
  ["Label", "700 · 12", "label", "Conference venue"],
];

export function Typography() {
  return (
    <section id="type">
      <h2>Typography</h2>
      <p className="guide-note">The scale below uses the active pairing. Display and headings use the display face; body, labels, navigation and controls use the body face.</p>
      <dl className="type-scale">
        {typeScale.map(([role, size, example, text]) => (
          <div className="type-row" key={role}>
            <dt>{role}<small>{size} px</small></dt>
            <dd className={example}>{text}</dd>
          </div>
        ))}
      </dl>
      <p className="guide-note">Pairings: {typeSets.map(({ name, display, body }) => `${name} (${display} with ${body})`).join("; ")}. Keep paragraphs within 65 characters per line.</p>
    </section>
  );
}

function GridColumns({ className }: { className: string }) {
  return (
    <div className={`grid grid-columns ${className}`} aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => <span key={i} />)}
    </div>
  );
}

export function LayoutGuide() {
  return (
    <section id="layout">
      <h2>Container and grid</h2>
      <p className="guide-note">The centred container holds up to {layout.maxWidth.toLocaleString("en-US")} px of content. The header runs slightly wider so the logos have room.</p>
      <div className="grid-specimen">
        <div className="grid-readout"><strong>Current layout</strong><code id="layout-size" /></div>
        <GridColumns className="column-demo" />
        <label className="choice grid-toggle"><input type="checkbox" id="show-grid" /> Show grid over the page</label>
        <GridColumns className="grid-overlay container" />
        <button className="button close-grid" type="button">Hide grid <span aria-hidden="true">×</span></button>
      </div>
      <table className="guide-table">
        <caption>Responsive sizing in pixels</caption>
        <thead><tr><th>Viewport</th><th>Columns</th><th>Min. margin</th><th>Gap</th></tr></thead>
        <tbody>
          <tr><th scope="row">Below {layout.tablet}</th><td>4</td><td>20</td><td>16</td></tr>
          <tr><th scope="row">{layout.tablet}–{layout.desktop - 1}</th><td>8</td><td>32</td><td>24</td></tr>
          <tr><th scope="row">{layout.desktop}+</th><td>12</td><td>48</td><td>24</td></tr>
        </tbody>
      </table>
      <h3>Spacing and radius</h3>
      <div className="spacing-scale">
        {spacing.map(size => (
          <div key={size}><span style={{ height: `var(--space-${size})` }} /><code>{size}</code></div>
        ))}
      </div>
      <div className="radius-row">
        {["radius-sm", "radius", "radius-lg", "pill"].map(token => (
          <div key={token}><span style={{ borderRadius: `var(--${token})` }} /><code>--{token}</code></div>
        ))}
      </div>
    </section>
  );
}

export function Identity() {
  return (
    <section id="identity">
      <h2>Logo placement</h2>
      <div className="brand-specimens">
        <figure><div><span className="logo-ground"><ConferenceMark /></span></div><figcaption>Primary mark on white</figcaption></figure>
        <figure><div><span className="logo-ground"><PartnerMarks /></span></div><figcaption>Partner group</figcaption></figure>
      </div>
      <p className="guide-note">The logo artwork has a white ground, so it always sits on white, in light and dark mode. The header floats over the hero and becomes a glass capsule on scroll. The three partner logos stay together on the right.</p>
    </section>
  );
}
