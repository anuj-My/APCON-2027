"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { useRef } from "react";
import { siteNavigation } from "./conference";

function CloseButton() {
  return (
    <Dialog.Close className="dialog-close" aria-label="Close">
      <X size={22} aria-hidden="true" />
    </Dialog.Close>
  );
}

export function MenuDialog({ onContact = false }: { onContact?: boolean }) {
  const destination = useRef<string | null>(null);
  return (
    <Dialog.Root>
      <Dialog.Trigger className="menu-trigger" aria-label="Open navigation">
        <Menu size={24} aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-shade" />
        <Dialog.Content
          aria-describedby={undefined}
          className="conference-dialog menu-dialog"
          data-lenis-prevent=""
          onCloseAutoFocus={event => {
            if (!destination.current) return;
            event.preventDefault();
            const target = document.querySelector<HTMLElement>(destination.current);
            destination.current = null;
            target?.focus({ preventScroll: true });
          }}
        >
          <Dialog.Title>APCON 2027</Dialog.Title>
          <CloseButton />
          <nav aria-label="Mobile navigation">
            {siteNavigation(onContact).map(({ name, href }) => (
              <Dialog.Close asChild key={href}>
                <a aria-current={onContact && href === "/contact" ? "page" : undefined} href={href} onClick={() => { destination.current = href.startsWith("#") ? href : null; }}>{name}</a>
              </Dialog.Close>
            ))}
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
