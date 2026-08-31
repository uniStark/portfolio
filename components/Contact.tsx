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
    note: "Best for ideas, roles, and collaborations.",
  },
  {
    label: "GitHub",
    value: "@uniStark",
    href: "https://github.com/uniStark",
    note: "The source of truth for shipped work.",
  },
  {
    label: "X / Twitter",
    value: "@0xuniStark",
    href: "https://x.com/0xuniStark",
    note: "Build notes, experiments, and loose thoughts.",
  },
  {
    label: "Vercel",
    value: "Live deployments",
    href: "https://vercel.com/beammstark-2268",
    note: "The systems behind this little launchpad.",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="border-t hairline bg-[#050605]">
      <div className="site-gutter section-pad">
        <div className="site-shell">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-12%" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-8 md:grid-cols-12 md:gap-12"
          >
            <div className="md:col-span-4">
              <span className="section-kicker">05 / Open channel</span>
              <p className="mt-6 max-w-xs font-mono text-[10px] uppercase leading-relaxed tracking-[0.17em] text-white/42">
                Mission control is online
                <br />
                UTC+08 · China
              </p>
            </div>
            <div className="md:col-span-8">
              <h2 className="max-w-4xl text-balance text-[clamp(2.8rem,7vw,6.8rem)] font-medium leading-[0.92] tracking-[-0.055em]">
                Have a mission in mind?
                <span className="text-[var(--signal)]"> Let&apos;s talk.</span>
              </h2>
              <p className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-white/60 md:text-lg">
                I&apos;m open to ambitious AI products, thoughtful teams, and
                collaborations that turn a rough idea into something people
                can use.
              </p>
            </div>
          </motion.div>

          <ul className="mt-14 grid border border-white/[0.12] md:mt-20 md:grid-cols-2">
            {channels.map((channel, index) => (
              <motion.li
                key={channel.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8%" }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={[
                  "border-white/[0.12]",
                  index < channels.length - 1 ? "border-b" : "",
                  index % 2 === 0 ? "md:border-r" : "",
                  index >= channels.length - 2 ? "md:border-b-0" : "",
                ].join(" ")}
              >
                <a
                  href={channel.href}
                  target={channel.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    channel.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group block min-h-52 p-6 transition-colors duration-300 hover:bg-white/[0.045] md:p-8"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-white/[0.42]">
                    <span>{channel.label}</span>
                    <span className="text-lg text-white/50 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--signal)]">
                      ↗
                    </span>
                  </div>
                  <div className="mt-9 text-2xl font-medium tracking-[-0.04em] text-white/90 transition-colors duration-300 group-hover:text-[var(--signal)] md:text-3xl">
                    {channel.value}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-white/[0.45]">
                    {channel.note}
                  </p>
                </a>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
