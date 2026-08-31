"use client";

import { motion } from "framer-motion";

const beats = [
  ["Now", "AI-native products & creative tools"],
  ["Stack", "Whatever ships it — usually Python · Swift · TS"],
  ["Setup", "macOS · single screen · long focus blocks"],
  ["Compass", "High-leverage solo work · ships > frameworks"],
] as const;

const principles = [
  "Ship the useful path",
  "Keep the system legible",
  "Prefer durable leverage",
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#050605] px-6 py-24 md:px-10 md:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 mission-grid opacity-40" />

      <div className="site-shell relative grid grid-cols-1 gap-12 md:grid-cols-[0.72fr_1.28fr] md:gap-16 lg:gap-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="section-kicker">About / operating system</p>
          <h2
            id="about-heading"
            className="mt-7 max-w-[10ch] text-balance text-4xl font-light leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl md:text-6xl"
          >
            A long horizon, one useful release at a time.
          </h2>
        </motion.div>

        <div>
          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="border-y border-white/[0.1]"
          >
            {beats.map(([label, value], index) => (
              <div
                key={label}
                className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-white/[0.1] py-4 last:border-b-0 sm:grid-cols-[7rem_1fr] sm:gap-6"
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/[0.38]">
                  {String(index + 1).padStart(2, "0")} / {label}
                </dt>
                <dd className="text-sm leading-6 text-white/[0.8] md:text-base">{value}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 max-w-3xl space-y-7 text-lg leading-[1.6] tracking-[-0.01em] text-white/[0.62] md:mt-16 md:text-2xl"
          >
            <p>
              I&apos;m Stark — a solo engineer-founder at the seam between{" "}
              <span className="text-white">code</span>,{" "}
              <span className="text-white">AI</span>, and{" "}
              <span className="text-white">craft</span>. My day-to-day alternates
              between shipping product, sharpening tools, and sketching the
              systems that should exist but don&apos;t yet.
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
              <span className="text-white">anything that turns AI from feature into infrastructure</span>.
            </p>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Operating principles"
            className="mt-12 grid grid-cols-1 gap-3 border-t border-white/[0.1] pt-5 sm:grid-cols-3 md:mt-16"
          >
            {principles.map((principle, index) => (
              <li key={principle} className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/[0.52]">
                <span className="mr-2 text-accent">0{index + 1}</span>
                {principle}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
