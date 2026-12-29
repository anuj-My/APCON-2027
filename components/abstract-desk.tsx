"use client";

import { Check, Circle, Copy, Download } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { Choices } from "./choices";
import { abstractFormats, abstractLimit } from "./page-content";

const countWords = (text: string) => text.trim() ? text.trim().split(/\s+/).length : 0;

/** A drafting space with a live word count. The text stays in the browser. */
export function AbstractDesk() {
  const [format, setFormat] = useState(abstractFormats[0].name);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState<Record<string, string>>({});
  const [status, setStatus] = useState("");
  const { sections } = abstractFormats.find(item => item.name === format)!;

  const words = sections.reduce((sum, section) => sum + countWords(body[section] ?? ""), 0);
  const over = words > abstractLimit;
  const checks = [
    { label: "Title added, 20 words or fewer", done: countWords(title) > 0 && countWords(title) <= 20 },
    { label: "Every section has text", done: sections.every(section => countWords(body[section] ?? "") > 0) },
    { label: `Within ${abstractLimit} words`, done: words > 0 && !over },
  ];
  const text = [title || "Untitled abstract", format, "", ...sections.flatMap(section => [section, body[section] ?? "", ""])].join("\n");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Draft copied.");
    } catch {
      setStatus("Copying is blocked in this browser. Download the draft instead.");
    }
  }
  function download() {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    link.download = "APCON-2027-abstract-draft.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    setStatus("Draft downloaded.");
  }

  return (
    <div className="desk-grid">
      <div className="desk-form card">
        <Choices legend="Format" name="abstract-format" options={abstractFormats.map(item => item.name)} value={format} onChange={setFormat} />
        <div className="field">
          <label htmlFor="abstract-title">Title</label>
          <input id="abstract-title" className="control" value={title} onChange={event => setTitle(event.target.value)} />
        </div>
        {sections.map(section => {
          const id = `abstract-${section.toLowerCase().replace(" ", "-")}`;
          return (
            <div className="field" key={section}>
              <label htmlFor={id}>{section} <span>{countWords(body[section] ?? "")} words</span></label>
              <textarea id={id} className="control" rows={3} value={body[section] ?? ""} onChange={event => setBody({ ...body, [section]: event.target.value })} />
            </div>
          );
        })}
      </div>
      <aside className="desk-side" aria-label="Draft progress">
        <div className="word-dial" data-over={over} data-empty={words === 0} style={{ "--fill": Math.min(1, words / abstractLimit) } as CSSProperties}>
          <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" /><circle cx="60" cy="60" r="52" pathLength="1" /></svg>
          <p><strong>{words}</strong>of {abstractLimit} words</p>
        </div>
        <ul>{checks.map(({ label, done }) => (
          <li key={label} data-done={done}>{done ? <Check size={18} aria-hidden="true" /> : <Circle size={18} aria-hidden="true" />}<span>{label}<span className="visually-hidden">{done ? ": done" : ": not yet"}</span></span></li>
        ))}</ul>
        <div className="desk-actions">
          <button type="button" className="button button-white" onClick={copy}><Copy size={18} aria-hidden="true" /> Copy</button>
          <button type="button" className="button button-glass" onClick={download}><Download size={18} aria-hidden="true" /> Download</button>
        </div>
        <p className="desk-status" role="status">{status || "Your text stays on this device and is lost if you close the page."}</p>
      </aside>
    </div>
  );
}
