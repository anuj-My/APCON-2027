import { registrationFees, registrationWindows } from "./conference";

type Props = { labelledBy: string; categories?: typeof registrationFees };

/** Fees by category, delegate type and registration window. Shows every category unless given a selection. */
export function FeeTable({ labelledBy, categories = registrationFees }: Props) {
  return (
    <div className="fee-table card" data-reveal="up">
      <table aria-labelledby={labelledBy}>
        <thead>
          <tr>
            <th scope="col">Delegate type</th>
            {registrationWindows.map(({ name, period }) => <th key={name} scope="col">{name}<span>{period}</span></th>)}
          </tr>
        </thead>
        {categories.map(({ category, rows }) => (
          <tbody key={category}>
            <tr className="fee-group"><th scope="rowgroup" colSpan={registrationWindows.length + 1}>{category}</th></tr>
            {rows.map(({ type, fees, usd }) => (
              <tr key={type}>
                <th scope="row">{type}</th>
                {fees.map((fee, index) => <td key={registrationWindows[index].name}>{usd ? "$" : "₹"}{fee.toLocaleString("en-IN")}</td>)}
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
