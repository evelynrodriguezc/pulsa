# Pulsa

Learn to read trading charts. Mobile-first web app with short interactive lessons on real
historical charts and a "What's next?" mode where you guess the next move before it is revealed.

> Educational tool only. Not financial advice.

## v1 scope

1. Short interactive lessons: candle anatomy, trends, support and resistance, basic patterns.
2. "What's next?" mode: the chart stops, you guess up or down, the real outcome is revealed.
3. Progress saved on your device (localStorage). No accounts, no server, no live data.

Out of v1: prop firm rules, risk calculator, simulated trading, live data, accounts.

## Stack

Vite, React, TypeScript, [TradingView Lightweight Charts](https://www.tradingview.com/lightweight-charts/),
PWA (installable), Vitest. Deployed on Vercel.

## Develop

```sh
npm install
npm run dev        # local dev server
npm test           # unit tests
npm run lint       # oxlint
npm run build      # typecheck + production build
```

## Data

Charts use curated historical datasets committed under `src/data/datasets/`. Each dataset records
its source and license in `src/data/index.ts`. Only data licensed for public redistribution is used.

## License

MIT. Charts by TradingView Lightweight Charts (Apache-2.0).
