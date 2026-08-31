export type Project = {
  num: string;
  name: string;
  description: string;
  tech: string[];
  url: string;
  meta?: string;
  image?: string;
  eyebrow?: string;
};

export const projects: Project[] = [
  {
    num: "01",
    name: "fast-resume",
    description:
      "A fast TUI that indexes and searches coding-agent conversations, then resumes the right session.",
    tech: ["Python", "Tantivy", "TUI"],
    url: "https://github.com/uniStark/fast-resume",
    meta: "CLI / TUI",
    image: "/projects/fast-resume.png",
    eyebrow: "Unified agent session search",
  },
  {
    num: "02",
    name: "Todos",
    description:
      "A polished full-stack task system with AI assistance, analytics, PWA support, and secure multi-user workflows.",
    tech: ["Next.js", "TypeScript", "SQLite"],
    url: "https://github.com/uniStark/todos",
    meta: "Full-stack PWA",
    image: "/projects/todos-og.png",
    eyebrow: "Focused task operations",
  },
  {
    num: "03",
    name: "GitProfileLens",
    description:
      "A transparent GitHub portfolio audit that turns public profile gaps into prioritized, actionable improvements.",
    tech: ["JavaScript", "GitHub API", "Vercel"],
    url: "https://github.com/uniStark/gitprofilelens",
    meta: "Live web app",
    eyebrow: "Portfolio intelligence",
  },
  {
    num: "04",
    name: "Fluent",
    description:
      "An AI language-learning kit that turns Claude Code into an adaptive tutor with spaced repetition and progress tracking.",
    tech: ["Claude Code", "Python", "Bash"],
    url: "https://github.com/uniStark/fluent",
    meta: "Learning kit",
    eyebrow: "Adaptive language practice",
  },
  {
    num: "05",
    name: "starks_skill",
    description:
      "A task-launcher skill for Claude Code and Codex with tiered workflow, PM-mode delegation, and optional review gates.",
    tech: ["Shell", "Codex", "Claude Code"],
    url: "https://github.com/uniStark/starks_skill",
    meta: "Workflow tooling",
    eyebrow: "Shipping discipline",
  },
];
