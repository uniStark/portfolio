"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#projects", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-black/65 backdrop-blur-2xl border-b border-white/[0.06]"
          : "bg-transparent border-b border-transparent",
      ].join(" ")}
    >
      <nav className="mx-auto max-w-[1280px] px-6 md:px-10 h-16 flex items-center justify-between">
        <a
          href="#home"
          className="font-mono text-[13px] tracking-tight inline-flex items-center gap-2"
        >
          <span className="size-1.5 rounded-full bg-accent animate-pulse-soft" />
          <span className="text-ink-primary">stark</span>
          <span className="text-ink-dim">/</span>
          <span className="text-ink-dim">portfolio</span>
        </a>

        <ul className="hidden sm:flex items-center gap-8 text-[13px] text-ink-muted">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="hover:text-ink-primary transition-colors duration-300"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="mailto:beammstark@gmail.com"
          className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-muted hover:text-accent transition-colors group"
        >
          Hello
          <span className="inline-block ml-1.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            ↘
          </span>
        </a>
      </nav>
    </header>
  );
}
