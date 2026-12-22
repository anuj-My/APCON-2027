import { ConferenceMark, PartnerMarks } from "../../components/brand";
import { brandColours, interfaceColours, layout, spacing } from "../theme";

function Swatches({ colours }: { colours: typeof brandColours }) {
  return (
    <div className="swatches">
      {colours.map(({ name, hex, token, use }) => (
        <button
          type="button"
          key={token}
          className="swatch"
          data-copy={hex}
          aria-label={`Copy ${name} ${hex}`}
        >
          <span className="colour-sample" style={{ background: `var(--${token})` }} />
          <strong>{name}</strong>
          <span className="hex"><code>{hex}</code><span className="copy-icon" aria-hidden="true" /></span>
          <small>{use}</small>
        </button>
      ))}
    </div>
  );
}

export function Colours() {
  return (
    <section id="colour">
      <div className="chapter-heading">
        <h2>Colour palette</h2>
        <small role="status" id="copy-status">Select a swatch to copy its hex code.</small>
      </div>
      <Swatches colours={brandColours} />
      <details className="disclosure">
        <summary>Neutrals and interface colours</summary>
        <Swatches colours={interfaceColours} />
      </details>
    </section>
  );
}

const typeScale = [
  ["Display", "Manrope 800", "48–96", "display", "APCON 2027"],
  ["Heading 2", "Manrope 700", "32–48", "title", "Platinum Jubilee"],
  ["Heading 3", "Manrope 700", "24–30", "subtitle", "Scientific programme"],
  ["Heading 4", "Manrope 700", "18", "heading", "Session details"],
  ["Introduction", "Source Sans 3 400", "18–20", "lead", "75th Annual Conference of IAPM and IAP-ID"],
  ["Body", "Source Sans 3 400", "16", "", "The conference brings pathologists and microbiologists together in Agra."],
  ["Caption", "Source Sans 3 400", "14", "caption", "Agra, Uttar Pradesh"],
  ["Label", "Source Sans 3 600", "12", "label", "Conference venue"],
];

export function Typography() {
  return (
    <section id="type">
      <h2>Typography</h2>
      <dl className="type-scale">
        {typeScale.map(([role, font, size, example, text]) => (
          <div className="type-row" key={role}>
            <dt>{role}<small>{font} · {size} px</small></dt>
            <dd className={example}>{text}</dd>
          </div>
        ))}
      </dl>
      <p className="guide-note">Use Manrope ExtraBold for the conference title and Bold for section headings. Set navigation, controls and body copy in Source Sans 3. Keep paragraphs within 65 characters per line.</p>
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
      <h2>Container & grid</h2>
      <p className="guide-note">
        The centred container holds up to {layout.maxWidth.toLocaleString("en-US")} px of content.
        The header, cover and footer share its edges.
      </p>
      <div className="grid-specimen">
        <div className="grid-readout">
          <strong>Current layout</strong>
          <code id="layout-size" />
        </div>
        <GridColumns className="column-demo" />
        <label className="choice grid-toggle">
          <input type="checkbox" id="show-grid" /> Show grid over the page
        </label>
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
      <h3>Spacing scale</h3>
      <div className="spacing-scale">
        {spacing.map(size => (
          <div key={size}>
            <span style={{ height: `var(--space-${size})` }} />
            <code>{size} px</code>
          </div>
        ))}
      </div>
      <p className="guide-note">Allow 8 px between a label and field, 16 px between controls and 32 px between groups.</p>
    </section>
  );
}

export function Identity() {
  return (
    <section id="identity">
      <h2>Logo placement</h2>
      <div className="brand-specimens">
        <figure>
          <div><ConferenceMark /></div>
          <figcaption>Primary mark</figcaption>
        </figure>
        <figure>
          <div><PartnerMarks /></div>
          <figcaption>Partner group</figcaption>
        </figure>
      </div>
      <p className="guide-note">Keep the jubilee mark on the left and centre the partners vertically on the right. Place the conference title beside the main mark on larger screens. Navigation and the gold registration action share a separate midnight row below the marks.</p>
    </section>
  );
}
