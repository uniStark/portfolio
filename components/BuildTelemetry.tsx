"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { projects } from "@/lib/projects";

type ProjectRecord = (typeof projects)[number];
type TelemetryKey = "fast-resume" | "todos" | "gitprofilelens";

type TelemetryCard = {
  project: ProjectRecord;
  image?: string;
  eyebrow: string;
  metric: string;
};

const metricByKey: Record<TelemetryKey, string> = {
  "fast-resume": "Context, recovered",
  todos: "One next action",
  gitprofilelens: "Signal, clarified",
};

function projectFor(key: TelemetryKey): ProjectRecord | undefined {
  return projects.find((project) => {
    const normalized = project.name.toLowerCase().replace(/\s+/g, "-");
    return normalized === key || normalized.replace(/_/g, "-") === key;
  });
}

const telemetryCards: TelemetryCard[] = (Object.keys(metricByKey) as TelemetryKey[]).flatMap(
  (key) => {
    const project = projectFor(key);
    if (!project) return [];

    return [
      {
        project,
        image: project.image,
        eyebrow: project.eyebrow ?? project.meta ?? "",
        metric: metricByKey[key],
      },
    ];
  },
);

export default function BuildTelemetry() {
  return (
    <section
      id="telemetry"
      aria-labelledby="telemetry-heading"
      className="relative overflow-hidden border-t border-white/[0.08] bg-black px-6 py-24 md:px-10 md:py-32"
    >
      <div className="site-shell relative">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 flex flex-col justify-between gap-8 md:mb-16 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="section-kicker">Build telemetry</p>
            <h2
              id="telemetry-heading"
              className="mt-7 max-w-[12ch] text-balance text-4xl font-light leading-[1.03] tracking-[-0.035em] text-white sm:text-5xl md:text-6xl"
            >
              Systems in motion.
            </h2>
          </div>
          <p className="max-w-xs border-l border-accent/70 pl-4 text-sm leading-6 text-white/[0.55] md:mb-1">
            A small flight log of products built to solve a real recurring
            problem. Open the source, inspect the assumptions, take what helps.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {telemetryCards.map(({ project, image, eyebrow, metric }, index) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group overflow-hidden border border-white/[0.12] bg-[#090b09]"
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.name} on GitHub`}
                className="block h-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#111311]">
                  {image ? (
                    <Image
                      src={image}
                      alt={`${project.name} project preview`}
                      fill
                      priority={index === 0}
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div aria-hidden="true" className="absolute inset-0 mission-grid opacity-80" />
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/[0.65] md:p-5">
                    <span>{eyebrow}</span>
                    <span>{project.num}</span>
                  </div>
                  <span className="absolute bottom-4 right-4 inline-flex size-9 translate-y-2 items-center justify-center border border-white/[0.35] bg-black/25 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:bottom-5 md:right-5">
                    <span aria-hidden="true">↗</span>
                  </span>
                </div>

                <div className="flex min-h-[14rem] flex-col p-5 md:min-h-[16rem] md:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-2xl font-light tracking-[-0.025em] text-white transition-colors duration-300 group-hover:text-accent">
                      {project.name}
                    </h3>
                    {project.meta ? (
                      <span className="shrink-0 pt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/40">
                        {project.meta}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-4 max-w-sm text-sm leading-6 text-white/[0.58]">
                    {project.description}
                  </p>
                  <div className="mt-auto flex items-end justify-between gap-4 pt-7">
                    <ul
                      aria-label={`${project.name} technologies`}
                      className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/[0.38]"
                    >
                      {project.tech.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-accent/80">
                      {metric}
                    </span>
                  </div>
                </div>
              </a>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 flex justify-end md:mt-12">
          <a
            href="https://github.com/uniStark"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border-b border-white/20 pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60 transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            See the full flight log
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            >
              ↗
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
