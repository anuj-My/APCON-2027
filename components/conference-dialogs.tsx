"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useRef, type CSSProperties } from "react";
import { allPages, conference } from "./conference";

export function MenuDialog() {
  const pathname = usePathname();
  const destination = useRef<string | null>(null);
  const goTo = (href: string) => { destination.current = pathname === "/" && href.startsWith("/#") ? href.slice(2) : null; };
  return (
    <Dialog.Root>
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
          <nav aria-label="Mobile navigation" className="menu-links">
            {allPages.map(({ name, href }, index) => (
              <Dialog.Close asChild key={href}>
                <Link style={{ "--i": index } as CSSProperties} aria-current={href === pathname ? "page" : undefined} href={href} onClick={() => goTo(href)}>{name}</Link>
              </Dialog.Close>
            ))}
          </nav>
          <div className="menu-foot">
            <p>{conference.dates}<span>{conference.city}</span></p>
            <Dialog.Close asChild>
              <Link className="button button-white" href="/#registration" onClick={() => goTo("/#registration")}>Registration details <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
