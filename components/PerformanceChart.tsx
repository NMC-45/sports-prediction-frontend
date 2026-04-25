import { backtest } from "@/lib/analysis";

export default function PerformanceChart() {
  const bt = backtest();
  const w = 640;
  const h = 220;
  const padX = 40;
  const padY = 30;
  const points = bt.trend.map((t, i) => {
    const x = padX + (i / Math.max(bt.trend.length - 1, 1)) * (w - padX * 2);
    const y = padY + (1 - t.cumulativeAcc) * (h - padY * 2);
    return { x, y, t };
  });
  const path = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");
  const area = `${path} L ${points[points.length - 1]?.x ?? padX} ${h - padY} L ${padX} ${h - padY} Z`;

  return (
    <div className="glass p-6">
      <header className="flex items-center justify-between mb-4">
        <div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-white/45">
            Cumulative model accuracy
          </div>
          <div className="font-display text-2xl mt-1">
            <span className="text-gradient-gold">
              {(bt.accuracy * 100).toFixed(1)}%
            </span>
            <span className="text-white/40 text-base ml-2">
              over {bt.totalGames} settled
            </span>
          </div>
        </div>
        <span className="chip bg-emerald-glow/10 text-emerald-glow border border-emerald-glow/20">
          Brier {bt.brierScore.toFixed(2)}
        </span>
      </header>

      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
        <defs>
          <linearGradient id="apex-grad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#e6b94a" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#e6b94a" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="apex-line" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#22d39a" />
            <stop offset="100%" stopColor="#f5d27a" />
          </linearGradient>
        </defs>

        {[0, 0.25, 0.5, 0.75, 1].map((g, i) => {
          const y = padY + (1 - g) * (h - padY * 2);
          return (
            <g key={i}>
              <line
                x1={padX}
                x2={w - padX}
                y1={y}
                y2={y}
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="2 4"
              />
              <text
                x={padX - 8}
                y={y + 3}
                fontSize="9"
                fill="rgba(255,255,255,0.35)"
                textAnchor="end"
                fontFamily="monospace"
              >
                {Math.round(g * 100)}%
              </text>
            </g>
          );
        })}

        <path d={area} fill="url(#apex-grad)" />
        <path d={path} fill="none" stroke="url(#apex-line)" strokeWidth="2.5" />

        {points.map((p, i) => (
          <g key={i}>
            <circle
              cx={p.x}
              cy={p.y}
              r="3.5"
              fill="#0a0e1a"
              stroke="#f5d27a"
              strokeWidth="1.5"
            />
          </g>
        ))}
      </svg>

      <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3">
        {bt.bySport.map((s) => (
          <div key={s.sport} className="rounded-xl bg-white/[0.03] border border-white/8 p-3">
            <div className="text-[11px] uppercase tracking-[0.18em] text-white/45">
              {s.sport}
            </div>
            <div className="mt-1 font-display text-xl text-white">
              {(s.accuracy * 100).toFixed(0)}%
            </div>
            <div className="text-[11px] text-white/50">{s.n} games</div>
          </div>
        ))}
      </div>
    </div>
  );
}
