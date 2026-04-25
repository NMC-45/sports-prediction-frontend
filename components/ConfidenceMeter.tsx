export default function ConfidenceMeter({ value }: { value: number }) {
  const pct = Math.round(value * 100);
  const tier =
    pct >= 75 ? "Elite" : pct >= 60 ? "Strong" : pct >= 50 ? "Lean" : "Coin-flip";
  const color =
    pct >= 75
      ? "from-emerald-glow to-gold-400"
      : pct >= 60
      ? "from-gold-400 to-gold-600"
      : pct >= 50
      ? "from-gold-600 to-white/30"
      : "from-white/30 to-white/10";

  return (
    <div>
      <div className="flex items-center justify-between text-xs text-white/55">
        <span className="uppercase tracking-[0.18em]">Confidence · {tier}</span>
        <span className="font-mono text-white/85">{pct}%</span>
      </div>
      <div className="mt-1.5 h-2 rounded-full bg-white/5 overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
