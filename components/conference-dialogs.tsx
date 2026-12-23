"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useRef, type CSSProperties } from "react";
import { conference, siteNavigation } from "./conference";

export function MenuDialog({ onContact = false }: { onContact?: boolean }) {
  const destination = useRef<string | null>(null);
  return (
    <Dialog.Root>
      <Dialog.Trigger className="icon-button menu-trigger" aria-label="Open navigation">
        <Menu size={22} aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-shade" />
        <Dialog.Content
          aria-describedby={undefined}
          className="menu-dialog"
          data-lenis-prevent=""
          onCloseAutoFocus={event => {
            if (!destination.current) return;
            event.preventDefault();
            const target = document.querySelector<HTMLElement>(destination.current);
            destination.current = null;
            target?.focus({ preventScroll: true });
          }}
        >
          <div className="menu-dialog-head">
            <Dialog.Title>{conference.name}</Dialog.Title>
            <Dialog.Close className="icon-button" aria-label="Close navigation"><X size={22} aria-hidden="true" /></Dialog.Close>
          </div>
          <nav aria-label="Mobile navigation" className="menu-links">
            {siteNavigation(onContact).map(({ name, href }, index) => (
              <Dialog.Close asChild key={href}>
                <a style={{ "--i": index } as CSSProperties} aria-current={onContact && href === "/contact" ? "page" : undefined} href={href}
                  onClick={() => { destination.current = href.startsWith("#") ? href : null; }}>
                  <small>0{index + 1}</small>{name}
                </a>
              </Dialog.Close>
            ))}
          </nav>
          <div className="menu-foot">
            <p>{conference.dates}<span>{conference.city}</span></p>
            <Dialog.Close asChild>
              <a className="button button-white" href={onContact ? "/#registration" : "#registration"}>Register interest <ArrowUpRight size={17} aria-hidden="true" /></a>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
