# Solana Long-Tail Radar

A read-only analytics dashboard for Solana long-tail tokens, built for the
Superteam Earn **Long Tail: Analytics, Data & Media with CoinGecko Data**
hackathon track (December 2026).

Live data comes from CoinGecko; the wallet checker reads public Solana
account data. The app never asks for a seed phrase, private key, or
signature, and it never sends transactions.

## What it does

- **Solana token market table** — top Solana-ecosystem tokens by volume
  with price, 24h/7d change, volume, and market cap, plus search,
  filters (gainers, losers, high anomaly, long-tail under $50M mcap),
  and sorting.
- **Volume anomaly score (0–100)** — combines each token's
  volume/market-cap ratio with the size of its 24h move, so unusual
  activity in small tokens surfaces first. It is an attention signal,
  not a buy signal.
- **Trending panel** — CoinGecko's current trending coins.
- **Narrative heat** — heuristic segments (AI, Meme, DeFi, Gaming,
  Infrastructure) with average 24h change and total volume per segment.
- **Biggest 24h movers** — top gainers and losers from the same dataset.
- **Read-only wallet checker** — paste any public Solana address to list
  its SPL / Token-2022 token accounts, flag active delegates (a common
  approval-risk surface), show the SOL balance, and estimate USD value
  per holding via CoinGecko token prices.
- **English-first UI with Indonesian toggle** — opens in English, one
  click switches the whole dashboard to Indonesian for Indonesian
  Solana users who are underserved by English-only tools.
- **CSV export** — download the currently visible tokens (respecting
  the active search, filter and sort) with price, 24h/7d change,
  volume, market cap and anomaly score. Each row is labelled
  `coingecko_live` or `demo` so exported demo data can never be
  mistaken for live prices.
- **Watchlist + 7-day sparklines** — star any token to keep it on your
  own watchlist (saved only in your browser's local storage, filterable
  via "★ My watchlist"), and every row now shows a 7-day price sparkline
  from CoinGecko's `sparkline_in_7d` series, green when the week ends up,
  red when it ends down. CSV export marks watchlisted rows.
- **Graceful degradation** — if CoinGecko is unreachable or
  rate-limited, the dashboard shows clearly labelled demo data instead
  of a blank page, and tells you how to fix it (add your own API key).

## CoinGecko data used

All market data is fetched client-side from the CoinGecko API:

| Endpoint | Used for |
| --- | --- |
| `GET /coins/markets?vs_currency=usd&category=solana-ecosystem&order=volume_desc&per_page=100&sparkline=true&price_change_percentage=24h,7d` | Solana token table, stats, anomaly scores, narrative heat, movers |
| `GET /search/trending` | Trending panel |
| `GET /simple/token_price/solana?contract_addresses=…&vs_currencies=usd` | USD valuation of wallet holdings by mint address |

Wallet account data comes from the Solana public RPC
(`https://api.mainnet-beta.solana.com`): `getBalance` and
`getTokenAccountsByOwner` (SPL Token + Token-2022 programs, jsonParsed).

### API key handling

The dashboard works without a key on CoinGecko's public endpoints
(subject to rate limits). An optional field lets each visitor paste
their **own** CoinGecko API key (Demo or Pro/Analyst plan). The key is
kept only in page memory, sent only to CoinGecko as the
`x-cg-demo-api-key` / `x-cg-pro-api-key` header, and is never stored,
logged, or hardcoded in this repository.

## Run locally

No build step, no dependencies — vanilla HTML/CSS/JS.

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Any static file server works (`npx serve .`, etc.). Opening
`index.html` directly from disk also works in most browsers, but a
local server is recommended so fetch/CORS behavior matches production.

## Project structure

```
index.html   # layout + i18n hooks
styles.css   # dark radar theme, responsive
app.js       # CoinGecko + Solana RPC data layer, rendering, i18n (id/en)
README.md
```

## Disclosure

Built during the hackathon window (1–15 Dec 2026) with AI assistance:
Muse (Anthropic) was used as a coding agent to write the application
code, and the author reviewed and tested the result. Market data is
provided by CoinGecko; this project is not affiliated with CoinGecko,
Solana Foundation, or Superteam. Nothing here is financial advice.

## License

MIT — see below. Data remains subject to CoinGecko's API terms.

```
MIT License

Copyright (c) 2026 Takt Asahina

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
