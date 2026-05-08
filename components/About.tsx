"use client";

import { motion } from "framer-motion";

const beats: [string, string][] = [
  ["Now", "AI-native products & creative tools"],
  ["Stack", "Whatever ships it — usually Python · Swift · TS"],
  ["Setup", "macOS · single screen · long focus blocks"],
  ["Compass", "High-leverage solo work · ships > frameworks"],
];

export default function About() {
  return (
    <section
      id="about"
      className="px-6 md:px-10 py-24 md:py-32 border-t border-white/[0.06]"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-12 gap-8 md:gap-12">
        {/* Left column: spec sheet */}
        <div className="col-span-12 md:col-span-4">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-dim mb-10 md:mb-14">
            // About
          </h2>
          <ul className="space-y-6">
            {beats.map(([k, v], i) => (
              <motion.li
                key={k}
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="grid grid-cols-[80px_1fr] gap-3 items-baseline border-t border-white/[0.06] pt-4"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-dim">
                  {k}
                </span>
                <span className="text-[15px] text-ink-primary leading-snug">
                  {v}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Right column: prose */}
        <div className="col-span-12 md:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="space-y-8 text-lg md:text-2xl leading-[1.55] tracking-[-0.005em] text-ink-muted max-w-2xl"
          >
            <p>
              I&apos;m Stark — a solo engineer-founder at the seam between{" "}
              <span className="text-ink-primary">code</span>,{" "}
              <span className="text-ink-primary">AI</span>, and{" "}
              <span className="text-ink-primary">craft</span>. My day-to-day
              alternates between shipping product, sharpening tools, and
              sketching the systems that should exist but don&apos;t yet.
            </p>
            <p>
              Language-agnostic by training, deeply pragmatic by instinct. The
              right tool wins — Python for ergonomics, Swift for the Apple
              platform I love, TypeScript for the web, Go and Rust when latency
              matters. Ideas drive language, not the other way around.
            </p>
            <p>
              I work from macOS in long focus blocks, with the menu bar quiet
              and the dock empty. I&apos;m open to AI roles and global
              collaborations — especially{" "}
              <span className="text-ink-primary">
                anything that turns AI from feature into infrastructure
              </span>
              .
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
