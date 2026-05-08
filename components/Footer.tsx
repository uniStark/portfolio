export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="px-6 md:px-10 py-10 md:py-12 border-t border-white/[0.06]">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.25em] text-ink-dim">
        <div>
          © {year} Stark <span className="text-ink-dim/60 mx-1">·</span> Crafted
          on macOS
        </div>
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-accent animate-pulse-soft" />
          Powered by Vercel
        </div>
      </div>
    </footer>
  );
}
