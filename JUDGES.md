# Asl wa Zad | أصل وزاد — Final judging evidence

**Tatweer Hackathon Edition 2 — Track 2: Community**
**Developer:** Saadiya Ahlam M A Mannan (solo)
**Submission date:** 19 December 2026

## Start here

- **[Working MVP — open live website](https://asl-wa-zad.vercel.app/)**
- - **[Final MVP demonstration video](https://youtu.be/ISkTOuvU-wg)**
- [Milestone 3 recording (historical)](https://youtu.be/lRVEAGjX5L4)
- [README: problem, solution and installation](README.md)
- [Community validation results](docs/VAL-001_Community_Validation_Evidence.md) · [Research register](docs/FE-003_Final_Research_Evidence_Register.md) · [Novelty analysis](docs/CA-003_Final_Novelty_and_Differentiation.md)
- [Git history](https://github.com/ahlamsadia86-bit/asl-wa-zad/commits/main/) · [GitHub Actions](https://github.com/ahlamsadia86-bit/asl-wa-zad/actions)

## 1. Problem and working solution

Visitors and residents may struggle to rediscover regional food businesses after a festival or visit, compare recorded product prices, and know what is verified. Asl wa Zad is a bilingual, customer-side discovery and budget-planning tool: find products, review source-linked information, open original seller pages, save businesses and share a direct link or QR code. It does not process orders or payments.

## 2. Try the MVP

| What to test | Steps | Expected result on reviewed snapshot |
|---|---|---|
| Search and evidence | Shop, choose Bakery & sweets and Show products; open Kunafa Pistachio Cookie details and source notes | Recorded AED 9; dated listing check; seller-level source, not confirmed product origin |
| Reconnect | Open a business, save it, reopen Saved; open Share / QR and copy its direct link | Saved locally in browser; link opens same business |
| Real basket | Plan a basket; Cookies 1, Sidr honey 1, budget AED 150; Find a basket | AED 139 recorded item estimate (AED 7 + AED 132), not final payable total |
| Seller enquiry | Expand the seller enquiry in the real basket | Prepared text for copying; no message sent by the platform |
| Fictional comparison | Simulation; four dates, AED 200 budget, AED 30 maximum extra; Compare plans | AED 140 best-price vs AED 170 support-local, 0/4 vs 4/4 fictional eligible units |
| Inspect calculation | Expand How we found your basket and Technical details | Search diagnostics, completion status, method and dataset version |
| Localization | Switch English/Arabic and repeat a filter | Arabic controls and right-to-left layout; original source text retained |

Prices reflect dated records and may change outside the application. Simulation is a controlled fictional demonstration, not live prices, stock, sales or actual local impact.

## 3. Data flow and architecture

```mermaid
flowchart TD
  A["Recorded source-linked product research"] --> B["Reviewed JSON: catalogue.review.public.json"]
  B --> C["normalizeReviewedCatalogue.js: enforce review and eligibility rules"]
  C --> D["prepareBrowserCatalogue.js: generate browser catalogue"]
  D --> E["React shopping and business views"]
  E --> F["shoppingView.js: validate and normalize basket request"]
  D --> G["optimizer.js: real merchandise estimate"]
  F --> G
  H["simulationCatalogue.js: fictional dataset"] --> I["optimizer.js: fictional full-cost scenario"]
  F --> I
  G --> J["OptimizerResults.jsx: estimates and uncertainties"]
  I --> K["OptimizerResults.jsx: labelled comparison and metrics"]
  E --> L["Local browser storage: saved business keys"]
  E --> M["External seller links and shareable business URL/QR"]
```

The optimization engine is a deterministic bounded branch-and-bound search. It uses integer fils, category quantities, budget, pack-size constraints and eligibility evidence, and reports incomplete searches rather than claiming an unproved optimum. The real mode is merchandise-only and cannot establish final purchase costs. The separate simulation demonstrates the budget and local-support objectives using fictional inputs.

### Code map

| Area | File |
|---|---|
| React entry and user routes | [App.jsx](src/App.jsx), [Home.jsx](src/pages/Home.jsx) |
| Product filtering, details and seller reconnection | [CatalogueExplorer.jsx](src/components/CatalogueExplorer.jsx), [shoppingView.js](src/data/shoppingView.js), [reconnect.js](src/data/reconnect.js) |
| Real recorded research inputs | [reviewed JSON](src/data/catalogue.review.public.json), [research register](docs/FE-003_Final_Research_Evidence_Register.md) |
| Review normalization and generation | [normalizeReviewedCatalogue.js](src/data/normalizeReviewedCatalogue.js), [prepareBrowserCatalogue.js](src/data/prepareBrowserCatalogue.js) |
| Optimizer and technical design | [optimizer.js](src/optimizer.js), [ALG-001](docs/ALG-001_Optimization_Design.md) |
| Real and simulated results | [BasketOptimizer.jsx](src/components/BasketOptimizer.jsx), [OptimizerResults.jsx](src/components/OptimizerResults.jsx), [simulationCatalogue.js](src/data/simulationCatalogue.js) |
| Automated test suite | [tests/](tests/), [CI workflow](.github/workflows/ci.yml) |

## 4. Run and verify locally

Node.js 24 recommended; npm and Git required. No database, payment account or private API key is required.

```bash
git clone https://github.com/ahlamsadia86-bit/asl-wa-zad.git
cd asl-wa-zad
npm ci
npm test
npm run build
npm run dev
```

`npm run dev` generates the browser catalogue before Vite starts. Open the local URL printed by Vite. `npm run demo` runs the CLI fictional optimization demonstration. To serve the production build, use `npm run preview` after building.

**Latest verified application revision:** `b806f75` — [CI run #26](https://github.com/ahlamsadia86-bit/asl-wa-zad/actions/runs/50493793918) passed 117 automated tests with zero failures, catalogue validation and the production build. Vercel deployment succeeded. Final manual testing verified product discovery, seller reconnection, QR presentation, basket planning, simulation and Arabic navigation.

## 5. Novelty and what is real

The contribution is the workflow that combines source-linked regional discovery, repeat seller reconnection and evidence-aware budget optimization, not invention of the branch-and-bound algorithm or a claim that no competing services exist. [Competitor differentiation](docs/CA-003_Final_Novelty_and_Differentiation.md) explains the comparison and limits.

| Real and functional | Sample or unconfirmed |
|---|---|
| Public deployed React application; filter/search, seller links, saved businesses and shareable URLs/QR | Original source observations are historical, not live inventory or e-commerce quotes |
| Research register: 26 records, 14 browsable, 13 priced candidates | No independent local producer eligibility or final purchasing charges confirmed |
| Real basket computes recorded merchandise estimates | Fictional simulation: 11 synthetic candidates in five categories; simulated stock, eligibility and potential local spending |
| Anonymous participant feedback and qualitative business reply | No actual transactions, verified sales, measured economic uplift or proven partnership |

## 6. Real-user evidence and iteration

[Detailed results and traceability](docs/VAL-001_Community_Validation_Evidence.md): Four external initial testers , feedback from one regional business, and three final simplified testing responses (two returning, one first-time). The three final respondents independently reported product discovery, saved-business reopening and basket generation. Mean ease was 4.33/5 and basket usefulness 4.67/5 (n=3). All three discovered a business; two would use the website again and one said maybe.

All three misunderstood the displayed item estimate as the final payable amount. Stronger estimate labelling and uncertainty presentation are the resulting proposed presentation correction; no post-correction participant results are claimed. The samples are small, self-reported and not a controlled before/after comparison.

## 7. Scoring evidence index

| Criterion | Evidence |
|---|---|
| Working MVP (30) | Live demo, runnable steps, CI, video and code map above |
| Problem and fit (20) | [Problem](README.md#1-the-problem), [research register](docs/FE-003_Final_Research_Evidence_Register.md) |
| Evidence from real users (20) | [VAL-001](docs/VAL-001_Community_Validation_Evidence.md), [aggregate CSV](docs/evidence/VAL-001_Anonymized_Aggregates.csv), [UT-005 protocol](docs/UT-005_Simplified_Usability_Test_Protocol.md) |
| Novelty (15) | [CA-003](docs/CA-003_Final_Novelty_and_Differentiation.md), [algorithm design](docs/ALG-001_Optimization_Design.md) |
| Feasibility and impact (15) | [Sustainability](README.md#11-sustainability), [limitations](README.md#12-current-limitations) |
| Partnership bonus | **Not claimed.** Business feedback and outreach do not constitute proven collaboration. |

### Feasibility and sustainability

The pilot is maintained by the solo developer and requires no paid API or database. Hosting and optional domain costs depend on the selected plan.

A proposed maintenance allowance of 2–4 hours per month covers periodic revalidation of the 14 browsable listings and seller correction requests. This is a planning estimate, not a measured workload.

The intended beneficiaries are Al Dhafra food businesses, visitors and residents. Future impact evaluation would measure seller rediscovery, repeat engagement and confirmed purchasing referrals. Actual economic uplift has not yet been measured.

## 8. Limitations and AI-use disclosure

Asl wa Zad is an independent prototype; verify current prices, pack size, availability, origin and final charges with sellers. No unsupported delivery fees, guaranteed offers or independent producer certification are presented. The frontend can run without paid APIs, and versioned sources may be maintained through periodic revalidation. ChatGPT assisted with research synthesis, implementation guidance and documentation; the solo developer reviewed, integrated and tested the project. Private responses and business messages are retained privately.
