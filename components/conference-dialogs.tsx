"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useRef, useState, type CSSProperties } from "react";
import { PartnerMarks } from "./brand";
import { conference, navigation } from "./conference";
import { Ordinals } from "./ordinals";
import { SoonTag } from "./soon-tag";

const menuItems: typeof navigation = [{ name: "Home", href: "/" }, ...navigation];

/** Mounts each time the menu opens, so the current page's group starts open. */
function MenuLinks({ onNavigate }: { onNavigate: (href: string) => void }) {
  const pathname = usePathname();
  const current = (href: string) => href === pathname ? "page" as const : undefined;
  const [open, setOpen] = useState(() => navigation.find(item => "links" in item && item.links.some(({ href }) => href === pathname))?.name);
  return (
    <nav aria-label="Mobile navigation">
      <ul className="menu-links">
        {menuItems.map((item, index) => {
          const style = { "--i": index } as CSSProperties;
          if (!("links" in item)) return (
            <li key={item.name} style={style}>
              {item.href
                ? <Dialog.Close asChild><Link className="menu-row" href={item.href} aria-current={current(item.href)} onClick={() => onNavigate(item.href!)}>{item.name}</Link></Dialog.Close>
                : <span className="menu-row nav-pending">{item.name} <SoonTag /></span>}
            </li>
          );
          const expanded = open === item.name;
          const id = `menu-${item.name.toLowerCase()}`;
          return (
            <li key={item.name} style={style}>
              <button type="button" className="menu-row" aria-expanded={expanded} aria-controls={id} onClick={() => setOpen(expanded ? undefined : item.name)}>
                {item.name}<ChevronDown size={22} aria-hidden="true" />
              </button>
              <div id={id} className="menu-children" data-open={expanded}>
                <ul>
                  {item.links.map(({ name, href, text }) => (
                    <li key={name}>
                      {href
                        ? <Dialog.Close asChild><Link href={href} aria-current={current(href)} onClick={() => onNavigate(href)}><strong>{name}</strong>{text && <span>{text}</span>}</Link></Dialog.Close>
                        : <div className="nav-pending"><strong>{name} <SoonTag /></strong>{text && <span>{text}</span>}</div>}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function MenuDialog() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const destination = useRef<string | null>(null);
  /** Closes the menu itself, because smooth scrolling cancels clicks on same-page links and Dialog.Close ignores those. */
  const goTo = (href: string) => {
    destination.current = pathname === "/" && href.startsWith("/#") ? href.slice(2) : null;
    setOpen(false);
  };
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="icon-button menu-trigger" aria-label="Open navigation">
        <Menu size={22} aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-shade" />
        <Dialog.Content aria-describedby={undefined} className="menu-dialog" data-lenis-prevent=""
          onCloseAutoFocus={event => {
            if (!destination.current) return;
            event.preventDefault();
            document.getElementById(destination.current)?.focus({ preventScroll: true });
            destination.current = null;
          }}>
          <div className="menu-dialog-head">
            <Dialog.Title>{conference.name}</Dialog.Title>
            <Dialog.Close className="icon-button" aria-label="Close navigation"><X size={22} aria-hidden="true" /></Dialog.Close>
          </div>
          <MenuLinks onNavigate={goTo} />
          <div className="menu-foot">
            <div className="menu-event">
              <p><Ordinals text={conference.dates} /><span>{conference.city}</span></p>
              <div className="logo-badge"><PartnerMarks /></div>
            </div>
            <Dialog.Close asChild>
              <Link className="button button-gold" href="/#registration" onClick={() => goTo("/#registration")}>Register <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
