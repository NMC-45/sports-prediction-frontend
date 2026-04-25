export type SportSlug = "football" | "basketball" | "tennis" | "nfl";

export interface Sport {
  slug: SportSlug;
  name: string;
  league: string;
  unit: "goals" | "points" | "sets" | "td";
  icon: string;
}

export interface Team {
  id: string;
  name: string;
  short: string;
  sport: SportSlug;
  rating: number; // Elo-style 1000-2200
  form: ("W" | "D" | "L")[]; // most recent first
  homeAdvantage: number; // 0..1
  injuriesIndex: number; // 0..1 (1 = many key injuries)
  scoredAvg: number; // average per game
  concededAvg: number;
  brand: { primary: string; accent: string };
}

export interface Fixture {
  id: string;
  sport: SportSlug;
  competition: string;
  kickoff: string; // ISO
  venue: "home" | "neutral";
  homeId: string;
  awayId: string;
}

export interface Result {
  fixtureId: string;
  homeScore: number;
  awayScore: number;
  predictedHome: number;
  predictedAway: number;
  predictedPick: "H" | "D" | "A";
  modelConfidence: number; // 0..1
  hit: boolean;
}

export interface H2H {
  pair: [string, string];
  played: number;
  homeWins: number;
  draws: number;
  awayWins: number;
  lastFive: ("H" | "D" | "A")[];
}

export interface Prediction {
  fixtureId: string;
  pick: "H" | "D" | "A";
  homeWinProb: number;
  drawProb: number;
  awayWinProb: number;
  expectedHome: number;
  expectedAway: number;
  confidence: number; // 0..1
  edge: number; // model edge %
  rationale: string[];
}
