import Hero from "@/components/Hero";
import SportTabs from "@/components/SportTabs";
import PerformanceChart from "@/components/PerformanceChart";
import { UPCOMING } from "@/lib/data";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-6">
        <PerformanceChart />
      </section>

      <SportTabs
        fixtures={UPCOMING}
        title="The board · upcoming fixtures"
        subtitle="Live model, every fixture, every sport"
      />

      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid lg:grid-cols-3 gap-5">
          <Pillar
            title="Past"
            kicker="Audit trail"
            body="Every settled fixture compared to the model's prior — hits, misses, calibration drift and Brier score, fully transparent."
            href="/results"
            cta="See results"
            tone="emerald"
          />
          <Pillar
            title="Current"
            kicker="Today's edge"
            body="Live probabilities, projected scorelines, confidence tiering and the analyst rationale behind every pick — updated continuously."
            href="/predictions"
            cta="Today's picks"
            tone="gold"
          />
          <Pillar
            title="Future"
            kicker="Forward curves"
            body="Tournament & playoff projections built from Monte Carlo over the same calibrated model — championships, seedings, scenarios."
            href="/analysis"
            cta="Open analysis"
            tone="violet"
          />
        </div>
      </section>
    </>
  );
}

function Pillar({
  title,
  kicker,
  body,
  href,
  cta,
  tone,
}: {
  title: string;
  kicker: string;
  body: string;
  href: string;
  cta: string;
  tone: "gold" | "emerald" | "violet";
}) {
  const ring =
    tone === "gold"
      ? "from-gold-400 to-gold-600"
      : tone === "emerald"
      ? "from-emerald-glow to-gold-400"
      : "from-violet-400 to-emerald-glow";
  return (
    <article className="glass p-7 hover:border-white/15 transition relative overflow-hidden">
      <div className={`absolute -top-px inset-x-0 h-px bg-gradient-to-r ${ring}`} />
      <div className="text-[11px] uppercase tracking-[0.2em] text-white/45">
        {kicker}
      </div>
      <h3 className="font-display text-3xl mt-1">
        {title === "Current" ? (
          <span className="text-gradient-gold">{title}</span>
        ) : title === "Past" ? (
          <span className="text-gradient-emerald">{title}</span>
        ) : (
          title
        )}
      </h3>
      <p className="mt-3 text-white/65 leading-relaxed text-sm">{body}</p>
      <Link
        href={href}
        className="mt-5 inline-flex items-center gap-1.5 text-sm text-white/85 hover:text-white"
      >
        {cta} <span aria-hidden>→</span>
      </Link>
    </article>
  );
}
