export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t hairline bg-[#030403]">
      <div className="site-gutter py-8 md:py-10">
        <div className="site-shell flex flex-col gap-5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/[0.38] sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {year} Adrian Stark <span className="mx-2 text-white/20">/</span>{" "}
            Built in China
          </div>
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-[var(--signal)] signal-glow" />
            Systems nominal
          </div>
        </div>
      </div>
    </footer>
  );
}
