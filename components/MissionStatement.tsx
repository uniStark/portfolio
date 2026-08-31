"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function MissionStatement() {
  return (
    <section
      id="mission"
      aria-labelledby="mission-heading"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#050605] px-6 py-24 md:px-10 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mission-grid opacity-60"
      />

      <div className="site-shell relative grid grid-cols-1 items-center gap-12 md:grid-cols-[1.05fr_0.95fr] md:gap-16 lg:gap-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="group relative overflow-hidden border border-white/[0.12] bg-black"
        >
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src="/projects/fast-resume.png"
              alt="fast-resume interface showing searchable coding-agent sessions"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-tr from-black/70 via-transparent to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/15 bg-black/25 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-white/65 backdrop-blur-sm md:px-5">
            <span>Field note / 01 · fast-resume</span>
            <span className="inline-flex items-center gap-2 text-accent">
              <span className="size-1.5 rounded-full bg-accent" />
              Public build
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="section-kicker">Mission statement</p>
          <h2
            id="mission-heading"
            className="mt-7 max-w-[11ch] text-balance text-4xl font-light leading-[1.02] tracking-[-0.035em] text-white sm:text-5xl md:text-6xl"
          >
            Build tools that earn their place.
          </h2>
          <p className="mt-7 max-w-xl text-base leading-7 text-white/65 md:text-lg md:leading-8">
            I make small, durable systems for the moments where software has
            to become infrastructure. The brief is simple: remove friction,
            make the useful path obvious, and leave a trail another person can
            understand.
          </p>

          <div className="mt-9 grid max-w-xl grid-cols-1 gap-4 border-y border-white/[0.1] py-5 sm:grid-cols-3 sm:gap-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Focus</p>
              <p className="mt-2 text-sm text-white/85">AI as leverage</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Method</p>
              <p className="mt-2 text-sm text-white/85">Ship the loop</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Standard</p>
              <p className="mt-2 text-sm text-white/85">Useful over loud</p>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a className="mission-button mission-button--solid" href="#telemetry">
              Read the telemetry <span aria-hidden="true">→</span>
            </a>
            <a className="mission-button mission-button--ghost" href="#about">
              Operating principles <span aria-hidden="true">↘</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
