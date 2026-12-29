"use client";

import { Mail } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { organizer } from "./conference";
import { enquiryHref } from "./page-content";
import { TopicSelect, topics } from "./topic-select";

/** Prepares an email in the visitor's own app, so the site stores nothing. */
export function ContactForm() {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const topic = topics.find(([key]) => key === data.get("topic"))?.[1] ?? "General enquiry";
    location.href = enquiryHref(topic, [String(data.get("message")), "", String(data.get("name")), String(data.get("institution"))]);
  }
  return (
    <form className="contact-form card card-gradient" onSubmit={submit}>
      <h2>Write to us</h2>
      <div className="contact-pair">
        <div className="field"><label htmlFor="name">Your name</label><input id="name" name="name" className="control" autoComplete="name" required /></div>
        <div className="field"><label htmlFor="institution">Institution (optional)</label><input id="institution" name="institution" className="control" autoComplete="organization" /></div>
      </div>
      <div className="field"><label htmlFor="topic">Topic</label><TopicSelect /></div>
      <div className="field"><label htmlFor="message">Message</label><textarea id="message" name="message" className="control" rows={5} maxLength={1200} required /></div>
      <button className="button button-gradient"><Mail size={18} aria-hidden="true" /> Open in my email app</button>
      <small>If nothing opens, write to {organizer.email}.</small>
    </form>
  );
}

/** Compares the time in India with the organizer's hours. Their working days were not given, so it only mentions the time. */
export function OfficeHours() {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const check = () => {
      const now = new Date(Date.now() + 330 * 60000);
      const minutes = now.getUTCHours() * 60 + now.getUTCMinutes();
      setOpen(minutes >= 600 && minutes < 1110);
    };
    check();
    const timer = setInterval(check, 30000);
    return () => clearInterval(timer);
  }, []);
  return (
    <p className="office-hours" data-open={open ?? undefined}>
      <i aria-hidden="true" /><span><strong>{open === null ? "Contact hours" : open ? "Within contact hours" : "Outside contact hours"}</strong>{organizer.hours}, India time</span>
    </p>
  );
}
