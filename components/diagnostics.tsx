import { diagnosticFields } from "./conference";
import { SectionHeading } from "./section-heading";

const round = (value: number) => Math.round(value * 10) / 10;

/** Glands in a tissue section: rings of nuclei around a pale centre. */
function TissueArt() {
  const glands = [[70, 66, 40], [186, 48, 34], [300, 78, 44], [124, 158, 42], [238, 168, 38], [352, 180, 34], [22, 172, 32]];
  return (
    <svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {glands.map(([cx, cy, r]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r={r + 9} className="art-soft" />
          <circle cx={cx} cy={cy} r={r * .5} className="art-pale" />
          {Array.from({ length: 14 }, (_, i) => {
            const angle = (i / 14) * Math.PI * 2;
            const x = round(cx + Math.cos(angle) * r);
            const y = round(cy + Math.sin(angle) * r);
            return <ellipse key={i} cx={x} cy={y} rx="7" ry="4" transform={`rotate(${round(angle * 180 / Math.PI)} ${x} ${y})`} className="art-core" />;
          })}
        </g>
      ))}
    </svg>
  );
}

/** Loose cells, as on a cytology smear. */
function CellArt() {
  const cells = [[64, 60, 38], [168, 92, 48], [286, 56, 40], [92, 160, 32], [238, 164, 34], [336, 140, 38], [18, 124, 22]];
  return (
    <svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {cells.map(([cx, cy, r], i) => (
        <g key={cx}>
          <ellipse cx={cx} cy={cy} rx={r} ry={round(r * .86)} transform={`rotate(${i * 27} ${cx} ${cy})`} className="art-soft art-outline" />
          <circle cx={cx + 4} cy={cy - 2} r={round(r * .36)} className={i === 1 ? "art-gold" : "art-core"} />
        </g>
      ))}
    </svg>
  );
}

/** A DNA double helix. */
function HelixArt() {
  const points = Array.from({ length: 61 }, (_, i) => {
    const x = i * 6;
    const wave = Math.sin((i / 60) * Math.PI * 4) * 58;
    return { x, a: round(100 + wave), b: round(100 - wave) };
  });
  const line = (key: "a" | "b") => "M" + points.map(point => `${point.x} ${point[key]}`).join("L");
  return (
    <svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {points.filter((_, i) => i % 3 === 1).map(({ x, a, b }) => <path key={x} d={`M${x} ${a}V${b}`} className="art-rung" />)}
      <path d={line("a")} className="art-strand" />
      <path d={line("b")} className="art-strand art-strand-gold" />
    </svg>
  );
}

const art = [TissueArt, CellArt, HelixArt];

export function Diagnostics() {
  return (
    <section className="section diagnostics" id="diagnostics" aria-labelledby="diagnostics-title">
      <div className="container">
        <SectionHeading id="diagnostics-title" label="Diagnostic excellence" title={<>From tissue to <span className="gradient-text">gene</span></>} text="Three ways of looking at disease, and the ground they share: an accurate diagnosis that guides treatment." />
        <div className="fields" data-stagger="">
          {diagnosticFields.map(({ title, focus, tag, text }, index) => {
            const Art = art[index];
            return (
              <article key={title} className="field-card card">
                <div className="field-art"><Art /></div>
                <div className="field-copy">
                  <span className="chip">{tag}</span>
                  <h3>{title}</h3>
                  <p className="field-focus">{focus}</p>
                  <p>{text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
