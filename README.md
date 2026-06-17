# The Dose Ledger

A vaccine-diplomacy analysis tool: maps donor→recipient dose flows, compares the
institutional design of COVAX vs. bilateral programs vs. regional initiatives, and
includes a Claude-powered Q&A layer grounded only in the dataset.

## Built with
- Next.js (App Router) — Vercel-native
- Claude API (claude-sonnet-4-6) for grounded Q&A
- Real data backbone: Duke Global Health Innovation Center, Our World in Data, UNICEF

## Run locally
```bash
npm install
echo "ANTHROPIC_API_KEY=sk-ant-..." > .env.local
npm run dev
```

## Deploy to Vercel
1. Push to GitHub.
2. Import the repo at vercel.com/new.
3. Add env var `ANTHROPIC_API_KEY` in Project Settings → Environment Variables.
4. Deploy.

## Extend
- Swap the dataset in `lib/data.ts` for live feeds (launchandscalefaster.org, owid CSVs).
- Add a choropleth/flow map with d3-geo.
