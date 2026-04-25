import { Fixture, Prediction, Result, Team } from "./types";
import { PAST, findH2H, teamById } from "./data";

/* ---------- Form ---------- */
export function formScore(form: ("W" | "D" | "L")[]): number {
  // Weighted: most recent worth more. Range ~0..1
  const w = [0.35, 0.25, 0.18, 0.13, 0.09];
  let s = 0;
  form.slice(0, 5).forEach((r, i) => {
    s += (r === "W" ? 1 : r === "D" ? 0.5 : 0) * (w[i] ?? 0.05);
  });
  return Math.min(1, Math.max(0, s));
}

/* ---------- Elo expected score ---------- */
export function eloExpected(rA: number, rB: number): number {
  return 1 / (1 + Math.pow(10, (rB - rA) / 400));
}

/* ---------- Core prediction ---------- */
export function predict(fixture: Fixture): Prediction {
  const home = teamById(fixture.homeId);
  const away = teamById(fixture.awayId);

  // 1. Base Elo expectancy
  const homeAdj =
    home.rating + (fixture.venue === "home" ? home.homeAdvantage * 70 : 0);
  const awayAdj = away.rating;
  const eloHome = eloExpected(homeAdj, awayAdj);

  // 2. Form modifier (-.12 .. +.12)
  const formDelta = (formScore(home.form) - formScore(away.form)) * 0.24;

  // 3. Injury modifier
  const injuryDelta = (away.injuriesIndex - home.injuriesIndex) * 0.1;

  // 4. H2H modifier
  const h2h = findH2H(home.id, away.id);
  let h2hDelta = 0;
  if (h2h) {
    const total = h2h.played || 1;
    h2hDelta = (h2h.homeWins - h2h.awayWins) / total * 0.08;
  }

  let pHome = clamp(eloHome + formDelta + injuryDelta + h2hDelta, 0.05, 0.92);
  // Draw probability: sport-aware
  const drawBase =
    fixture.sport === "football" ? 0.24 : fixture.sport === "nfl" ? 0.05 : 0.0;
  const certainty = Math.abs(pHome - 0.5) * 2; // 0 even, 1 dominant
  const pDraw = drawBase * (1 - certainty * 0.6);
  // renormalise
  const remaining = 1 - pDraw;
  const ratio = pHome / (pHome + (1 - pHome));
  pHome = remaining * ratio;
  const pAway = remaining - pHome;

  // 5. Expected scores (Poisson-ish)
  const pace =
    (home.scoredAvg + away.scoredAvg + home.concededAvg + away.concededAvg) / 4;
  const homeAttackVsAwayDef = (home.scoredAvg + away.concededAvg) / 2;
  const awayAttackVsHomeDef = (away.scoredAvg + home.concededAvg) / 2;
  const venueBoost = fixture.venue === "home" ? 1.06 : 1;
  const expHome = round1(homeAttackVsAwayDef * venueBoost * lerp(0.9, 1.1, formScore(home.form)));
  const expAway = round1(awayAttackVsHomeDef * lerp(0.9, 1.1, formScore(away.form)));

  // 6. Pick + confidence
  const probs = [
    { k: "H" as const, v: pHome },
    { k: "D" as const, v: pDraw },
    { k: "A" as const, v: pAway },
  ].sort((a, b) => b.v - a.v);
  const top = probs[0];
  const second = probs[1];
  const edge = (top.v - second.v) * 100;
  const confidence = clamp(top.v * 0.7 + (edge / 100) * 0.3 + 0.05, 0, 0.97);

  // 7. Rationale
  const rationale: string[] = [];
  rationale.push(
    `${home.short} Elo ${home.rating} vs ${away.short} ${away.rating} → base edge ${(eloHome * 100).toFixed(0)}%.`
  );
  rationale.push(
    `Recent form score: ${home.short} ${(formScore(home.form) * 100).toFixed(0)}% vs ${away.short} ${(formScore(away.form) * 100).toFixed(0)}%.`
  );
  if (h2h) {
    rationale.push(
      `H2H over last ${h2h.played} meetings: ${home.short} ${h2h.homeWins}–${h2h.awayWins} ${away.short}${h2h.draws ? ` (${h2h.draws} draws)` : ""}.`
    );
  }
  if (fixture.venue === "home") {
    rationale.push(
      `${home.short} home advantage adds an estimated ${(home.homeAdvantage * 70).toFixed(0)} Elo and a ${((home.homeAdvantage * 70) / 400 * 100).toFixed(1)}% win uplift.`
    );
  }
  if (Math.abs(home.injuriesIndex - away.injuriesIndex) > 0.05) {
    rationale.push(
      `Injury index favours ${home.injuriesIndex < away.injuriesIndex ? home.short : away.short} (${(Math.abs(home.injuriesIndex - away.injuriesIndex) * 100).toFixed(0)}pp gap).`
    );
  }
  rationale.push(
    `Projected scoreline ≈ ${expHome}–${expAway} at a pace index of ${pace.toFixed(1)}.`
  );

  return {
    fixtureId: fixture.id,
    pick: top.k,
    homeWinProb: round3(pHome),
    drawProb: round3(pDraw),
    awayWinProb: round3(pAway),
    expectedHome: expHome,
    expectedAway: expAway,
    confidence: round3(confidence),
    edge: Math.round(edge),
    rationale,
  };
}

/* ---------- Backtest ---------- */
export interface BacktestSummary {
  totalGames: number;
  hits: number;
  accuracy: number;        // 0..1
  avgConfidence: number;   // 0..1
  brierScore: number;      // lower is better
  trend: { date: string; cumulativeAcc: number }[];
  bySport: { sport: string; accuracy: number; n: number }[];
}

export function backtest(): BacktestSummary {
  const items = PAST.map((p) => p.result);
  const total = items.length;
  const hits = items.filter((r) => r.hit).length;
  const accuracy = total ? hits / total : 0;
  const avgConfidence = items.reduce((s, r) => s + r.modelConfidence, 0) / Math.max(total, 1);

  // Brier Score on the picked outcome
  const brier =
    items.reduce((s, r) => {
      const o = r.hit ? 1 : 0;
      return s + Math.pow(r.modelConfidence - o, 2);
    }, 0) / Math.max(total, 1);

  // Cumulative accuracy trend
  const sorted = [...PAST].sort(
    (a, b) => new Date(a.fixture.kickoff).getTime() - new Date(b.fixture.kickoff).getTime()
  );
  let cumHits = 0;
  const trend = sorted.map((s, i) => {
    cumHits += s.result.hit ? 1 : 0;
    return {
      date: s.fixture.kickoff.slice(0, 10),
      cumulativeAcc: cumHits / (i + 1),
    };
  });

  // Per-sport breakdown
  const sportMap = new Map<string, { hits: number; n: number }>();
  PAST.forEach((p) => {
    const cur = sportMap.get(p.fixture.sport) ?? { hits: 0, n: 0 };
    cur.hits += p.result.hit ? 1 : 0;
    cur.n += 1;
    sportMap.set(p.fixture.sport, cur);
  });
  const bySport = [...sportMap.entries()].map(([sport, v]) => ({
    sport,
    n: v.n,
    accuracy: v.hits / v.n,
  }));

  return { totalGames: total, hits, accuracy, avgConfidence, brierScore: brier, trend, bySport };
}

/* ---------- Helpers ---------- */
function clamp(n: number, a: number, b: number) {
  return Math.max(a, Math.min(b, n));
}
function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
function round1(n: number) {
  return Math.round(n * 10) / 10;
}
function round3(n: number) {
  return Math.round(n * 1000) / 1000;
}
