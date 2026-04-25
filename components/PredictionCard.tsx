import { Fixture } from "@/lib/types";
import { teamById } from "@/lib/data";
import { predict } from "@/lib/analysis";
import ConfidenceMeter from "./ConfidenceMeter";
import Link from "next/link";

export default function PredictionCard({ fixture }: { fixture: Fixture }) {
  const home = teamById(fixture.homeId);
  const away = teamById(fixture.awayId);
  const p = predict(fixture);
  const ko = new Date(fixture.kickoff);
  const dt = ko.toLocaleString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });

  const pickLabel =
    p.pick === "H" ? home.short : p.pick === "A" ? away.short : "Draw";

  return (
    <article className="glass p-5 hover:border-white/15 transition group relative overflow-hidden">
      <div
        className="absolute inset-x-0 -top-px h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${home.brand.primary}66, ${away.brand.primary}66, transparent)`,
        }}
      />

      <header className="flex items-center justify-between text-xs text-white/50">
        <span className="uppercase tracking-[0.18em]">{fixture.competition}</span>
        <span className="font-mono">{dt} UTC</span>
      </header>

      <div className="mt-5 flex items-center justify-between">
        <TeamColumn team={home} />
        <div className="text-center">
          <div className="font-display text-3xl text-gradient-gold">
            {p.expectedHome.toFixed(1)} — {p.expectedAway.toFixed(1)}
          </div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 mt-1">
            Projected
          </div>
        </div>
        <TeamColumn team={away} right />
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        <ProbBar
          label={home.short}
          value={p.homeWinProb}
          highlight={p.pick === "H"}
        />
        <ProbBar label="Draw" value={p.drawProb} highlight={p.pick === "D"} />
        <ProbBar
          label={away.short}
          value={p.awayWinProb}
          highlight={p.pick === "A"}
        />
      </div>

      <div className="mt-5">
        <ConfidenceMeter value={p.confidence} />
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="chip bg-gold-500/10 text-gold-400 border border-gold-500/20">
            Pick · {pickLabel}
          </span>
          <span className="chip bg-white/5 border border-white/10 text-white/65">
            Edge {p.edge}pp
          </span>
        </div>
        <Link
          href={`/analysis?fx=${fixture.id}`}
          className="text-xs text-white/55 hover:text-white"
        >
          Deep analysis →
        </Link>
      </div>
    </article>
  );
}

function TeamColumn({
  team,
  right,
}: {
  team: ReturnType<typeof teamById>;
  right?: boolean;
}) {
  return (
    <div
      className={`flex flex-col ${
        right ? "items-end text-right" : "items-start"
      } gap-1`}
    >
      <div
        className="w-11 h-11 rounded-xl grid place-items-center font-display text-base shadow-elite"
        style={{
          background: `linear-gradient(135deg, ${team.brand.primary}, ${team.brand.accent})`,
        }}
      >
        <span className="text-white drop-shadow-sm">{team.short}</span>
      </div>
      <div className="text-sm text-white/85 max-w-[120px] leading-tight">
        {team.name}
      </div>
      <div className="text-[10px] font-mono text-white/40">
        Elo {team.rating} · {team.form.slice(0, 3).join("")}
      </div>
    </div>
  );
}

function ProbBar({
  label,
  value,
  highlight,
}: {
  label: string;
  value: number;
  highlight?: boolean;
}) {
  const pct = Math.round(value * 100);
  return (
    <div
      className={`rounded-xl px-3 py-2 border ${
        highlight
          ? "border-gold-500/35 bg-gold-500/[0.07]"
          : "border-white/8 bg-white/[0.03]"
      }`}
    >
      <div className="flex items-center justify-between text-[11px] text-white/55 uppercase tracking-wider">
        <span>{label}</span>
        <span
          className={`font-mono ${
            highlight ? "text-gold-400" : "text-white/80"
          }`}
        >
          {pct}%
        </span>
      </div>
      <div className="mt-1.5 h-1 rounded-full bg-white/5 overflow-hidden">
        <div
          className={`h-full rounded-full ${
            highlight
              ? "bg-gradient-to-r from-gold-400 to-gold-600"
              : "bg-white/30"
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
