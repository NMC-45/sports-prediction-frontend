import { Fixture, H2H, Result, Sport, Team } from "./types";

export const SPORTS: Sport[] = [
  { slug: "football", name: "Football", league: "UEFA & Top 5", unit: "goals", icon: "⚽" },
  { slug: "basketball", name: "Basketball", league: "NBA", unit: "points", icon: "🏀" },
  { slug: "tennis", name: "Tennis", league: "ATP / WTA", unit: "sets", icon: "🎾" },
  { slug: "nfl", name: "NFL", league: "American Football", unit: "td", icon: "🏈" },
];

/* ---------- Teams ---------- */
export const TEAMS: Team[] = [
  // Football
  { id: "mci", name: "Manchester City", short: "MCI", sport: "football", rating: 2080, form: ["W","W","D","W","W"], homeAdvantage: 0.62, injuriesIndex: 0.15, scoredAvg: 2.7, concededAvg: 0.9, brand: { primary: "#6CABDD", accent: "#1C2C5B" } },
  { id: "rma", name: "Real Madrid", short: "RMA", sport: "football", rating: 2110, form: ["W","W","W","D","W"], homeAdvantage: 0.65, injuriesIndex: 0.12, scoredAvg: 2.8, concededAvg: 0.95, brand: { primary: "#FEBE10", accent: "#00529F" } },
  { id: "ars", name: "Arsenal", short: "ARS", sport: "football", rating: 2010, form: ["W","L","W","W","D"], homeAdvantage: 0.58, injuriesIndex: 0.22, scoredAvg: 2.3, concededAvg: 1.0, brand: { primary: "#EF0107", accent: "#063672" } },
  { id: "bay", name: "Bayern Munich", short: "BAY", sport: "football", rating: 2050, form: ["W","D","W","W","L"], homeAdvantage: 0.6, injuriesIndex: 0.18, scoredAvg: 2.6, concededAvg: 1.1, brand: { primary: "#DC052D", accent: "#0066B2" } },
  { id: "psg", name: "Paris SG", short: "PSG", sport: "football", rating: 2020, form: ["W","W","W","D","W"], homeAdvantage: 0.62, injuriesIndex: 0.2, scoredAvg: 2.5, concededAvg: 1.0, brand: { primary: "#004170", accent: "#DA291C" } },
  { id: "liv", name: "Liverpool", short: "LIV", sport: "football", rating: 2030, form: ["W","W","D","W","W"], homeAdvantage: 0.6, injuriesIndex: 0.14, scoredAvg: 2.6, concededAvg: 1.0, brand: { primary: "#C8102E", accent: "#00B2A9" } },

  // Basketball
  { id: "bos", name: "Boston Celtics", short: "BOS", sport: "basketball", rating: 2120, form: ["W","W","W","L","W"], homeAdvantage: 0.55, injuriesIndex: 0.12, scoredAvg: 120.5, concededAvg: 109.4, brand: { primary: "#007A33", accent: "#BA9653" } },
  { id: "den", name: "Denver Nuggets", short: "DEN", sport: "basketball", rating: 2090, form: ["W","L","W","W","W"], homeAdvantage: 0.6, injuriesIndex: 0.18, scoredAvg: 117.1, concededAvg: 110.6, brand: { primary: "#0E2240", accent: "#FEC524" } },
  { id: "mil", name: "Milwaukee Bucks", short: "MIL", sport: "basketball", rating: 2050, form: ["W","D","W","L","W"], homeAdvantage: 0.55, injuriesIndex: 0.2, scoredAvg: 119.0, concededAvg: 113.1, brand: { primary: "#00471B", accent: "#EEE1C6" } },
  { id: "lal", name: "LA Lakers", short: "LAL", sport: "basketball", rating: 2010, form: ["W","L","L","W","W"], homeAdvantage: 0.55, injuriesIndex: 0.25, scoredAvg: 117.2, concededAvg: 116.0, brand: { primary: "#552583", accent: "#FDB927" } },

  // Tennis
  { id: "alc", name: "C. Alcaraz", short: "ALC", sport: "tennis", rating: 2160, form: ["W","W","W","L","W"], homeAdvantage: 0.5, injuriesIndex: 0.1, scoredAvg: 2.4, concededAvg: 0.6, brand: { primary: "#FF6A00", accent: "#FFD86B" } },
  { id: "sin", name: "J. Sinner", short: "SIN", sport: "tennis", rating: 2170, form: ["W","W","W","W","W"], homeAdvantage: 0.5, injuriesIndex: 0.08, scoredAvg: 2.5, concededAvg: 0.5, brand: { primary: "#E60026", accent: "#222" } },
  { id: "djo", name: "N. Djokovic", short: "DJO", sport: "tennis", rating: 2150, form: ["W","L","W","W","W"], homeAdvantage: 0.5, injuriesIndex: 0.12, scoredAvg: 2.3, concededAvg: 0.7, brand: { primary: "#003A70", accent: "#C8102E" } },
  { id: "med", name: "D. Medvedev", short: "MED", sport: "tennis", rating: 2080, form: ["L","W","W","D","W"], homeAdvantage: 0.5, injuriesIndex: 0.16, scoredAvg: 2.1, concededAvg: 0.9, brand: { primary: "#444", accent: "#A8A8A8" } },

  // NFL
  { id: "kc",  name: "Kansas City Chiefs", short: "KC",  sport: "nfl", rating: 2100, form: ["W","W","L","W","W"], homeAdvantage: 0.6, injuriesIndex: 0.15, scoredAvg: 27.4, concededAvg: 19.1, brand: { primary: "#E31837", accent: "#FFB81C" } },
  { id: "buf", name: "Buffalo Bills",      short: "BUF", sport: "nfl", rating: 2070, form: ["W","W","W","L","W"], homeAdvantage: 0.58, injuriesIndex: 0.18, scoredAvg: 26.5, concededAvg: 20.0, brand: { primary: "#00338D", accent: "#C60C30" } },
  { id: "sf",  name: "San Francisco 49ers", short: "SF",  sport: "nfl", rating: 2080, form: ["W","D","W","W","L"], homeAdvantage: 0.6, injuriesIndex: 0.2, scoredAvg: 25.8, concededAvg: 19.6, brand: { primary: "#AA0000", accent: "#B3995D" } },
  { id: "phi", name: "Philadelphia Eagles", short: "PHI", sport: "nfl", rating: 2030, form: ["W","L","W","W","W"], homeAdvantage: 0.58, injuriesIndex: 0.22, scoredAvg: 25.3, concededAvg: 21.0, brand: { primary: "#004C54", accent: "#A5ACAF" } },
];

