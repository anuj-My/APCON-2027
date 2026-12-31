"use client";

import { Check, Mail } from "lucide-react";
import { useState } from "react";
import { conference } from "./conference";
import { Choices } from "./choices";
import { enquiryHref, passExtras, passTypes } from "./page-content";
import { Ordinals } from "./ordinals";

/** Builds a sample delegate pass, then hands the plan to the visitor's email app. */
export function PassPlanner() {
  const [name, setName] = useState("");
  const [type, setType] = useState(passTypes[0].name);
  const [extras, setExtras] = useState<string[]>([]);
  const note = passTypes.find(item => item.name === type)!.note;
  const toggle = (extra: string) => setExtras(current => current.includes(extra) ? current.filter(item => item !== extra) : [...current, extra]);

  return (
    <div className="pass-grid">
      <div className="pass-form">
        <div className="field">
          <label htmlFor="pass-name">Name on your badge</label>
          <input id="pass-name" className="control" autoComplete="name" maxLength={32} placeholder="Dr. Your Name" value={name} onChange={event => setName(event.target.value)} />
        </div>
        <Choices legend="I am attending as" name="pass-type" options={passTypes.map(item => item.name)} value={type} onChange={setType} />
        <p className="pass-note">{note}</p>
        <fieldset className="choices">
          <legend>I would also like</legend>
          <div>{passExtras.map(extra => (
            <label key={extra} className="pill"><input type="checkbox" checked={extras.includes(extra)} onChange={() => toggle(extra)} /><span>{extra}</span></label>
          ))}</div>
        </fieldset>
        <a className="button button-gradient" href={enquiryHref("Registration enquiry", [
          "Please let me know when registration opens.", "", `Name: ${name || "-"}`, `Category: ${type}`, `Also interested in: ${extras.join(", ") || "-"}`,
        ])}><Mail size={18} aria-hidden="true" /> Email my plan</a>
        <small>This opens your email app. It does not register you.</small>
      </div>
      <div className="pass-stage">
        <div className="pass" data-tilt="">
          <span className="pass-slot" aria-hidden="true" />
          <div className="pass-head"><strong>{conference.name}</strong><span><Ordinals text={conference.dates} /></span></div>
          <p className="pass-75" aria-hidden="true">75<sup>th</sup></p>
          <p className="pass-name">{name || "Dr. Your Name"}</p>
          <p key={type} className="pass-type swap">{type}</p>
          <ul>{extras.map(extra => <li key={extra} className="swap"><Check size={16} aria-hidden="true" />{extra}</li>)}</ul>
          <p className="pass-foot">Sample only. Not valid for entry.</p>
        </div>
      </div>
    </div>
  );
}
