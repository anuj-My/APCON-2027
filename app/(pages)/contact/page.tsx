import type { Metadata } from "next";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm, OfficeHours } from "../../../components/contact-form";
import { conference, organizer, secretariat, telHref } from "../../../components/conference";
import { DeskFinder } from "../../../components/desk-finder";
import { PageBanner } from "../../../components/page-shell";
import { SectionFilm } from "../../../components/section-film";
import { SectionHeading } from "../../../components/section-heading";

export const metadata: Metadata = { title: "Contact | APCON 2027", description: "Contact the APCON 2027 secretariat and professional conference organizer." };

export default function ContactPage() {
  return (
    <>
      <PageBanner page="Contact" title="Contact us" lead="For any queries or assistance, call or write to us. A real person will pick it up." image="contact-courtyard-poster.webp">
        <OfficeHours />
      </PageBanner>

      <section className="section contact-body" aria-label="Contact details">
        <div className="container contact-layout">
          <div className="contact-side">
            <ul className="contact-cards" data-stagger="">
              {organizer.people.map(({ name, phone }) => (
                <li key={name}><a className="contact-card card" href={telHref(phone)}><Phone size={22} aria-hidden="true" /><span>{name}<strong>{phone}</strong></span></a></li>
              ))}
              <li><a className="contact-card card" href={`mailto:${organizer.email}`}><Mail size={22} aria-hidden="true" /><span>Email<strong>{organizer.email}</strong></span></a></li>
            </ul>
            <p className="contact-org"><strong>{organizer.name}</strong>{organizer.role}</p>
            <div className="secretariat">
              <Image src="/assets/contact-courtyard-poster.webp" fill sizes="(max-width: 1023px) 100vw, 560px" alt="" />
              <SectionFilm src="/assets/contact-courtyard-loop.mp4" className="secretariat-video" label="courtyard video" />
              <div>
                <p className="label">Conference Secretariat</p>
                <h2>{secretariat.name}</h2>
                <p>{secretariat.role}<br />{secretariat.department}<br />{secretariat.institution}</p>
              </div>
            </div>
            <p className="contact-venue"><MapPin size={20} aria-hidden="true" /><span>{conference.venueStatus}: <a href={conference.mapUrl} target="_blank" rel="noopener noreferrer">{conference.venue}, {conference.venueHost}</a></span></p>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="section wash-flip" aria-labelledby="desk-title">
        <div className="container">
          <SectionHeading id="desk-title" label="Quick answers" title={<>Find it <span className="gradient-text">faster</span></>} text="Many questions already have a page. Pick yours." />
          <DeskFinder />
        </div>
      </section>
    </>
  );
}