/* ---------- Helpers ---------- */
const today = () => new Date("2026-04-25T12:00:00Z");
const inDays = (d: number, h = 19) => {
  const t = new Date(today());
  t.setUTCDate(t.getUTCDate() + d);
  t.setUTCHours(h, 0, 0, 0);
  return t.toISOString();
};
const daysAgo = (d: number, h = 19) => inDays(-d, h);

/* ---------- Upcoming fixtures ---------- */
export const UPCOMING: Fixture[] = [
  { id: "f1", sport: "football",   competition: "UEFA Champions League — Semi-final", kickoff: inDays(1, 19), venue: "home", homeId: "mci", awayId: "rma" },
  { id: "f2", sport: "football",   competition: "Premier League — MD 35",             kickoff: inDays(2, 17), venue: "home", homeId: "ars", awayId: "liv" },
  { id: "f3", sport: "football",   competition: "Bundesliga — MD 31",                 kickoff: inDays(3, 18), venue: "home", homeId: "bay", awayId: "psg" },
  { id: "f4", sport: "basketball", competition: "NBA Playoffs — Conf. Final G3",      kickoff: inDays(1, 22), venue: "home", homeId: "bos", awayId: "mil" },
  { id: "f5", sport: "basketball", competition: "NBA Playoffs — West Semis G2",       kickoff: inDays(2, 21), venue: "home", homeId: "den", awayId: "lal" },
  { id: "f6", sport: "tennis",     competition: "Madrid Open — Semi-final",           kickoff: inDays(1, 14), venue: "neutral", homeId: "sin", awayId: "alc" },
  { id: "f7", sport: "tennis",     competition: "Madrid Open — Quarter",              kickoff: inDays(0, 16), venue: "neutral", homeId: "djo", awayId: "med" },
  { id: "f8", sport: "nfl",        competition: "NFL Draft Showcase — Wk 1 Preview",  kickoff: inDays(4, 20), venue: "home", homeId: "kc",  awayId: "buf" },
  { id: "f9", sport: "nfl",        competition: "NFL Showcase — Wk 1 Preview",        kickoff: inDays(5, 21), venue: "home", homeId: "sf",  awayId: "phi" },
];

