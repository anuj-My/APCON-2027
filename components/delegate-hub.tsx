import { ArrowUpRight, BedDouble, BookOpen, FileText, FlaskConical, Handshake, Ticket } from "lucide-react";
import { latestUpdates, quickActions } from "./conference";
import { SectionHeading } from "./section-heading";

const icons = [Ticket, FileText, BookOpen, FlaskConical, BedDouble, Handshake];

/** Latest updates beside the delegate shortcuts. An action without an `href` shows as coming soon. */
export function DelegateHub() {
  return (
    <section className="section hub" id="updates" tabIndex={-1} aria-labelledby="updates-title">
      <div className="container">
        <SectionHeading id="updates-title" label="Latest updates" title={<>Start <span className="gradient-text">here</span></>} text="The newest announcements, with quick routes to registration, abstracts and brochures." />
        <div className="hub-grid">
          <ul className="updates card card-gradient" data-reveal="up">
            {latestUpdates.map(({ tag, title, text }) => (
              <li key={title}>
                <span className="chip chip-brand">{tag}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <ul className="actions" data-stagger="">
            {quickActions.map(({ title, text, href }, index) => {
              const Icon = icons[index];
              const body = (
                <>
                  <span className="action-icon"><Icon size={24} strokeWidth={1.7} aria-hidden="true" /></span>
                  <strong>{title}</strong>
                  <span className="action-text">{text}</span>
                  {href ? <ArrowUpRight className="action-arrow" size={20} aria-hidden="true" /> : <span className="chip">Coming soon</span>}
                </>
              );
              return <li key={title}>{href ? <a className="action card" href={href}>{body}</a> : <div className="action card">{body}</div>}</li>;
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
