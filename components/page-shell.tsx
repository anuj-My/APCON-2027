import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, ChevronRight, Info } from "lucide-react";
import { ArchPortrait } from "./arch-portrait";
import { MovingBackdrop } from "./moving-backdrop";
import { Ordinals } from "./ordinals";

type BannerProps = { page: string; title: ReactNode; lead: string; image: string; facts?: [string, string][]; children?: ReactNode };

/** Opening of every inner page. The arch echoes the one that opens on the homepage. */
export function PageBanner({ page, title, lead, image, facts, children }: BannerProps) {
  return (
    <header className="page-banner has-backdrop">
      <MovingBackdrop />
      <div className="container banner-grid">
        <div className="banner-copy">
          <nav aria-label="Breadcrumb" className="crumb">
            <Link href="/">Home</Link><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">{page}</span>
          </nav>
          <h1>{title}</h1>
          <p className="lead"><Ordinals text={lead} /></p>
          {children && <div className="banner-actions">{children}</div>}
        </div>
        <div className="banner-arch"><ArchPortrait photo={`/assets/${image}`} sizes="(max-width: 767px) 60vw, 420px" priority /></div>
      </div>
      {facts && (
        <div className="container">
          <dl className="banner-facts card">{facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd><Ordinals text={value} /></dd></div>)}</dl>
        </div>
      )}
    </header>
  );
}

/** Marks working content the organizers still have to approve. */
export function DraftNote({ children }: { children: ReactNode }) {
  return <p className="draft-note"><Info size={18} aria-hidden="true" /><span>{children}</span></p>;
}

export function Questions({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="questions" data-reveal="up">
      {items.map(({ q, a }) => <details key={q} className="disclosure" name="questions"><summary>{q}</summary><p><Ordinals text={a} /></p></details>)}
    </div>
  );
}

export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="timeline steps" data-stagger="list">
      {items.map(({ title, text }, index) => (
        <li key={title} className="timeline-item"><span className="timeline-dot" aria-hidden="true">{index + 1}</span><h3>{title}</h3><p>{text}</p></li>
      ))}
    </ol>
  );
}

export function NextPages({ links }: { links: { href: string; name: string; text: string }[] }) {
  return (
    <nav className="section next-pages" aria-label="Continue exploring">
      <ul className="container" data-stagger="">
        {links.map(({ href, name, text }) => (
          <li key={href}><Link href={href} className="next-page"><span>{text}</span><strong>{name}</strong><ArrowUpRight size={30} aria-hidden="true" /></Link></li>
        ))}
      </ul>
    </nav>
  );
}
