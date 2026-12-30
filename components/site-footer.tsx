import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Clock, Mail, Phone } from "lucide-react";
import { ConferenceMark, PartnerMarks } from "./brand";
import { allPages, conference, organizer, secretariat, telHref } from "./conference";

const socials = [
  ["Facebook", "M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v8h4v-8h3l1-4h-4V8.6c0-.4.3-.6.6-.6Z"],
  ["Instagram", "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"],
  ["LinkedIn", "M4 9h3.6v11H4V9Zm1.8-5.5a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM10 9h3.4v1.6c.5-.9 1.7-1.9 3.6-1.9 3.8 0 4.5 2.4 4.5 5.6V20h-3.6v-5c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V20H10V9Z"],
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-scene" aria-hidden="true">
        <Image src="/assets/agra/agra-sunrise.webp" alt="" fill sizes="100vw" unoptimized loading="lazy" />
      </div>
      <div className="container">
        <div className="footer-cta">
          <div>
            <p className="label">Platinum Jubilee · {conference.city}</p>
            <h2>Be part of the <span className="gold-text">75th</span> APCON</h2>
          </div>
          <Link className="button button-gold" href="/registration">Plan your registration <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>

        <div className="footer-main">
          <div className="footer-contact footer-organizer">
            <div className="logo-badge footer-organizer-logo"><Image src="/assets/logos/sem-events.webp" alt={`${organizer.name} logo`} width={480} height={449} unoptimized loading="lazy" /></div>
            <div>
              <h2>{organizer.role}</h2>
              <p><strong>{organizer.name}</strong></p>
            </div>
            <address>
              {organizer.people.map(({ name, phone }) => (
                <span key={name}><Phone aria-hidden="true" /> <span>{name}: <a className="nowrap" href={telHref(phone)}>{phone}</a></span></span>
              ))}
              <span><Mail aria-hidden="true" /> <a href={`mailto:${organizer.email}`}>{organizer.email}</a></span>
              <span><Clock aria-hidden="true" /> {organizer.hours}</span>
            </address>
            <div className="footer-socials" role="group" aria-label="Social profiles (placeholders)">
              {socials.map(([name, path]) => (
                <span key={name} role="img" aria-label={`${name} (coming soon)`}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} fill="currentColor" /></svg>
                </span>
              ))}
            </div>
          </div>
          <div className="footer-brand">
            <Link className="logo-badge footer-mark" href="/" aria-label="APCON 2027 home"><ConferenceMark /></Link>
            <p>{conference.title}. <span className="nowrap">{conference.dates}</span>, {conference.city}.</p>
            <div className="logo-badge footer-partners"><PartnerMarks /></div>
          </div>
          <div className="footer-contact">
            <h2>Conference Secretariat</h2>
            <p><strong>{secretariat.name}</strong>{secretariat.role}<br />{secretariat.position}, {secretariat.institution}</p>
          </div>
          <nav aria-labelledby="footer-pages" className="footer-pages">
            <h2 id="footer-pages">Conference</h2>
            <div>{allPages.map(({ name, href }) => <Link key={href} href={href}><span>{name}</span></Link>)}</div>
          </nav>
        </div>
      </div>

      <p className="footer-wordmark" aria-hidden="true">APCON<span>2027</span></p>

      <div className="container footer-bottom">
        <small>© 2027 APCON. All rights reserved.</small>
        <div className="footer-legal"><span>Privacy policy</span><span>Terms of use</span></div>
        <a href="#site-top" className="back-to-top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
