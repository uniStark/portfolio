"use client";

import { motion } from "framer-motion";

type Channel = {
  label: string;
  value: string;
  href: string;
  note: string;
};

const channels: Channel[] = [
  {
    label: "Email",
    value: "beammstark@gmail.com",
    href: "mailto:beammstark@gmail.com",
    note: "Best way to reach. I read every message.",
  },
  {
    label: "Twitter / 𝕏",
    value: "@0xuniStark",
    href: "https://x.com/0xuniStark",
    note: "Half-baked thoughts and ship logs.",
  },
  {
    label: "GitHub",
    value: "uniStark",
    href: "https://github.com/uniStark",
    note: "Source of truth — code, taps, releases.",
  },
  {
    label: "Vercel",
    value: "Live deployments",
    href: "https://vercel.com/beammstark-2268",
    note: "This site & the live tools.",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="px-6 md:px-10 py-24 md:py-32 border-t border-white/[0.06]"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-12 gap-8 md:gap-12 mb-12 md:mb-16">
          <h2 className="col-span-12 md:col-span-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-dim">
            // Contact
          </h2>
          <p className="col-span-12 md:col-span-8 text-3xl md:text-5xl font-light tracking-[-0.02em] leading-[1.1] text-balance">
            Have an idea, a role, or just want to{" "}
            <span className="text-accent">say hi</span>?
            <br />
            <span className="text-ink-muted">
              Pick a channel — I&apos;ll write back.
            </span>
          </p>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 border border-white/[0.06] rounded-2xl overflow-hidden bg-card">
          {channels.map((c, i) => (
            <motion.li
              key={c.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className={[
                i < channels.length - 2 ? "md:border-b" : "",
                i % 2 === 0 ? "md:border-r" : "",
                "border-white/[0.06] border-b last:border-b-0 md:last:border-b",
              ].join(" ")}
            >
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  c.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="group block p-7 md:p-10 hover:bg-elev transition-colors duration-300"
              >
                <div className="flex items-baseline justify-between mb-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-dim">
                    {c.label}
                  </span>
                  <span className="text-ink-dim group-hover:text-accent transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↘
                  </span>
                </div>
                <div className="text-2xl md:text-3xl font-light tracking-[-0.015em] mb-2 group-hover:text-accent transition-colors duration-300">
                  {c.value}
                </div>
                <div className="text-sm text-ink-muted">{c.note}</div>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
