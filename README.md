# Pulsa

Learn to read trading charts. Mobile-first web app with short interactive lessons on real
historical charts and a "What's next?" mode where you guess the next move before it is revealed.

> Educational tool only. Not financial advice.

## v1 scope

1. Short interactive lessons: candle anatomy, trends, support and resistance, basic patterns.
2. "What's next?" mode: the chart stops, you guess up or down, the real outcome is revealed.
3. Progress saved on your device (localStorage). No accounts, no server, no live data.
4. English and Spanish, picked from the device language and switchable from the header.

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

The "What's next?" mode uses real forex history from the
[European Central Bank euro reference rates](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html)
(EUR/USD, EUR/GBP, EUR/JPY, and USD/JPY crossed from them), reused under the
[ECB terms](https://www.ecb.europa.eu/home/disclaimer/html/index.en.html). The data is modified:
weekly candles are built from daily reference rates, so wicks are narrower than real market candles.

Regenerate with `npm run data:ecb`. Output is committed under `src/data/datasets/`; the app never
fetches data at runtime. Lesson charts are illustrative shapes generated in code.

## License

MIT. Charts by TradingView Lightweight Charts (Apache-2.0).
