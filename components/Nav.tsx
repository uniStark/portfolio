"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#mission", label: "Mission" },
  { href: "#projects", label: "Builds" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const navigationId = "primary-navigation";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const focusableSelector =
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const getFocusableItems = () =>
      Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? [],
      );

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusableItems = getFocusableItems();
      if (focusableItems.length === 0) return;

      const firstItem = focusableItems[0];
      const lastItem = focusableItems[focusableItems.length - 1];
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    getFocusableItems()[0]?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      menuButtonRef.current?.focus();
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        menuOpen || scrolled
          ? "border-b border-white/10 bg-black/80 backdrop-blur-xl"
          : "border-b border-transparent bg-gradient-to-b from-black/70 via-black/20 to-transparent",
      ].join(" ")}
    >
      <nav
        aria-label="Primary"
        className="relative mx-auto flex h-[4.5rem] max-w-[1440px] items-center justify-between px-5 md:px-10"
      >
        <a
          href="#home"
          onClick={closeMenu}
          className="group inline-flex min-h-11 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white"
        >
          <span className="relative flex size-2 items-center justify-center">
            <span className="absolute size-2 animate-pulse-soft rounded-full bg-accent/40" />
            <span className="relative size-1 rounded-full bg-accent" />
          </span>
          <span>Adrian Stark</span>
          <span className="hidden text-white/35 sm:inline">/</span>
          <span className="hidden text-white/55 transition-colors group-hover:text-white sm:inline">
            Mission control
          </span>
        </a>

        <ul
          ref={menuRef}
          id={navigationId}
          className={[
            "absolute left-4 right-4 top-[calc(100%+0.5rem)] flex-col gap-1 rounded-xl border border-white/10 bg-black/95 p-3 shadow-2xl shadow-black/50 transition-all duration-300",
            menuOpen
              ? "flex pointer-events-auto translate-y-0 opacity-100"
              : "hidden pointer-events-none -translate-y-2 opacity-0",
            "lg:static lg:pointer-events-auto lg:flex lg:translate-y-0 lg:flex-row lg:items-center lg:gap-8 lg:border-0 lg:bg-transparent lg:p-0 lg:opacity-100 lg:shadow-none",
          ].join(" ")}
        >
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={closeMenu}
                className="flex min-h-11 items-center px-3 font-mono text-[11px] uppercase tracking-[0.22em] text-white/65 transition-colors duration-300 hover:text-white lg:px-0"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="mailto:beammstark@gmail.com"
            className="group hidden min-h-11 items-center font-mono text-[10px] uppercase tracking-[0.25em] text-white/60 transition-colors hover:text-accent sm:inline-flex"
          >
            Hello
            <span className="ml-1.5 inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↘
            </span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            aria-controls={navigationId}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen((open) => !open)}
            className="group flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-accent hover:text-accent lg:hidden"
          >
            <span className="flex w-4 flex-col gap-1" aria-hidden="true">
              <span
                className={`block h-px w-full bg-current transition-transform duration-300 ${
                  menuOpen ? "translate-y-[3px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-px w-full bg-current transition-opacity duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-px w-full bg-current transition-transform duration-300 ${
                  menuOpen ? "-translate-y-[3px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
