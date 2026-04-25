import { PAST, teamById } from "@/lib/data";

export default function LiveTicker() {
  const items = PAST.slice(0, 7).map((p) => {
    const h = teamById(p.fixture.homeId);
    const a = teamById(p.fixture.awayId);
    return {
      label: `${h.short} ${p.result.homeScore}–${p.result.awayScore} ${a.short}`,
      hit: p.result.hit,
      conf: Math.round(p.result.modelConfidence * 100),
      sport: p.fixture.sport.toUpperCase(),
    };
  });

  return (
    <div className="border-y border-white/5 bg-gradient-to-r from-ink-950 via-ink-900 to-ink-950 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 py-2.5 flex items-center gap-4 text-xs">
        <span className="chip bg-gold-500/10 text-gold-400 border border-gold-500/20 shrink-0">
          ● Settled
        </span>
        <div className="flex gap-6 overflow-hidden whitespace-nowrap">
          {items.concat(items).map((it, i) => (
            <span key={i} className="flex items-center gap-2 text-white/70">
              <span className="text-white/40 font-mono text-[10px]">{it.sport}</span>
              <span className="font-medium text-white/90">{it.label}</span>
              <span
                className={`font-mono ${
                  it.hit ? "text-emerald-glow" : "text-crimson-glow"
                }`}
              >
                {it.hit ? "✓" : "✕"} {it.conf}%
              </span>
              <span className="text-white/15">·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
