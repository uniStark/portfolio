"use client";

import { motion } from "framer-motion";

const stack = [
  { name: "Python", note: "tools" },
  { name: "Swift", note: "Apple" },
  { name: "TypeScript", note: "web" },
  { name: "Java", note: "automation" },
  { name: "Go", note: "infra" },
  { name: "Rust", note: "edges" },
  { name: "Solidity", note: "chain" },
  { name: "macOS", note: "home" },
];

export default function TechStack() {
  return (
    <section className="px-6 md:px-10 py-24 md:py-32 border-t border-white/[0.06]">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-baseline justify-between mb-12 md:mb-16">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-dim">
            // Stack
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-dim">
            8 languages
          </span>
        </div>

        <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-8">
          {stack.map((s, i) => (
            <motion.li
              key={s.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group"
            >
              <div className="flex items-baseline gap-3 border-t border-white/[0.06] pt-4 group-hover:border-accent/40 transition-colors duration-500">
                <span className="font-mono text-[10px] text-ink-dim group-hover:text-accent transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <div className="text-xl md:text-2xl font-light tracking-tight group-hover:text-accent transition-colors duration-300">
                    {s.name}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-dim mt-1">
                    {s.note}
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
