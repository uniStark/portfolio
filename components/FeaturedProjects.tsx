"use client";

import { motion } from "framer-motion";
import { projects } from "@/lib/projects";

export default function FeaturedProjects() {
  return (
    <section
      id="projects"
      className="px-6 md:px-10 py-24 md:py-32 border-t border-white/[0.06]"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-baseline justify-between mb-12 md:mb-16">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-dim">
            // Selected work
          </h2>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-dim">
            {projects.length} projects
          </span>
        </div>

        <ul className="border-y border-white/[0.06] divide-y divide-white/[0.06]">
          {projects.map((p, i) => (
            <motion.li
              key={p.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-12 gap-4 md:gap-8 items-baseline py-7 md:py-9 px-1 md:px-2 hover:px-4 md:hover:px-6 transition-all duration-500"
              >
                {/* number */}
                <span className="col-span-2 md:col-span-1 font-mono text-[11px] tracking-[0.1em] text-ink-dim group-hover:text-accent transition-colors">
                  {p.num}
                </span>

                {/* title + meta */}
                <div className="col-span-10 md:col-span-3 flex flex-col">
                  <span className="text-xl md:text-3xl font-light tracking-[-0.02em] text-ink-primary group-hover:text-accent transition-colors duration-300">
                    {p.name}
                    <span className="ml-2 inline-block opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-accent">
                      →
                    </span>
                  </span>
                  {p.meta && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-dim mt-2">
                      {p.meta}
                    </span>
                  )}
                </div>

                {/* description */}
                <p className="col-span-12 md:col-span-5 text-[15px] md:text-base text-ink-muted leading-relaxed">
                  {p.description}
                </p>

                {/* tech */}
                <div className="col-span-12 md:col-span-3 flex flex-wrap gap-x-3 gap-y-1 md:justify-end font-mono text-[10px] uppercase tracking-[0.2em] text-ink-dim">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="group-hover:text-ink-muted transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            </motion.li>
          ))}
        </ul>

        <div className="mt-12 flex justify-end">
          <a
            href="https://github.com/uniStark"
            target="_blank"
            rel="noopener noreferrer"
            className="group font-mono text-[11px] uppercase tracking-[0.25em] text-ink-muted hover:text-accent transition-colors inline-flex items-center gap-2"
          >
            See all on GitHub
            <span className="inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↘
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
