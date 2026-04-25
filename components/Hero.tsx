import Link from "next/link";
import { backtest } from "@/lib/analysis";

export default function Hero() {
  const bt = backtest();
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-faint [background-size:48px_48px] opacity-30" />
      <div className="absolute -top-40 -left-32 w-[420px] h-[420px] bg-radial-gold blur-2xl" />
      <div className="absolute -bottom-32 -right-32 w-[480px] h-[480px] bg-radial-emerald blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-20 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 animate-rise">
          <div className="chip bg-white/5 border border-white/10 text-white/70 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
            Premium · Elite tier · Calibrated daily
          </div>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
            Sports prediction,
            <br />
            <span className="text-gradient-gold">engineered like a hedge fund.</span>
          </h1>
          <p className="mt-6 text-white/65 text-lg max-w-2xl leading-relaxed">
            ApexPredict fuses Elo ratings, weighted recent form, head‑to‑head
            history, injury indices and venue physics into a single
            probabilistic verdict — for fixtures past, present and future.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/predictions" className="btn-primary">
              View Today's Edge
              <span aria-hidden>→</span>
            </Link>
            <Link href="/analysis" className="btn-ghost">
              See the Methodology
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <Stat label="Model accuracy" value={`${(bt.accuracy * 100).toFixed(1)}%`} accent="gold" />
            <Stat label="Brier score" value={bt.brierScore.toFixed(2)} accent="emerald" />
            <Stat label="Sports covered" value="4" />
            <Stat label="Avg confidence" value={`${(bt.avgConfidence * 100).toFixed(0)}%`} />
          </div>
        </div>

        <div className="lg:col-span-5 animate-rise">
          <HeroCard />
        </div>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "gold" | "emerald";
}) {
  return (
    <div className="stat-tile">
      <div className="text-[11px] uppercase tracking-[0.18em] text-white/45">
        {label}
      </div>
      <div
        className={`mt-1 font-display text-2xl ${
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

function HeroCard() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 bg-radial-gold blur-2xl opacity-60" />
      <div className="relative gold-border rounded-3xl p-6 shadow-elite">
        <div className="flex items-center justify-between">
          <div className="chip bg-emerald-glow/10 text-emerald-glow border border-emerald-glow/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-glow animate-pulseSoft" />
            Featured pick
          </div>
          <div className="text-[10px] font-mono text-white/40">apex-7b · v4.7</div>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <Side name="Manchester City" code="MCI" rating={2080} />
          <div className="text-center px-2">
            <div className="font-display text-3xl text-gradient-gold">2 — 1</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 mt-1">
              Projected
            </div>
          </div>
          <Side name="Real Madrid" code="RMA" rating={2110} right />
        </div>

        <div className="mt-6 grid grid-cols-3 gap-2 text-center">
          <Prob label="MCI" v={48} accent />
          <Prob label="Draw" v={26} />
          <Prob label="RMA" v={26} />
        </div>

        <div className="mt-5 divider-soft" />

        <ul className="mt-4 space-y-2 text-sm text-white/70">
          <li>• Home advantage uplift +5.6% win prob.</li>
          <li>• Last 5 form: WWDWW vs WWWDW.</li>
          <li>• H2H last 8: 3–2–3 — high variance fixture.</li>
        </ul>

        <div className="mt-6 flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-white/40">
              Confidence
            </div>
            <div className="font-mono text-white/90 text-lg">71%</div>
          </div>
          <div className="w-1/2 h-2 rounded-full bg-white/5 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold-400 via-gold-500 to-emerald-glow"
              style={{ width: "71%" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Side({
  name,
  code,
  rating,
  right,
}: {
  name: string;
  code: string;
  rating: number;
  right?: boolean;
}) {
  return (
    <div className={`flex flex-col ${right ? "items-end" : "items-start"} gap-1`}>
      <div className="w-12 h-12 rounded-xl gold-border grid place-items-center font-display text-lg">
        {code}
      </div>
      <div className="text-sm text-white/85">{name}</div>
      <div className="text-[10px] font-mono text-white/40">Elo {rating}</div>
    </div>
  );
}

function Prob({ label, v, accent }: { label: string; v: number; accent?: boolean }) {
  return (
    <div
      className={`rounded-xl p-3 border ${
        accent
          ? "border-gold-500/30 bg-gold-500/[0.06]"
          : "border-white/8 bg-white/[0.03]"
      }`}
    >
      <div className="text-[10px] uppercase tracking-[0.16em] text-white/45">
        {label}
      </div>
      <div
        className={`font-display text-xl ${
          accent ? "text-gradient-gold" : "text-white/85"
        }`}
      >
        {v}%
      </div>
    </div>
  );
}
