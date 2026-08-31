"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { projects } from "@/lib/projects";

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-12%" },
};

export default function FeaturedProjects() {
  const [lead, ...rest] = projects;

  return (
    <section id="projects" className="border-t hairline bg-[#030403]">
      <div className="site-gutter section-pad">
        <div className="site-shell">
          <motion.div
            {...fade}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12 grid gap-8 md:mb-16 md:grid-cols-12 md:items-end"
          >
            <div className="md:col-span-7">
              <span className="section-kicker">02 / Selected builds</span>
              <h2 className="mt-6 max-w-4xl text-balance text-[clamp(2.8rem,7vw,6.8rem)] font-medium leading-[0.92] tracking-[-0.055em]">
                Products built to leave the launchpad.
              </h2>
            </div>
            <p className="max-w-lg text-pretty text-base leading-relaxed text-white/60 md:col-span-4 md:col-start-9 md:text-lg">
              A focused set of tools across AI, developer experience, and
              everyday software — each one built to be useful in the real loop.
            </p>
          </motion.div>

          {lead && (
            <motion.article
              {...fade}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="group relative min-h-[70svh] overflow-hidden border hairline bg-[#0b0d0e]"
            >
              {lead.image ? (
                <Image
                  src={lead.image}
                  alt={`${lead.name} project visual`}
                  fill
                  priority={false}
                  sizes="100vw"
                  className="object-cover opacity-70 transition duration-1000 ease-out group-hover:scale-[1.025] group-hover:opacity-80"
                />
              ) : (
                <div className="absolute inset-0 mission-grid" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/10" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/25 to-transparent" />

              <div className="relative flex min-h-[70svh] max-w-3xl flex-col justify-end p-6 md:p-10 lg:p-14">
                <div className="mb-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-white/[0.6]">
                  <span className="text-[var(--signal)]">{lead.num}</span>
                  <span>{lead.eyebrow ?? lead.meta}</span>
                </div>
                <h3 className="text-[clamp(3.2rem,8vw,7.5rem)] font-medium leading-[0.88] tracking-[-0.06em]">
                  {lead.name}
                </h3>
                <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-white/[0.7] md:text-xl">
                  {lead.description}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={lead.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mission-button mission-button--solid"
                    aria-label={`Open ${lead.name} on GitHub`}
                  >
                    View project <span aria-hidden="true">↗</span>
                  </a>
                  <div className="flex flex-wrap gap-2">
                    {lead.tech.map((item) => (
                      <span
                        key={item}
                        className="border border-white/15 bg-black/20 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/[0.6] backdrop-blur"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          )}

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {rest.map((project, index) => (
              <motion.article
                key={project.name}
                {...fade}
                transition={{
                  duration: 0.65,
                  delay: Math.min(index * 0.06, 0.18),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative min-h-[32rem] overflow-hidden border hairline bg-[#0b0d0e]"
              >
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.name} project visual`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover opacity-55 transition duration-700 ease-out group-hover:scale-[1.035] group-hover:opacity-70"
                  />
                ) : (
                  <div className="absolute inset-0 mission-grid opacity-80" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6 font-mono text-[10px] uppercase tracking-[0.22em] text-white/[0.55] md:p-8">
                  <span>{project.num}</span>
                  <span>{project.eyebrow ?? project.meta}</span>
                </div>
                <div className="relative flex min-h-[32rem] flex-col justify-end p-6 md:p-8">
                  <h3 className="text-4xl font-medium tracking-[-0.045em] md:text-5xl">
                    {project.name}
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/[0.62] md:text-base">
                    {project.description}
                  </p>
                  <div className="mt-6 flex items-end justify-between gap-6">
                    <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/[0.45]">
                      {project.tech.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grid size-11 shrink-0 place-items-center border border-white/25 text-lg transition duration-300 group-hover:border-[var(--signal)] group-hover:bg-[var(--signal)] group-hover:text-black"
                      aria-label={`Open ${project.name} on GitHub`}
                    >
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 flex justify-end">
            <a
              href="https://github.com/uniStark?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="mission-button"
            >
              Explore all repositories <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
