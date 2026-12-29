"use client";

import { useState } from "react";
import { Choices } from "./choices";
import { registrationFees } from "./conference";
import { FeeTable } from "./fee-table";

const options = registrationFees.map(({ short }) => short);

/** Shows the fees for one category at a time. */
export function FeePicker({ labelledBy }: { labelledBy: string }) {
  const [selected, setSelected] = useState("IAPM");
  return (
    <div className="fee-picker">
      <Choices legend="Choose a registration category" name="fee-category" options={options} value={selected} onChange={setSelected} />
      <FeeTable labelledBy={labelledBy} categories={registrationFees.filter(({ short }) => short === selected)} />
    </div>
  );
}
