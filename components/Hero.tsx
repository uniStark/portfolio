import ParticleField from "@/components/ParticleField";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden bg-black text-white"
    >
      {/* Original vector scene keeps the hero self-contained and brand-owned. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 scale-[1.02] bg-cover bg-[center_62%]"
        style={{ backgroundImage: "url('/hero-orbit.svg')" }}
      />
      <ParticleField />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
        <div className="absolute left-[58%] top-[18%] size-[clamp(18rem,42vw,42rem)] -translate-x-1/2 rounded-full border border-accent/20 shadow-[0_0_100px_rgba(124,224,211,0.08)]" />
        <div className="absolute left-[58%] top-[18%] size-[clamp(12rem,28vw,28rem)] -translate-x-1/2 rounded-full border border-white/10" />
        <div className="absolute left-[58%] top-[18%] size-2 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_30px_8px_rgba(124,224,211,0.7)]" />
      </div>

      {/* Separate scrims keep the type readable over both bright and dark artwork. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_72%_28%,rgba(124,224,211,0.13),transparent_42%),linear-gradient(115deg,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.12)_55%,rgba(0,0,0,0.48)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-[linear-gradient(to_bottom,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0.02)_32%,rgba(0,0,0,0.12)_54%,rgba(0,0,0,0.94)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[3] opacity-25 mix-blend-screen"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "linear-gradient(to bottom, black 0%, transparent 85%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, transparent 85%)",
        }}
      />

      <div className="relative z-10 flex min-h-[100svh] flex-col px-5 pb-7 pt-24 md:px-10 md:pb-10 md:pt-28">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between font-mono text-[9px] uppercase tracking-[0.24em] text-white/55 md:text-[10px]">
          <span className="inline-flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-accent shadow-[0_0_14px_rgba(94,234,212,0.9)]" />
            System online
          </span>
          <span className="hidden sm:inline">Independent build lab · 2026 → ∞</span>
          <span>CN / UTC+8</span>
        </div>

        <div className="mx-auto mt-auto grid w-full max-w-[1440px] grid-cols-1 items-end gap-10 pb-5 pt-24 md:grid-cols-12 md:gap-8 md:pb-7">
          <div className="md:col-span-8">
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
              01 / Mission · Adrian Stark · @0xuniStark
            </p>
            <h1 className="text-balance text-[clamp(4.5rem,13vw,11rem)] font-medium leading-[0.78] tracking-[-0.07em] text-white drop-shadow-[0_5px_30px_rgba(0,0,0,0.45)]">
              Stark<span className="text-accent">.</span>
            </h1>
            <p className="mt-5 max-w-xl font-mono text-[10px] uppercase tracking-[0.25em] text-white/45">
              Human intelligence × machine velocity
            </p>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/75 md:mt-10 md:text-2xl md:leading-snug">
              AI engineer and founder building useful systems, creative tools,
              and the next mission worth shipping.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
              <a
                href="#projects"
                className="group inline-flex min-h-11 items-center gap-4 bg-white px-5 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-black transition-colors hover:bg-accent"
              >
                Explore builds
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="mailto:beammstark@gmail.com"
                className="group inline-flex min-h-11 items-center gap-4 border border-white/45 bg-black/15 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-white backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
              >
                Start a conversation
                <span className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
              </a>
            </div>
          </div>

          <aside className="hidden border-l border-white/25 pl-5 md:col-span-3 md:col-start-10 md:block">
            <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-white/45">
              Current coordinates
            </p>
            <dl className="mt-5 space-y-4 font-mono text-[10px] uppercase tracking-[0.2em]">
              <div>
                <dt className="text-white/40">Focus</dt>
                <dd className="mt-1 text-white/80">AI-native products</dd>
              </div>
              <div>
                <dt className="text-white/40">Mode</dt>
                <dd className="mt-1 text-white/80">Solo / high leverage</dd>
              </div>
              <div>
                <dt className="text-white/40">Signal</dt>
                <dd className="mt-1 text-accent">Open to collaboration</dd>
              </div>
              <div className="mt-8 border-t border-white/15 pt-4">
                <dt className="text-white/40">Interaction</dt>
                <dd className="mt-1 text-white/80">Move · click · explore</dd>
              </div>
            </dl>
          </aside>
        </div>

        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-white/15 pt-4 font-mono text-[9px] uppercase tracking-[0.25em] text-white/50">
          <span>AI · Code · Craft</span>
          <a
            href="#mission"
            className="group inline-flex min-h-11 items-center gap-3 transition-colors hover:text-accent"
          >
            Scroll to mission
            <span className="text-base leading-none transition-transform group-hover:translate-y-1">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
