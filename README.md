# ApexPredict — Elite Sports Prediction Platform

A premium Next.js 14 + TypeScript + Tailwind app delivering quant-grade
predictions across Football, Basketball, Tennis and the NFL.

## What's inside

- **Premium dark/gold design system** — glassmorphism, gradient borders,
  custom shimmer animations, Playfair × Inter × JetBrains Mono.
- **Real prediction engine** (`lib/analysis.ts`) — blends:
  - Elo expectancy with home-venue uplift
  - Exponentially-weighted last-5 form
  - Head-to-head bias
  - Injury index differential
  - Poisson-style projected scoreline
  - Confidence tiering (Coin-flip · Lean · Strong · Elite)
  - Backtest with cumulative accuracy + Brier score
- **Multi-sport coverage** — football, basketball, tennis, NFL.
- **Pages**:
  - `/` Dashboard — hero, performance chart, board, Past/Current/Future pillars
  - `/predictions` Confidence-ranked board
  - `/results` Audit trail with KPIs, chart and full table
  - `/analysis?fx=...` Deep per-fixture breakdown with switcher
- **Live ticker** of recently settled fixtures with hit/miss tagging.

## Run it

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Switch in a real API

The analytics engine reads from `lib/data.ts`. Replace `UPCOMING`, `PAST`,
`TEAMS` and `H2HS` with calls to your provider (e.g. football-data.org,
TheSportsDB, NBA stats, ATP). The rest of the app — components, pages,
analysis — works unchanged.

## Disclaimer

All forecasts are statistical estimates, not guarantees.
