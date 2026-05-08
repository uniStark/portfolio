"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const taglines = [
  "AI Engineer & Founder.",
  "Vibe coder.",
  "Apple ecosystem power user.",
  "Solo builder, shipping.",
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % taglines.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between px-6 md:px-10 pt-24 pb-12"
    >
      {/* Top meta strip */}
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-ink-dim">
        <span>v1.0 · 2026 → ∞</span>
        <span className="hidden sm:inline-flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-accent animate-pulse-soft" />
          Available for collaborations
        </span>
      </div>

      {/* Center hero */}
      <div className="flex-1 flex flex-col justify-center max-w-[1280px] mx-auto w-full pt-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
          className="font-mono text-[12px] text-ink-muted mb-8 inline-flex items-center gap-2"
        >
          <span className="text-ink-dim">./</span>portfolio
          <span className="text-ink-dim">·</span>
          @0xuniStark
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          className="text-balance font-medium leading-[0.84] tracking-[-0.045em] text-[clamp(4.25rem,18vw,16rem)]"
        >
          Stark<span className="text-accent">.</span>
        </motion.h1>

        <div className="mt-10 md:mt-14 flex items-baseline gap-4 md:gap-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-dim shrink-0">
            01 / 04
          </span>
          <div className="relative h-9 md:h-11 overflow-hidden flex-1">
            <AnimatePresence mode="wait">
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease: [0.25, 0.4, 0.25, 1] }}
                className="absolute inset-0 text-2xl md:text-[2rem] font-light tracking-tight text-ink-muted"
              >
                {taglines[index]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom row: blurb + CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8 max-w-[1280px] mx-auto w-full"
      >
        <p className="max-w-md text-base md:text-lg leading-relaxed text-ink-muted">
          High-leverage solo builder on the path to an{" "}
          <span className="text-ink-primary">AI-native company</span>. Crafting
          products and creative tools for the long arc.
        </p>
        <a
          href="#contact"
          className="group relative inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-ink-primary border-b border-white/15 pb-1 hover:border-accent hover:text-accent transition-colors duration-300"
        >
          Get in touch
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
            ↘
          </span>
        </a>
      </motion.div>
    </section>
  );
}