/* ---------- Past results (with model predictions for backtest) ---------- */
export const PAST: { fixture: Fixture; result: Result }[] = [
  { fixture: { id: "p1", sport: "football", competition: "Premier League — MD 34", kickoff: daysAgo(2), venue: "home", homeId: "mci", awayId: "ars" },
    result: { fixtureId: "p1", homeScore: 2, awayScore: 1, predictedHome: 2, predictedAway: 1, predictedPick: "H", modelConfidence: 0.71, hit: true } },
  { fixture: { id: "p2", sport: "football", competition: "La Liga — MD 32", kickoff: daysAgo(3), venue: "home", homeId: "rma", awayId: "psg" },
    result: { fixtureId: "p2", homeScore: 3, awayScore: 1, predictedHome: 2, predictedAway: 1, predictedPick: "H", modelConfidence: 0.74, hit: true } },
  { fixture: { id: "p3", sport: "football", competition: "Bundesliga — MD 30", kickoff: daysAgo(4), venue: "home", homeId: "bay", awayId: "liv" },
    result: { fixtureId: "p3", homeScore: 1, awayScore: 1, predictedHome: 2, predictedAway: 1, predictedPick: "H", modelConfidence: 0.55, hit: false } },
  { fixture: { id: "p4", sport: "basketball", competition: "NBA Playoffs G2", kickoff: daysAgo(2), venue: "home", homeId: "bos", awayId: "mil" },
    result: { fixtureId: "p4", homeScore: 118, awayScore: 109, predictedHome: 117, predictedAway: 110, predictedPick: "H", modelConfidence: 0.78, hit: true } },
  { fixture: { id: "p5", sport: "basketball", competition: "NBA Playoffs G1", kickoff: daysAgo(5), venue: "home", homeId: "den", awayId: "lal" },
    result: { fixtureId: "p5", homeScore: 121, awayScore: 117, predictedHome: 120, predictedAway: 116, predictedPick: "H", modelConfidence: 0.69, hit: true } },
  { fixture: { id: "p6", sport: "tennis", competition: "Madrid Open R16", kickoff: daysAgo(2), venue: "neutral", homeId: "alc", awayId: "med" },
    result: { fixtureId: "p6", homeScore: 2, awayScore: 1, predictedHome: 2, predictedAway: 1, predictedPick: "H", modelConfidence: 0.66, hit: true } },
  { fixture: { id: "p7", sport: "tennis", competition: "Madrid Open R32", kickoff: daysAgo(4), venue: "neutral", homeId: "sin", awayId: "djo" },
    result: { fixtureId: "p7", homeScore: 2, awayScore: 0, predictedHome: 2, predictedAway: 0, predictedPick: "H", modelConfidence: 0.72, hit: true } },
  { fixture: { id: "p8", sport: "nfl", competition: "Showcase Wk 0", kickoff: daysAgo(7), venue: "home", homeId: "kc", awayId: "sf" },
    result: { fixtureId: "p8", homeScore: 27, awayScore: 24, predictedHome: 26, predictedAway: 23, predictedPick: "H", modelConfidence: 0.62, hit: true } },
  { fixture: { id: "p9", sport: "nfl", competition: "Showcase Wk 0", kickoff: daysAgo(8), venue: "home", homeId: "buf", awayId: "phi" },
    result: { fixtureId: "p9", homeScore: 21, awayScore: 24, predictedHome: 24, predictedAway: 21, predictedPick: "H", modelConfidence: 0.58, hit: false } },
];

/* ---------- Head-to-Head ---------- */
export const H2HS: H2H[] = [
  { pair: ["mci", "rma"], played: 8, homeWins: 3, draws: 2, awayWins: 3, lastFive: ["A","H","D","H","A"] },
  { pair: ["ars", "liv"], played: 14, homeWins: 5, draws: 4, awayWins: 5, lastFive: ["D","A","H","H","D"] },
  { pair: ["bay", "psg"], played: 10, homeWins: 4, draws: 1, awayWins: 5, lastFive: ["A","A","H","D","A"] },
  { pair: ["bos", "mil"], played: 12, homeWins: 7, draws: 0, awayWins: 5, lastFive: ["H","H","A","H","H"] },
  { pair: ["den", "lal"], played: 14, homeWins: 9, draws: 0, awayWins: 5, lastFive: ["H","H","H","A","H"] },
  { pair: ["sin", "alc"], played: 6, homeWins: 3, draws: 0, awayWins: 3, lastFive: ["H","A","H","A","A"] },
  { pair: ["djo", "med"], played: 9, homeWins: 6, draws: 0, awayWins: 3, lastFive: ["H","H","H","A","H"] },
  { pair: ["kc", "buf"],  played: 8, homeWins: 5, draws: 0, awayWins: 3, lastFive: ["H","A","H","H","A"] },
  { pair: ["sf", "phi"],  played: 7, homeWins: 4, draws: 0, awayWins: 3, lastFive: ["H","A","H","H","A"] },
];

export const teamById = (id: string) => TEAMS.find((t) => t.id === id)!;
export const sportBySlug = (slug: string) => SPORTS.find((s) => s.slug === slug)!;
export const fixtureById = (id: string) =>
  UPCOMING.find((f) => f.id === id) ??
  PAST.find((p) => p.fixture.id === id)?.fixture;

export const findH2H = (a: string, b: string): H2H | undefined =>
  H2HS.find(
    (h) =>
      (h.pair[0] === a && h.pair[1] === b) ||
      (h.pair[0] === b && h.pair[1] === a)
  );
