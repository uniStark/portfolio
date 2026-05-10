export type Project = {
  num: string;
  name: string;
  description: string;
  tech: string[];
  url: string;
  meta?: string;
};

export const projects: Project[] = [
  {
    num: "01",
    name: "TokenUsed",
    description:
      "UsageBoard plugins aggregating Claude Code · Gemini · Codex CLI token usage into one macOS menu-bar dashboard.",
    tech: ["Python", "Swift", "macOS"],
    url: "https://github.com/uniStark/token-used",
    meta: "v0.1.0",
  },
  {
    num: "02",
    name: "openwaner",
    description:
      "Open blueprint for a local AI chief-of-staff with persona routing, memory layers, and safe execution rules.",
    tech: ["AI", "Concept"],
    url: "https://github.com/uniStark/openwaner",
    meta: "Vision",
  },
  {
    num: "03",
    name: "get-jobs-boss",
    description:
      "Auto-apply on Boss直聘 — one of a small get-jobs-* family covering Lagou, 51job, Boss.",
    tech: ["Java", "Automation"],
    url: "https://github.com/uniStark/get-jobs-boss",
    meta: "★ 56",
  },
  {
    num: "04",
    name: "taobao-buyer",
    description:
      "Auto-purchase / 秒杀 on Taobao — built for milliseconds and resilience.",
    tech: ["Java", "Automation"],
    url: "https://github.com/uniStark/taobao-buyer",
    meta: "★ 24",
  },
  {
    num: "05",
    name: "Todos",
    description:
      "A next-gen TypeScript todo list — opinionated, minimal, fast.",
    tech: ["TypeScript", "Next.js"],
    url: "https://github.com/uniStark/todos",
    meta: "★ 4",
  },
];
