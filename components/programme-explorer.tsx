"use client";

import { useState, type CSSProperties } from "react";
import { Choices } from "./choices";
import { programmeDays, sessionTypes } from "./page-content";
import { Ordinals } from "./ordinals";

/** Day tabs with a type filter that dims the sessions that do not match. */
export function ProgrammeExplorer() {
  const [active, setActive] = useState(0);
  const [type, setType] = useState("All");
  const { theme, date, sessions } = programmeDays[active];
  const matches = (index: number) => programmeDays[index].sessions.filter(session => type === "All" || session.type === type).length;

  return (
    <div className="planner">
      <Choices legend="Show" name="session-type" options={["All", ...sessionTypes]} value={type} onChange={setType} />
      <div className="day-tabs" role="group" aria-label="Conference days" style={{ "--active": active } as CSSProperties}>
        {programmeDays.map((item, index) => (
          <button key={item.date} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
            <span>{item.day}</span><strong><Ordinals text={item.date} /></strong>
            <small>{matches(index)} {matches(index) === 1 ? "session" : "sessions"}</small>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <div key={date} className="day-plan">
          <h3>{theme}</h3>
          <ol>
            {sessions.map((session, index) => (
              <li key={session.title} className="session card" data-match={type === "All" || session.type === type} style={{ "--i": index } as CSSProperties}>
                <span className="session-when">{session.when}</span>
                <div><h4>{session.title}</h4><p><Ordinals text={session.text} /></p></div>
                <span className="chip chip-brand">{session.type}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
