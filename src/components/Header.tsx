"use client";

import { useEffect, useState } from "react";
import { store } from "@/data/store";
import Logo from "@/components/Logo";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "@/components/icons";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />

        <nav aria-label={store.header.mainNavLabel} className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-muted">
            {store.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={store.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-black transition hover:brightness-110 md:inline-flex"
        >
          <WhatsAppIcon className="size-4" />
          {store.header.ctaLabel}
        </a>

        <button
          type="button"
          className="-mr-2 inline-flex size-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-white/5 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? store.header.menuCloseLabel : store.header.menuOpenLabel}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label={store.header.mobileNavLabel}
        hidden={!open}
        className="border-t border-white/10 bg-background md:hidden"
      >
        <ul className="flex flex-col px-4 py-2">
          {store.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-base text-foreground transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-2 pb-3">
            <a
              href={store.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-semibold text-black"
            >
              <WhatsAppIcon className="size-4" />
              {store.contact.whatsappLabel}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
