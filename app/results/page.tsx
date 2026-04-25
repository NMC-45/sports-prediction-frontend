import PerformanceChart from "@/components/PerformanceChart";
import ResultsTable from "@/components/ResultsTable";
import { backtest } from "@/lib/analysis";

export default function ResultsPage() {
  const bt = backtest();
  return (
    <section className="mx-auto max-w-7xl px-6 py-14 space-y-10">
      <header>
        <div className="chip bg-white/5 border border-white/10 text-white/60 mb-3">
          <span className="w-1 h-1 rounded-full bg-emerald-glow" />
          Audit trail · Transparent calibration
        </div>
        <h1 className="font-display text-4xl md:text-5xl">
          Past <span className="text-gradient-emerald">outcomes</span>
        </h1>
        <p className="mt-3 text-white/60 max-w-2xl">
          Every fixture the model has called — graded against the final score.
          Full transparency on hits, misses and calibration over time.
        </p>
      </header>

      <div className="grid md:grid-cols-4 gap-3">
        <Kpi label="Total settled" value={`${bt.totalGames}`} />
        <Kpi label="Hits" value={`${bt.hits}`} accent="emerald" />
        <Kpi label="Accuracy" value={`${(bt.accuracy * 100).toFixed(1)}%`} accent="gold" />
        <Kpi label="Brier score" value={bt.brierScore.toFixed(2)} />
      </div>

      <PerformanceChart />
      <ResultsTable />
    </section>
  );
}

function Kpi({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "gold" | "emerald";
}) {
  return (
    <div className="glass p-5">
      <div className="text-[11px] uppercase tracking-[0.18em] text-white/45">
        {label}
      </div>
      <div
        className={`font-display text-3xl mt-1 ${
          accent === "gold"
            ? "text-gradient-gold"
            : accent === "emerald"
            ? "text-gradient-emerald"
            : "text-white"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
