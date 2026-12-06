# Asl wa Zad — optimizer core v0.1.0
First runnable implementation of the approved mathematical design (5 December 2026). This is an algorithm starter, not a deployed application. All fixture records and benchmark examples are synthetic, not actual products/producers/prices. Do not publish them as authentic catalogue evidence.

## Run on Windows / VS Code
Install Node.js (planned Node 24 LTS; this starter tested on Node 22.16.0). Extract ZIP, open `asl-wa-zad-core` in VS Code, then run in terminal:

```
node --version
npm test
npm run demo
node benchmark.js
```

No npm install needed: uses built-in Node test runner to avoid external dependency installation for this initial standalone core. Planned React/Vite/Vitest/Playwright/Ajv integration remains pending.

- src/optimizer.js: validation, eligibility, cost, bounded DFS, ranking, explanation diagnostics.
- tests/fixtures.js: synthetic examples ONLY.
- tests/optimizer.test.js: 26 tests, including 100 seeded independent reference cases in one test.
- demo.js: synthetic best-price vs support-local comparison.
- benchmark.js: repeatable synthetic benchmark.
- docs/: design and actual local run logs.

## Limitations and next work
Normalized input flags are trusted after a future catalogue adapter checks referenced source records, dates, producer attribution, schema and claims. No raw catalogue, no real producer eligibility or stock inferred. No customer UI, no actual saved basket implementation, no backend or hosting. Supports unique category requirements, up to six units and 30 candidates, flat/free/unknown seller fees and explicit minimum/threshold data. Preorders and cross-category substitution not implemented. Search cap returns incomplete; conditional plan remains separate. Test results run on container Node v22.16.0; no browser/device latency tests. Real participant proof, dataset expansion, sustainability and partnership remain pending. No repository created or commits made on participant's behalf.

## AI-use disclosure
ChatGPT assisted with planning, mathematical model, initial code and tests. Participant must inspect, understand, run, adapt and commit code themselves, and disclose AI use under contest rules. Confirm any further contest restrictions before publishing.
