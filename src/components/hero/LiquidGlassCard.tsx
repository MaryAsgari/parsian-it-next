export default function LiquidGlassCard() {
  return (
    <div className="liquid-glass-card mx-auto mb-2 flex w-[200px] flex-col justify-center gap-2 px-4 py-5 text-center text-white">
      <span className="font-[family-name:var(--font-inter)] text-[14px] tracking-wide text-white/70">
        [ 2025 ]
      </span>
      <p className="font-[family-name:var(--font-inter)] text-[18px] leading-snug text-white">
        Taught by{' '}
        <span className="font-[family-name:var(--font-instrument-serif)] italic text-white">
          Industry
        </span>{' '}
        Professionals
      </p>
      <p className="font-[family-name:var(--font-inter)] text-[11px] leading-relaxed text-white/55">
        Learn from engineers who ship production code at top tech companies every day.
      </p>
    </div>
  );
}
