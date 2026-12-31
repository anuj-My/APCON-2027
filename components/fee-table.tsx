import { registrationFees, registrationWindows } from "./conference";
import { Ordinals } from "./ordinals";

type Props = { labelledBy: string; categories?: typeof registrationFees };

/** Fees by category, delegate type and registration window. Shows every category unless given a selection.
    Phones show each delegate type as a block of four labelled prices, so the roles keep it a table for screen readers. */
export function FeeTable({ labelledBy, categories = registrationFees }: Props) {
  return (
    <div className="fee-table card" data-reveal="up">
      <table role="table" aria-labelledby={labelledBy}>
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader" scope="col">Delegate type</th>
            {registrationWindows.map(({ name, period }) => <th key={name} role="columnheader" scope="col">{name}<span><Ordinals text={period} /></span></th>)}
          </tr>
        </thead>
        {categories.map(({ category, rows }) => (
          <tbody key={category} role="rowgroup">
            <tr role="row" className="fee-group"><th role="rowheader" scope="rowgroup" colSpan={registrationWindows.length + 1}>{category}</th></tr>
            {rows.map(({ type, fees, usd }) => (
              <tr key={type} role="row">
                <th role="rowheader" scope="row">{type}</th>
                {fees.map((fee, index) => {
                  const { name, period } = registrationWindows[index];
                  return (
                    <td key={name} role="cell">
                      <span className="fee-window" aria-hidden="true">{name}<small><Ordinals text={period} /></small></span>
                      {usd ? "$" : "₹"}{fee.toLocaleString("en-IN")}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

export function GstNote() {
  return <p className="fee-note">Registration fees are exclusive of 18% GST.</p>;
}
