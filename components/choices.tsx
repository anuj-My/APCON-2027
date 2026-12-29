"use client";

type Props = { legend: string; name: string; options: readonly string[]; value: string; onChange: (value: string) => void; hideLegend?: boolean };

/** Native radio buttons styled as pills, so arrow keys and screen readers work as expected. */
export function Choices({ legend, name, options, value, onChange, hideLegend }: Props) {
  return (
    <fieldset className="choices">
      <legend className={hideLegend ? "visually-hidden" : undefined}>{legend}</legend>
      <div>
        {options.map(option => (
          <label key={option} className="pill"><input type="radio" name={name} checked={value === option} onChange={() => onChange(option)} /><span>{option}</span></label>
        ))}
      </div>
    </fieldset>
  );
}
