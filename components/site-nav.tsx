"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation } from "./conference";
import { SoonTag } from "./soon-tag";

/** Grouped links. A group opens on hover for a mouse, and on click or Enter for touch and keyboard. */
export function SiteNav() {
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => { if (!nav.current!.contains(event.target as Node)) setOpen(null); };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const group = document.activeElement?.closest<HTMLElement>(".nav-group");
      setOpen(null);
      group?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <nav ref={nav} className="site-nav" aria-label="Main navigation">
      {navigation.map(item => "links" in item ? (
        <div key={item.name} className="nav-group" data-open={open === item.name}
          onPointerEnter={event => { if (event.pointerType === "mouse") setOpen(item.name); }}
          onPointerLeave={event => { if (event.pointerType === "mouse") setOpen(null); }}
          onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null); }}>
          <button type="button" className="nav-link" aria-expanded={open === item.name}
            data-current={item.links.some(({ href }) => href === pathname)}
            onClick={event => setOpen(open === item.name && event.detail === 0 ? null : item.name)}>
            {item.name}<ChevronDown size={15} aria-hidden="true" />
          </button>
          <div className="nav-panel" data-wide={item.links.length > 6 || undefined}>
            <ul>
              {item.links.map(({ name, href, text }) => (
                <li key={name}>
                  {href ? (
                    <Link href={href} aria-current={href === pathname ? "page" : undefined} onClick={() => setOpen(null)}>
                      <strong>{name}</strong>{text && <span>{text}</span>}
                    </Link>
                  ) : (
                    <div className="nav-pending"><strong>{name} <SoonTag /></strong>{text && <span>{text}</span>}</div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : !item.href ? (
        <span key={item.name} className="nav-link nav-pending">{item.name} <SoonTag /></span>
      ) : (
        <Link key={item.name} className="nav-link" href={item.href} aria-current={item.href === pathname ? "page" : undefined}>{item.name}</Link>
      ))}
    </nav>
  );
}
