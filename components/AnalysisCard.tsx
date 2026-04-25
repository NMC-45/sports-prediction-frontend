import { Fixture } from "@/lib/types";
import { teamById, findH2H } from "@/lib/data";
import { predict, formScore } from "@/lib/analysis";

export default function AnalysisCard({ fixture }: { fixture: Fixture }) {
  const home = teamById(fixture.homeId);
  const away = teamById(fixture.awayId);
  const p = predict(fixture);
  const h2h = findH2H(home.id, away.id);
  const fH = formScore(home.form);
  const fA = formScore(away.form);

  return (
    <div className="grid lg:grid-cols-3 gap-5">
      <section className="lg:col-span-2 glass-strong p-7">
        <header className="flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-white/45">
              {fixture.competition}
            </div>
            <h2 className="font-display text-2xl mt-1">
              {home.name} <span className="text-white/30">vs</span> {away.name}
            </h2>
          </div>
          <span className="chip bg-gold-500/10 text-gold-400 border border-gold-500/20">
            Pick · {p.pick === "H" ? home.short : p.pick === "A" ? away.short : "Draw"}
          </span>
        </header>

        <div className="mt-6 grid grid-cols-3 gap-2">
          <ProbCell label={home.short} v={p.homeWinProb} hl={p.pick === "H"} />
          <ProbCell label="Draw" v={p.drawProb} hl={p.pick === "D"} />
          <ProbCell label={away.short} v={p.awayWinProb} hl={p.pick === "A"} />
        </div>

        <div className="mt-7 grid sm:grid-cols-2 gap-5">
          <Metric
            label="Projected score"
            value={`${p.expectedHome.toFixed(1)} — ${p.expectedAway.toFixed(1)}`}
            sub="Poisson-style xG/xPts"
          />
          <Metric
            label="Confidence"
            value={`${Math.round(p.confidence * 100)}%`}
            sub={`Edge over 2nd pick: ${p.edge}pp`}
          />
          <Metric
            label="Form gap"
            value={`${Math.round((fH - fA) * 100)}pp`}
            sub={`${home.short} ${(fH * 100).toFixed(0)}% · ${away.short} ${(fA * 100).toFixed(0)}%`}
          />
          <Metric
            label="Elo gap"
            value={`${home.rating - away.rating > 0 ? "+" : ""}${home.rating - away.rating}`}
            sub={`${home.short} ${home.rating} · ${away.short} ${away.rating}`}
          />
        </div>

        <div className="mt-7">
          <div className="text-[11px] uppercase tracking-[0.18em] text-white/45 mb-3">
            Analyst rationale
          </div>
          <ul className="space-y-2 text-white/75 text-sm">
            {p.rationale.map((r, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-gold-400">◆</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <aside className="space-y-5">
        <div className="glass p-5">
          <div className="text-[11px] uppercase tracking-[0.18em] text-white/45">
            Recent form (last 5)
          </div>
          <FormRow label={home.short} form={home.form} />
          <FormRow label={away.short} form={away.form} />
        </div>

        {h2h && (
          <div className="glass p-5">
            <div className="text-[11px] uppercase tracking-[0.18em] text-white/45">
              Head-to-head · last {h2h.played}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Bar
                color="bg-gold-400"
                label={`${home.short} ${h2h.homeWins}`}
                value={h2h.homeWins}
                total={h2h.played}
              />
              <Bar
                color="bg-white/30"
                label={`Draw ${h2h.draws}`}
                value={h2h.draws}
                total={h2h.played}
              />
              <Bar
                color="bg-emerald-glow"
                label={`${away.short} ${h2h.awayWins}`}
                value={h2h.awayWins}
                total={h2h.played}
              />
            </div>
            <div className="mt-3 text-[11px] uppercase tracking-[0.18em] text-white/45">
              Last 5 meetings
            </div>
            <div className="mt-1.5 flex gap-1.5">
              {h2h.lastFive.map((r, i) => (
                <span
                  key={i}
                  className={`w-7 h-7 rounded-md grid place-items-center text-[10px] font-mono border ${
                    r === "H"
                      ? "bg-gold-500/15 border-gold-500/30 text-gold-400"
                      : r === "A"
                      ? "bg-emerald-glow/15 border-emerald-glow/30 text-emerald-glow"
                      : "bg-white/5 border-white/15 text-white/60"
                  }`}
                >
                  {r}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="glass p-5">
          <div className="text-[11px] uppercase tracking-[0.18em] text-white/45">
            Risk indicators
          </div>
          <RiskRow label="Home injury index" v={home.injuriesIndex} />
          <RiskRow label="Away injury index" v={away.injuriesIndex} />
          <RiskRow
            label="Home advantage"
            v={fixture.venue === "home" ? home.homeAdvantage : 0}
          />
        </div>
      </aside>
    </div>
  );
}

function ProbCell({ label, v, hl }: { label: string; v: number; hl?: boolean }) {
  return (
    <div
      className={`rounded-xl p-4 border ${
        hl
          ? "border-gold-500/35 bg-gold-500/[0.07]"
          : "border-white/8 bg-white/[0.03]"
      }`}
    >
      <div className="text-[11px] uppercase tracking-[0.18em] text-white/45">
        {label}
      </div>
      <div
        className={`font-display text-3xl mt-1 ${
          hl ? "text-gradient-gold" : "text-white/85"
        }`}
      >
        {Math.round(v * 100)}%
      </div>
      <div className="mt-2 h-1 rounded-full bg-white/5 overflow-hidden">
        <div
          className={`h-full rounded-full ${
            hl ? "bg-gradient-to-r from-gold-400 to-gold-600" : "bg-white/30"
          }`}
          style={{ width: `${v * 100}%` }}
        />
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-xl p-4 bg-white/[0.03] border border-white/8">
      <div className="text-[11px] uppercase tracking-[0.18em] text-white/45">
        {label}
      </div>
      <div className="font-display text-2xl mt-1 text-white">{value}</div>
      {sub && <div className="text-[11px] text-white/45 mt-0.5">{sub}</div>}
    </div>
  );
}

function FormRow({
  label,
  form,
}: {
  label: string;
  form: ("W" | "D" | "L")[];
}) {
  return (
    <div className="mt-3 flex items-center justify-between">
      <span className="text-sm text-white/75 font-medium">{label}</span>
      <div className="flex gap-1.5">
        {form.slice(0, 5).map((r, i) => (
          <span
            key={i}
            className={`w-7 h-7 rounded-md grid place-items-center text-[10px] font-mono border ${
              r === "W"
                ? "bg-emerald-glow/15 border-emerald-glow/30 text-emerald-glow"
                : r === "L"
                ? "bg-crimson-glow/15 border-crimson-glow/30 text-crimson-glow"
                : "bg-white/5 border-white/15 text-white/60"
            }`}
          >
            {r}
          </span>
        ))}
      </div>
    </div>
  );
}

function Bar({
  color,
  value,
  total,
  label,
}: {
  color: string;
  value: number;
  total: number;
  label: string;
}) {
  const pct = (value / Math.max(total, 1)) * 100;
  return (
    <div className="flex-1">
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <div className={`h-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <div className="text-[11px] text-white/55 mt-1">{label}</div>
    </div>
  );
}

function RiskRow({ label, v }: { label: string; v: number }) {
  const pct = Math.round(v * 100);
  return (
    <div className="mt-3">
      <div className="flex items-center justify-between text-xs text-white/55">
        <span>{label}</span>
        <span className="font-mono text-white/85">{pct}%</span>
      </div>
      <div className="mt-1.5 h-1.5 rounded-full bg-white/5 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-gold-400 to-crimson-glow"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
