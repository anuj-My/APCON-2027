import { CalendarPlus, Plus } from "lucide-react";
import { conference } from "./conference";

const notes = [
  ["Choose one question", "Which observation made you look twice? Write down the question it raised. Use that question to decide which details belong in your presentation."],
  ["Select your figures", "Set aside the images that show your finding most clearly. Give each one a short caption explaining what the audience should look for."],
  ["Rehearse the takeaway", "Ask a colleague to listen to a short run-through. What do they remember? Use their answer to sharpen your final slide."],
];

export function PresentersNotebook() {
  return (
    <section className="notebook-section container" aria-labelledby="notebook-heading">
      <div data-reveal="">
        <p className="label">For authors</p>
        <h2 id="notebook-heading">Presenter’s notebook</h2>
        <p className="lead">Three prompts for turning an observation at the bench into a presentation.</p>
        <a className="text-link" href="#abstracts">Abstract submission updates</a>
      </div>
      <div className="notebook-pages">
        {notes.map(([title, body], i) => (
          <details key={title} open={i === 0}>
            <summary><span>0{i + 1}</span>{title}<Plus size={18} aria-hidden="true" /></summary>
            <p>{body}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function JubileeDateCard() {
  const end = new Date(conference.endDate);
  end.setUTCDate(end.getUTCDate() + 1);
  const calendar = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//APCON//Conference Calendar//EN",
    "BEGIN:VEVENT", "UID:apcon-2027-jubilee@apcon.invalid", "DTSTAMP:20261222T000000Z",
    "DTSTART;VALUE=DATE:" + conference.startDate.replaceAll("-", ""),
    "DTEND;VALUE=DATE:" + end.toISOString().slice(0, 10).replaceAll("-", ""),
    "SUMMARY:APCON 2027 (proposed dates)", "LOCATION:Agra\\, India", "STATUS:TENTATIVE",
    "DESCRIPTION:Proposed conference dates. Check APCON updates before booking.",
    "END:VEVENT", "END:VCALENDAR", "",
  ].join("\r\n");
  return (
    <section className="date-card-section" aria-labelledby="date-card-heading">
      <div className="container date-card">
        <div>
          <p className="label">Save the date</p>
          <h2 id="date-card-heading">The Jubilee calendar</h2>
          <p>Keep a tentative hold for APCON in Agra. The organisers will confirm the final dates.</p>
        </div>
        <div className="date-ticket">
          <small>{conference.dateStatus} conference dates</small>
          <strong>{conference.dates}</strong>
          <a className="button button-gold" download="APCON-2027-proposed.ics" href={"data:text/calendar;charset=utf-8," + encodeURIComponent(calendar)}>
            <CalendarPlus size={18} aria-hidden="true" /> Save to calendar
          </a>
        </div>
      </div>
    </section>
  );
}
