import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { supportContacts, supportDesks } from "./conference";
import { SectionHeading } from "./section-heading";

export function SupportDesks() {
  return (
    <section className="section support" id="support" tabIndex={-1} aria-labelledby="support-title">
      <div className="container">
        <SectionHeading id="support-title" label="Contact & support" title={<>Find the right <span className="gradient-text">desk</span></>} text="Each part of the conference has its own desk, so your question reaches the right person first." />
        <div className="support-grid">
          <div className="support-main" data-reveal="up">
            <h3>Conference secretariat</h3>
            <dl>
              {supportContacts.map(({ label, value, kind }) => {
                const Icon = kind === "email" ? Mail : Phone;
                return (
                  <div key={label}>
                    <Icon size={20} aria-hidden="true" />
                    <dt>{label}</dt>
                    <dd>{value ? <a href={`${kind === "email" ? "mailto:" : "tel:"}${value.replaceAll(" ", "")}`}>{value}</a> : "To be announced"}</dd>
                  </div>
                );
              })}
            </dl>
            <a className="button button-white" href="/contact">Contact page <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
          <ul className="desks" data-stagger="">
            {supportDesks.map(({ desk, remit, name }) => (
              <li key={desk} className="desk card">
                <h3>{desk}</h3>
                <p>{remit}</p>
                <p className="desk-name">{name ?? "Name to be announced"}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
