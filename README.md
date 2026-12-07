# Asl wa Zad | أصل وزاد

**Know the origin. Support the community.**

A provenance-aware local purchasing and basket optimization application designed to create year-round economic opportunities for independent food producers in Al Dhafra, with Liwa's festivals as the starting point.

**Tatweer Hackathon 2026 — Edition 2 | Track 2: Community | Solo participant**

**Developer:** [Saadiya Ahlam M A Mannan](https://github.com/ahlamsadia86-bit)

**Status (7 December 2026):** Working command-line core; web application and real-world validation in development. No live deployment yet.

## The problem

Seasonal festivals give local producers opportunities to reach customers. Preliminary research suggests that discovering suitable local products and reconnecting with producers outside festival periods can be difficult, particularly when product origin, availability and delivery terms are unclear. The extent of this problem and its economic effects still require primary research with producers and customers.

## The proposed solution

Asl wa Zad helps customers evaluate purchasing options using product origin, evidence quality, producer eligibility, budget and fulfilment constraints. It is designed to complement existing festival services and online storefronts rather than replace them or process payments itself.

The flagship **Local Basket Optimizer** compares two plans for the same purchasing requirements:

- **Best Price:** Minimize the total supported purchasing cost, including applicable delivery charges.
- **Support Local:** Maximize the number of required units attributable to eligible independent Al Dhafra producers, within the customer's budget and accepted additional cost. Prefer the lower total cost when local coverage is equal.

The proposed differentiator is the combination of evidence-aware provenance and producer eligibility with constrained basket optimization and an explicit comparison of purchasing plans. This is an application of established optimization techniques, not a claim to have invented branch-and-bound or to be the first such system worldwide.

## What works today

- Deterministic, bounded combination search with branch-and-bound pruning and reproducible tie-breaking.
- Integer-fils cost calculation, category and quantity requirements, known stock limits, origin requirements and seller-level delivery rules.
- Separate feasible, conditional, no-match and search-incomplete outcomes; unresolved information is not silently treated as confirmed.
- Historical catalogue ingestion, JSON Schema and Ajv validation, and evidence normalization without modifying the source snapshot.
- Evidence references linking normalized records to original public sources.
- Automated tests and a repeatable synthetic benchmark.

See the [optimization design](docs/ALG-001_Optimization_Design.md) for the mathematical model, pseudocode, complexity and implementation limits.

## Evidence and current catalogue

The historical FE-001 snapshot contains 16 product candidates from four sellers. These are dated research observations, not a live inventory.

| Classification                                                 | Records |
| -------------------------------------------------------------- | ------: |
| Conditional candidates (historical purchase controls observed) |       7 |
| Excluded (historically sold out)                               |       6 |
| Quarantined (requires evidence rechecking)                     |       3 |
| Confirmed optimizer inputs                                     |       0 |
| Confirmed eligible independent producers                       |       0 |
| Known delivery rules                                           |       0 |

The authentic catalogue currently supports conditional exploration, not a confirmed affordable local-support basket. Prices, stock and delivery conditions require rechecking. A seller's regional identity does not establish product-level origin or independent producer eligibility.

All records in the synthetic fixtures, synthetic demo and benchmark are illustrative only. They are not evidence of genuine offers, measured economic impact or real transactions.

## Run the working core

Prerequisites: Node.js 22 or newer and npm. The initial standalone core was tested on Node.js 22.16.0; Node.js 24 is the planned development target. A fresh installation requires the committed dependencies (Ajv and ajv-formats).

```bash
git clone https://github.com/ahlamsadia86-bit/asl-wa-zad.git
cd asl-wa-zad
npm ci
npm test
```

Run the historical catalogue validator and normalization module:

```bash
node src/data/validateSnapshot.js
node src/data/normalizeCatalogue.js
```

Run the clearly labelled synthetic comparison and benchmark:

```bash
npm run demo
node benchmark.js
```

No paid API, credentials or database is required for the current command-line core. A React interface and deployment are planned, not yet implemented.

## Technical architecture and repository structure

```text
Historical catalogue + source references
        |
JSON Schema / Ajv validation
        |
Evidence normalization
        |
Bounded basket optimizer
        |
Plans, uncertainty reasons and potential impact indicators
```

| File                                                                               | Purpose                                               |
| ---------------------------------------------------------------------------------- | ----------------------------------------------------- |
| [src/optimizer.js](src/optimizer.js)                                               | Constraints, cost, search, ranking and diagnostics    |
| [src/data/catalogue.snapshot.json](src/data/catalogue.snapshot.json)               | Historical product evidence                           |
| [src/data/catalogue.snapshot.schema.json](src/data/catalogue.snapshot.schema.json) | Catalogue structure rules                             |
| [src/data/validateSnapshot.js](src/data/validateSnapshot.js)                       | Structural and semantic checks                        |
| [src/data/normalizeCatalogue.js](src/data/normalizeCatalogue.js)                   | Evidence-aware conversion into conditional candidates |
| [tests/](tests/)                                                                   | Optimizer, catalogue and normalization tests          |
| [demo.js](demo.js)                                                                 | Synthetic plan comparison                             |
| [benchmark.js](benchmark.js)                                                       | Synthetic performance benchmark                       |
| [docs/](docs/)                                                                     | Algorithm specification and initial execution logs    |

Current stack: JavaScript (ES modules), Node.js, JSON, JSON Schema, Ajv, built-in Node.js test runner, Git and GitHub.

Planned stack: React, Vite, browser testing, GitHub Actions and low-cost web deployment.

## Testing and proof

Latest participant-reported local run: **44/44 tests passed, 0 failed, 0 skipped**, with a total suite duration of 622.273 ms. The 44 tests comprise 26 optimizer, nine catalogue validation and nine normalization tests. One optimizer test compares results with an independent exhaustive reference across 100 seeded synthetic cases.

The [normalization implementation commit](https://github.com/ahlamsadia86-bit/asl-wa-zad/commit/51b6fc4) contains the historical catalogue integration tests. Run `npm ci` and `npm test` to reproduce the checks. The [initial test log](docs/test-results.txt) relates to the earlier 26-test core, not the latest 44-test suite. Automated GitHub Actions verification and browser/device benchmarks are pending.

These tests support technical correctness within the tested scenarios. They do not demonstrate actual sales, community adoption or verified real-time purchasing feasibility.

## Intended community impact and sustainability

The project aims to improve discovery of independent local producers and make purchasing trade-offs transparent. Planned impact measures include eligible local units fulfilled, percentage-point improvement in local coverage, additional purchasing cost, potential attributable product spending and distinct eligible producers reached. User task completion and discovery will also be assessed through consented usability testing where participants are available.

Potential attributable spending is not actual producer revenue or profit. No confirmed partnership, participant testing or measured economic uplift is claimed at this stage.

The proposed maintenance approach uses a versioned, source-linked catalogue, periodic rechecks, validation before publication and open-source code with a low-cost deployment model. Operational maintenance still needs to be demonstrated.

## Roadmap

| Milestone                       | Planned deliverables                                                                                                                                             |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Check-in 2 — 10 December 2026   | Repository, development plan and first implementation evidence                                                                                                   |
| Working core — 15 December 2026 | Expanded and reviewed catalogue, responsive interface, optimizer integration, evidence explanations, seller links, automated testing and demonstrable deployment |
| Final MVP — 19 December 2026    | End-to-end testing, catalogue review, participant feedback where available, impact evidence, maintenance documentation and demonstration                         |

Dates reflect the organizer's Check-in 2 instructions; deliverables are project targets, not completed achievements.

## Current limitations

The optimizer currently supports up to six required units and 30 candidate products, with a default search-node cap. It handles supported flat, free or unknown delivery fees and explicit minimum-order and free-delivery thresholds. It does not yet support preorders or automatic cross-category substitutions. An interrupted search is disclosed instead of claiming global optimality. A no-match result applies only to the reviewed catalogue and request, not the entire market.

The application does not currently provide a customer web interface, saved baskets, real-time inventory, payment processing or a hosted service. Authentic actionable offers, independent producer eligibility and fulfilment evidence must be reviewed before the intended local-support comparison can be demonstrated with real data.

## AI-use disclosure

ChatGPT assisted with research synthesis, project planning, mathematical design, initial implementation, catalogue validation and normalization code, tests and documentation. The solo participant reviewed the project direction, integrated the code locally, executed tests and committed the work through the registered GitHub account. AI-generated material and synthetic data are not represented as independent field research or real-world validation.

## License

The project software is released under the [MIT License](LICENSE). Third-party materials and source content remain subject to their respective rights. Private research evidence and personal contact information are not included in the public repository.
