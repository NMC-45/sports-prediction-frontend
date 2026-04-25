import AnalysisCard from "@/components/AnalysisCard";
import { UPCOMING, fixtureById } from "@/lib/data";
import Link from "next/link";

export default function AnalysisPage({
  searchParams,
}: {
  searchParams: { fx?: string };
}) {
  const fx = (searchParams?.fx && fixtureById(searchParams.fx)) || UPCOMING[0];

  return (
    <section className="mx-auto max-w-7xl px-6 py-14 space-y-8">
      <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="chip bg-white/5 border border-white/10 text-white/60 mb-3">
            <span className="w-1 h-1 rounded-full bg-gold-400" />
            Methodology · Transparent
          </div>
          <h1 className="font-display text-4xl md:text-5xl">
            Deep <span className="text-gradient-gold">analysis</span>
          </h1>
          <p className="mt-3 text-white/60 max-w-2xl">
            Click any fixture to load the full quant breakdown — Elo, form,
            head‑to‑head, venue physics and risk indicators.
          </p>
        </div>
        <FixturePicker active={fx.id} />
      </header>

      <AnalysisCard fixture={fx} />

      <div className="grid md:grid-cols-3 gap-5">
        <Method
          title="1. Elo expectancy"
          body="Each team carries a continuously calibrated Elo rating. Home venue adds an estimated boost equal to homeAdvantage × 70 Elo points."
        />
        <Method
          title="2. Form & H2H"
          body="Last-5 form is exponentially weighted. Head-to-head over the last meetings provides a small bias term against the Elo prior."
        />
        <Method
          title="3. Score model"
          body="Expected goals/points are blended from each side's attack vs the other's defence, then scaled by venue and current form."
        />
        <Method
          title="4. Confidence tiering"
          body="Confidence = 0.7 · top-prob + 0.3 · edge-vs-second + 0.05 floor. Tiers: Coin-flip · Lean · Strong · Elite."
        />
        <Method
          title="5. Brier calibration"
          body="We continually score how well our stated probabilities match observed outcomes. Lower Brier = better calibrated."
        />
        <Method
          title="6. Future projections"
          body="Tournament outcomes are simulated with Monte Carlo on the same engine — championships, seedings and counterfactuals."
        />
      </div>
    </section>
  );
}

function FixturePicker({ active }: { active: string }) {
  return (
    <div className="flex flex-wrap gap-2 max-w-xl">
      {UPCOMING.map((f) => (
        <Link
          key={f.id}
          href={`/analysis?fx=${f.id}`}
          className={`px-3 py-1.5 rounded-lg text-xs border transition ${
            f.id === active
              ? "bg-gradient-to-b from-gold-400 to-gold-600 text-ink-950 border-transparent shadow-glow"
              : "border-white/10 text-white/65 hover:border-white/25 hover:bg-white/5"
          }`}
        >
          {f.id.toUpperCase()} · {f.sport.slice(0, 3)}
        </Link>
      ))}
    </div>
  );
}

function Method({ title, body }: { title: string; body: string }) {
  return (
    <div className="glass p-5">
      <div className="font-display text-lg">{title}</div>
      <p className="text-sm text-white/65 mt-2 leading-relaxed">{body}</p>
    </div>
  );
}
