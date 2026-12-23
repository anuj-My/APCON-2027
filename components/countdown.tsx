"use client";

import { useEffect, useState } from "react";

const units = [["days", 86400], ["hours", 3600], ["minutes", 60], ["seconds", 1]] as const;

function remaining(target: number) {
  let seconds = Math.max(0, Math.floor((target - Date.now()) / 1000));
  return units.map(([name, size]) => {
    const value = Math.floor(seconds / size);
    seconds -= value * size;
    return [name, value] as const;
  });
}

/** Counts down to the conference opening (IST). Shows dashes until it mounts. */
export function Countdown({ start }: { start: string }) {
  const target = new Date(`${start}T09:00:00+05:30`).getTime();
  const [parts, setParts] = useState<ReturnType<typeof remaining> | null>(null);

  useEffect(() => {
    const tick = () => setParts(remaining(target));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <dl className="countdown" aria-label="Time until the conference opens">
      {units.map(([name], index) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{parts ? String(parts[index][1]).padStart(2, "0") : "--"}</dd>
        </div>
      ))}
    </dl>
  );
}
