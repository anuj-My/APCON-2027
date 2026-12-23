import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight, MapPin } from "lucide-react";
import { SiteHeader } from "../../components/site-header";
import { SectionFilm } from "../../components/section-film";
import { conference } from "../../components/conference";
import "../home.css";
import "./contact.css";

export const metadata: Metadata = {
  title: "Contact | APCON 2027",
  description: "Conference enquiries and delegate information for APCON 2027 in Agra.",
};

const resources = [
  ["Registration", "/#registration"],
  ["Abstract submissions", "/#abstracts"],
  ["Scientific programme", "/#programme"],
];

export default function ContactPage() {
  return (
    <div id="top" tabIndex={-1}>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader onContact />
      <main id="main" className="contact-main" tabIndex={-1}>
        <header className="contact-hero">
          <div className="container contact-spread">
            <div>
              <nav aria-label="Breadcrumb" className="contact-crumb">
                <Link href="/">Home</Link><ChevronRight size={14} aria-hidden="true" />
                <span aria-current="page">Contact</span>
              </nav>
              <p className="label">{conference.name} · Platinum Jubilee</p>
              <h1>Contact us</h1>
              <p className="lead">{conference.title}</p>
            </div>
            <figure className="contact-city">
              <Image src="/assets/contact-sandstone-arcade.webp" width={1536} height={1024} sizes="(max-width: 767px) 100vw, (max-width: 1280px) 45vw, 600px" alt="Red sandstone arches frame a sunlit courtyard garden" priority />
              <figcaption><MapPin size={16} aria-hidden="true" />{conference.city}</figcaption>
            </figure>
          </div>
        </header>
        <div className="container contact-directory">
          <section aria-labelledby="secretariat-heading">
            <p className="label">General enquiries</p>
            <h2 id="secretariat-heading">Conference secretariat</h2>
            <p>For questions about attending or taking part in APCON 2027, the secretariat’s email address and telephone number will appear here once confirmed.</p>
            <div className="secretariat-film">
              <Image src="/assets/contact-courtyard-poster.webp" width={960} height={480} sizes="(max-width: 767px) 100vw, 600px" alt="" />
              <SectionFilm src="/assets/contact-courtyard-loop.mp4" className="secretariat-video" label="courtyard video" />
            </div>
          </section>
          <nav className="contact-resources" aria-labelledby="delegate-heading">
            <h2 id="delegate-heading">Delegate information</h2>
            {resources.map(([name, href]) => (
              <a key={href} href={href}>{name}<ArrowRight size={18} aria-hidden="true" /></a>
            ))}
          </nav>
        </div>
      </main>
    </div>
  );
}
