import SportTabs from "@/components/SportTabs";
import { UPCOMING } from "@/lib/data";
import { predict } from "@/lib/analysis";

export default function PredictionsPage() {
  const sorted = [...UPCOMING].sort(
    (a, b) => predict(b).confidence - predict(a).confidence
  );
  const top = sorted[0];
  const tp = predict(top);

  return (
    <>
      <section className="relative">
        <div className="absolute inset-0 bg-grid-faint [background-size:48px_48px] opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6 pt-14 pb-4">
          <div className="chip bg-white/5 border border-white/10 text-white/60 mb-3">
            <span className="w-1 h-1 rounded-full bg-gold-400" />
            Live · Calibrated · Multi-sport
          </div>
          <h1 className="font-display text-4xl md:text-5xl">
            Today's <span className="text-gradient-gold">edge</span>
          </h1>
          <p className="mt-3 text-white/60 max-w-2xl">
            Ranked by model confidence. Each card carries a full probability
            decomposition, projected score and analyst rationale.
          </p>

          <div className="mt-7 glass-strong p-6 grid md:grid-cols-3 gap-6">
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-white/45">
                Top conviction
              </div>
              <div className="font-display text-2xl mt-1">
                <span className="text-gradient-gold">
                  {Math.round(tp.confidence * 100)}%
                </span>
              </div>
              <div className="text-white/55 text-sm">
                {top.competition}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-white/45">
                Average confidence
              </div>
              <div className="font-display text-2xl mt-1 text-white">
                {Math.round(
                  (UPCOMING.reduce((s, f) => s + predict(f).confidence, 0) /
                    UPCOMING.length) *
                    100
                )}
                %
              </div>
              <div className="text-white/55 text-sm">
                across {UPCOMING.length} fixtures
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-white/45">
                Sports active
              </div>
              <div className="font-display text-2xl mt-1 text-white">4</div>
              <div className="text-white/55 text-sm">
                Football · Basketball · Tennis · NFL
              </div>
            </div>
          </div>
        </div>
      </section>

      <SportTabs
        fixtures={sorted}
        title="All upcoming · ranked"
        subtitle="Confidence-sorted board"
      />
    </>
  );
}
