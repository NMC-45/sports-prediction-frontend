import { PAST, teamById } from "@/lib/data";

export default function ResultsTable() {
  const rows = [...PAST].sort(
    (a, b) =>
      new Date(b.fixture.kickoff).getTime() -
      new Date(a.fixture.kickoff).getTime()
  );

  return (
    <div className="glass overflow-hidden">
      <div className="px-6 py-4 flex items-center justify-between border-b border-white/5">
        <div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-white/45">
            Settled fixtures
          </div>
          <div className="font-display text-xl">Past outcomes vs. model</div>
        </div>
        <div className="flex gap-2">
          <span className="chip bg-emerald-glow/10 text-emerald-glow border border-emerald-glow/20">
            Hit
          </span>
          <span className="chip bg-crimson-glow/10 text-crimson-glow border border-crimson-glow/20">
            Miss
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-[11px] uppercase tracking-[0.18em] text-white/40">
            <tr className="border-b border-white/5">
              <th className="text-left px-6 py-3 font-medium">Date</th>
              <th className="text-left px-6 py-3 font-medium">Competition</th>
              <th className="text-left px-6 py-3 font-medium">Match</th>
              <th className="text-left px-6 py-3 font-medium">Final</th>
              <th className="text-left px-6 py-3 font-medium">Model</th>
              <th className="text-left px-6 py-3 font-medium">Conf.</th>
              <th className="text-left px-6 py-3 font-medium">Result</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {rows.map(({ fixture: f, result: r }) => {
              const h = teamById(f.homeId);
              const a = teamById(f.awayId);
              return (
                <tr
                  key={f.id}
                  className="hover:bg-white/[0.02] transition"
                >
                  <td className="px-6 py-3 font-mono text-white/55">
                    {f.kickoff.slice(0, 10)}
                  </td>
                  <td className="px-6 py-3 text-white/70">{f.competition}</td>
                  <td className="px-6 py-3 text-white/90">
                    {h.short} <span className="text-white/30">vs</span> {a.short}
                  </td>
                  <td className="px-6 py-3 font-mono text-white">
                    {r.homeScore}–{r.awayScore}
                  </td>
                  <td className="px-6 py-3 font-mono text-white/70">
                    {r.predictedHome}–{r.predictedAway}
                  </td>
                  <td className="px-6 py-3 font-mono text-white/70">
                    {Math.round(r.modelConfidence * 100)}%
                  </td>
                  <td className="px-6 py-3">
                    {r.hit ? (
                      <span className="chip bg-emerald-glow/10 text-emerald-glow border border-emerald-glow/20">
                        ✓ Hit
                      </span>
                    ) : (
                      <span className="chip bg-crimson-glow/10 text-crimson-glow border border-crimson-glow/20">
                        ✕ Miss
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
