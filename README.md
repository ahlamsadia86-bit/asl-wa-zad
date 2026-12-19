# Asl wa Zad | أصل وزاد

**Know the origin. Support the community.**

A provenance-aware local purchasing and basket optimization platform designed to help customers discover Al Dhafra food businesses, make informed purchasing decisions and support eligible independent local producers.

**Tatweer Hackathon 2026 — Edition 2**

**Track:** Community | **Participation:** Solo

**Developer:** [Saadiya Ahlam M A Mannan](https://github.com/ahlamsadia86-bit)

[Live Application](https://asl-wa-zad.vercel.app/) | [Watch Milestone 3 Demo](https://youtu.be/lRVEAGjX5L4) | [GitHub Actions](https://github.com/ahlamsadia86-bit/asl-wa-zad/actions) | [Technical Design](docs/ALG-001_Optimization_Design.md)

## Judges — Start Here

**[JUDGES.md — final judging evidence, technical walkthrough and runnable demo](JUDGES.md)**

- [Working MVP](https://asl-wa-zad.vercel.app/) — test product discovery, seller links, saving a business and basket planning.
- [Judge's evidence guide](docs/SUB-001_Judges_Evidence_Guide.md) — demo steps and evidence mapped to all five scoring criteria.
- [Research evidence register](docs/FE-003_Final_Research_Evidence_Register.md) — 26 traceable records with dates, source links, origin claims, research classifications and limitations.
- [Real-user validation](docs/VAL-001_Community_Validation_Evidence.md) — four initial external testers, a business response, three final UT-005 responses, and feedback-driven improvements.
- [Novelty and differentiation](docs/CA-003_Final_Novelty_and_Differentiation.md) · [Algorithm design](docs/ALG-001_Optimization_Design.md) · [Automated tests](tests/) · [CI history](https://github.com/ahlamsadia86-bit/asl-wa-zad/actions).
- [Milestone 3 recording](https://youtu.be/lRVEAGjX5L4) — historical demo; see [JUDGES.md](JUDGES.md) for the final recording.

**Important:** this is an independent prototype. Real shopping estimates recorded product prices only. The fictional simulation demonstrates affordability and potential local support under controlled assumptions; it does not establish actual revenue or independently verified producer eligibility.

### Changes since Milestone 3

- Search-first, English/Arabic shopping interface, direct seller links, saved businesses and shareable business QR links.
- Merchandise-only budget planning without unconfirmed delivery charges or a final payable quote.
- Clearer product details, responsive controls, and location links reflecting available evidence.
- Full-screen optional brand entrance with reduced-motion support.
- Plain-language basket calculation, research evidence register and judge-readable review guide.
- Latest verified pre-submission baseline: CI run #25 passed 117 tests and the production deployment succeeded. Three final-simplified-form responses were collected; see validation evidence.

## Project Status

**Updated: 19 December 2026 (final submission evidence)**

| Component | Status |
|---|---|
| Responsive React web application | Implemented |
| Local Basket Optimizer | Implemented |
| Evidence-aware product catalogue | Implemented |
| Automated tests | 117/117 passed in [CI run #25](https://github.com/ahlamsadia86-bit/asl-wa-zad/actions/runs/50457923624) on baseline commit `79cde22`; earlier counts are historical. |
| Continuous integration | CI run #25 successful; check latest revision in GitHub Actions following any final changes. |
| Production deployment | Vercel reported success on baseline `79cde22`. Live catalogue, real basket and simulation verified before final presentation changes. |
| Participant testing | Four initial external respondents, one qualitative business response, three final UT-005 respondents (two returning, one first-time). |
| Milestone 3 | Passed (Community Track; dashboard result confirmed by developer) |
| Developer demonstration | [Watch the narrated working-core demo](https://youtu.be/lRVEAGjX5L4) |

## 1. The Problem

Seasonal festivals provide local food producers with opportunities to reach customers. However, preliminary research suggests that discovering suitable regional products and reconnecting with businesses outside festival periods can be challenging.

Customers may encounter fragmented product information, uncertain product origin, unclear availability, inconsistent purchasing conditions and limited visibility of regional producers.

Asl wa Zad addresses these challenges through a centralized, evidence-aware discovery and purchasing decision-support experience.

The extent of these challenges and their economic consequences remains subject to further primary research.

## 2. The Solution

Asl wa Zad brings regional business discovery, product information, budget-based exploration and basket optimization into a single platform.

Rather than replacing existing storefronts or processing payments, it helps customers evaluate purchasing options and directs them to original seller websites.

The platform distinguishes between recorded product information, seller-declared claims, independently confirmed evidence and unresolved purchasing conditions.

## 3. Key Features

### Shopping and reconnecting

- English and Arabic shopping controls with persistent language selection, right-to-left layout, Arabic/Persian numeral input and common Arabic category and place searches. Original source names and evidence are retained. See [UX-006 accessibility and localization notes](docs/UX-006_UAE_Quality_and_Localization.md).

- Direct business links, including the established QR destinations, now open the selected business first.
- Search and apply a meaningful product, category or price filter before any product listings are displayed. Open the original seller listing or the business page, where saving and sharing are available once per business.
- Plan a real basket using products, quantities and an item budget. Optional pack-size preferences are available on demand. The real planner estimates merchandise prices alone; it does not collect destinations, offer delivery/pickup options or estimate a final payable total.
- Real shopping and the labelled fictional simulation have separate views and independent in-session form state.
- Recorded prices, seller confirmation and detailed research remain visible at the relevant steps. The real planner does not offer a confirmed-independent-producer-only filter while no eligible producers are confirmed.

### Regional Business Discovery

- Discover food businesses across Al Dhafra.
- Explore regional businesses and associated products.
- Access original seller websites.
- Review source-linked product and purchasing information.

### Budget-Based Product Exploration

- Explore products within a specified budget.
- Filter available conditional candidates by product category.
- Identify recorded merchandise costs without treating unknown charges as zero.

### Local Basket Optimizer

The flagship feature compares purchasing plans using:

- Product categories and required quantities.
- Minimum pack sizes.
- Customer budget.
- Maximum acceptable additional spending.
- Product origin and evidence strength.
- Producer eligibility.
- Stock and purchasing constraints.
- Delivery and pickup conditions.

Two optimization objectives are supported:

**Best Price:** Minimize supported purchasing costs while satisfying the customer's requirements.

**Support Local:** Maximize required units attributable to eligible independent local producers within the customer's budget and accepted additional cost, preferring lower costs when local coverage is equal.

### Authentic Product Mode

Explore baskets using researched product records.

Real merchandise estimates are always conditional until current prices, stock and the final payable amount are confirmed by sellers. The underlying full-cost solver still distinguishes unresolved purchasing conditions.

### Local-Support Simulation

A clearly labelled fictional scenario demonstrates how changes in budget and local-support preferences can affect purchasing recommendations. The dedicated simulation catalogue contains 11 fictional candidates across five categories: dates, cookies, date halwa, date seed coffee and Sidr honey.

The original four-date example is retained as editable default inputs (AED 200 budget, AED 30 additional allowance, 200g minimum pack size). Mixed-category baskets are supported by the same optimizer. The simulation assumes delivery to Abu Dhabi, zero delivery fee and no minimum order. All prices, stock and eligibility assumptions are fictional.

Simulated results are not represented as actual market offers, confirmed local spending or measured economic impact.

## 4. Technical Differentiation

Asl wa Zad combines established optimization techniques with evidence-aware purchasing constraints.

Its differentiating features include:

- Deterministic bounded search with branch-and-bound pruning.
- Integer-fils monetary calculations.
- Evidence-aware catalogue normalization.
- Reproducible recommendation ranking.
- Explicit handling of unknown purchasing conditions.
- Separate feasible, conditional, no-match and search-incomplete outcomes.
- Producer eligibility checks that prevent unsupported local-impact claims.
- Re-evaluation of purchasing requirements when product information changes.

This represents a practical application of established techniques rather than a claim of inventing a new optimization algorithm.

## 5. Research and Catalogue Evidence

The expanded research catalogue contains 26 product records.

| Classification | Records |
|---|---:|
| Total research records | 26 |
| Conditional listings available to browse | 14 (one without a usable price) |
| Priced conditional basket candidates | 13 |
| Records withheld from basket planning | 13 |
| Confirmed optimizer inputs | 0 |
| Confirmed eligible independent producers | 0 |
| Known delivery rules | 0 |

The catalogue represents dated research observations rather than a real-time inventory.

Recorded prices, stock, origin, delivery charges and seller eligibility may require confirmation before purchasing.

The authentic catalogue currently supports conditional exploration. The local-support simulation demonstrates the intended optimization behavior separately.

## 6. Technical Architecture

The application follows a modular architecture:

```text
Research Catalogue and Source Evidence
                  |
                  v
       JSON Schema / Ajv Validation
                  |
                  v
       Evidence-Aware Normalization
                  |
                  v
        Browser Product Catalogue
                  |
                  v
          React User Interface
                  |
                  v
          Local Basket Optimizer
                  |
                  v
    Purchasing Plans and Explanations
```

The optimization engine operates independently of the presentation layer, enabling reproducible testing and future integration with additional data sources.

The UI uses five task-oriented routes plus a business view and evidence view. The existing URL format `/?business=<key>#catalogue` is preserved. Header, catalogue, basket, results and share components have separate responsibilities. The pure `shoppingView.js` adapter handles URL resolution, catalogue filtering, display formatting and shopping form normalization. Shared responsive styles live in `src/styles/global.css`. Catalogue normalization is unchanged. The optimizer now supports an explicit merchandise-only estimation scope that cannot include fulfilment or produce a confirmed purchase total. The existing full-cost mode and fictional scenarios are preserved.

## 7. Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Responsive user interface |
| JavaScript ES Modules | Application and optimization logic |
| Vite 8 | Development and production builds |
| Node.js | Development and automated testing |
| JSON | Structured research catalogue |
| JSON Schema and Ajv | Data validation |
| CSS | Responsive interface styling |
| Git and GitHub | Version control |
| GitHub Actions | Continuous integration |
| Vercel | Production deployment |

No paid API, database credentials or payment integration is required to run the current prototype.

## 8. Automated Testing and Technical Validation

The latest verified pre-submission baseline, [commit 79cde22](https://github.com/ahlamsadia86-bit/asl-wa-zad/commit/79cde22ddcd61447c5ce3f7b7e3c9f5a5933e5f5), passed **117 automated tests, 0 failures, catalogue validation and the Vite production build** in [CI run #25](https://github.com/ahlamsadia86-bit/asl-wa-zad/actions/runs/50457923624). Vercel reported success for that commit. The following earlier records are historical, not tests of later changes.

Technical verification at application commit [`a219a05`](https://github.com/ahlamsadia86-bit/asl-wa-zad/commit/a219a05101c6a19ff315c33afe11b5ca6da450f3) confirmed successful GitHub CI and Vercel deployment. Local regression checks and 10/10 interactive production acceptance checks were confirmed by the developer.

| Metric | GitHub CI (run #16) |
|---|---:|
| Tests executed | 71 |
| Tests passed | 71 |
| Failed tests | 0 |
| Test suite duration | 381.459 ms |
| Frontend build | Passed (187 ms) |

[View verified GitHub Actions Run #16](https://github.com/ahlamsadia86-bit/asl-wa-zad/actions/runs/49235578979)

The previous full technical baseline of 62 passing tests is preserved in [run #13](https://github.com/ahlamsadia86-bit/asl-wa-zad/actions/runs/48976684323).

Test scenarios include:

- Budget boundary conditions.
- Stock restrictions.
- Unknown delivery fees.
- Seller-level purchasing conditions.
- Origin and producer eligibility restrictions.
- Catalogue validation and evidence normalization.
- Deterministic optimization results.
- Search-limit disclosure.
- Reference comparisons across 100 deterministic synthetic cases.
- Authentic conditional basket calculations (AED 139 recorded merchandise subtotal).
- Catalogue category classification.
- Five-category fictional simulation, mixed baskets and reproducibility of the original AED 200 and AED 150 examples.
- Simulation stock, pack-weight, eligibility and budget constraints.

The reported durations relate to automated test execution, not end-user response times.

Passing automated tests establishes correctness within the tested scenarios, not universal correctness or demonstrated economic impact.

## 9. Getting Started

### Prerequisites

- Node.js 24 recommended (verified CI environment).
- npm.
- Git.

Use a Node.js version compatible with the installed Vite release.

### Installation

```bash
git clone https://github.com/ahlamsadia86-bit/asl-wa-zad.git
cd asl-wa-zad
npm ci
```

### Start the development server

```bash
npm run dev
```

### Run automated tests

```bash
npm test
```

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

### Run the synthetic optimization demonstration

```bash
npm run demo
```

## 10. Community Impact

Asl wa Zad aims to improve regional business discovery and make local purchasing decisions more transparent.

The proposed community-impact indicators include:

- Newly discovered regional businesses.
- Independent participant task completion.
- Perceived usefulness of purchasing tools.
- Eligible local product units fulfilled.
- Differences between lowest-cost and local-support plans.
- Potential attributable local product spending.

### Participant Validation and Iterative Development

Four external participants completed structured initial usability testing across five practical application tasks, using Android, iPhone and tablet devices. The developer pilot is excluded. The first three responses informed the 14 December release; a fourth response was received subsequently. These initial responses are separate from focused follow-up testing and should not be interpreted as a controlled comparison of two releases.

The participants represented a Computer Engineering graduate, a Cybersecurity Engineering student, a Chemical Engineering student and a school teacher, with motivations including affordable everyday spending, family shopping and regional business discovery. Only anonymized findings are summarized here.

| Validation metric | Result |
|---|---:|
| Genuine external participants | 4 |
| Independent completion of the requested authentic basket | 3/4 |
| Successful seller website access | 3/4 |
| Confirmed new regional business discovery | 2/4 (one unsure, one no) |
| Would consider future use | 3 yes, 1 maybe |
| Average basket usefulness | 4.25/5 |
| Average purchasing clarity | 4.00/5 |
| Average ease of use | 3.25/5 |

Three of the four independently generated the requested authentic basket with an AED 139 recorded merchandise subtotal and recognized that final purchasing conditions required seller confirmation. The fourth reported independently generating a different basket, but did not complete the budget-filter task or open the seller website and mistook a merchandise subtotal for confirmed purchasing cost. Some discovery and simulation tasks required assistance. These findings identify remaining opportunities to improve the clarity of filters and purchasing conditions.

### Feedback-driven improvements

Baseline feedback identified opportunities to improve onboarding, navigation and simulation discoverability. The following improvements were implemented and deployed on 14 December 2026:

- Four-step guided shopping journey.
- Consistent React SVG product-category illustrations.
- Simplified navigation and direct simulation access.
- Expanded simulation covering five categories and eleven fictional candidates.
- Corrected catalogue category classification.

The updated application passed 71 automated tests and ten developer-confirmed production acceptance checks.

### Focused follow-up validation

One returning participant reported completing all follow-up tasks independently, including locating and using the expanded simulation. They rated ease of use 4/5, unchanged from their initial rating, and reported easier navigation, clearer buttons and instructions, and understandable comparison results. Their initial simulation task had required assistance. This is encouraging self-reported evidence from one returning participant, not a controlled measurement of first-time usability. This focused follow-up is kept separate from the final UT-005 round.

### Final production user validation (UT-005)

Three consenting adults submitted the simplified test on 19 December (two returning, one first-time). All three independently reported finding products, reopening a saved business and generating a basket. Fourteen of 18 task responses were independent, three needed help, one was not tried. Mean ease was 4.33/5 and basket usefulness 4.67/5; three reported discovering a new business. All three incorrectly considered the real basket amount a final payable total, identifying an important remaining clarity problem. This motivates stronger estimate labels and notices; no post-correction user retest is claimed.

See the [consolidated evidence](docs/VAL-001_Community_Validation_Evidence.md), [anonymous aggregates](docs/evidence/VAL-001_Anonymized_Aggregates.csv) and [test protocol](docs/UT-005_Simplified_Usability_Test_Protocol.md). The four initial and three final responses are not seven unique participants. The business feedback is usability input, not a confirmed partnership.

### Working-core demonstration

[Watch the narrated Milestone 3 demonstration](https://youtu.be/lRVEAGjX5L4). The developer recorded the working application, including authentic and fictional scenarios and the technical and participant-validation evidence available at recording time. The written results above include the subsequently received fourth initial response and first follow-up response.

These preliminary findings are based on a small, nonrepresentative sample. Potential local spending must not be interpreted as actual producer revenue. No confirmed partnership, completed purchase or measured economic uplift is claimed. The final UX revision addresses navigation and information-density concerns. Final-round self-reports provide limited evidence of usability and remaining comprehension issues.

## 11. Sustainability

The prototype uses an open-source, low-cost architecture.

The proposed maintenance approach includes:

- Versioned product records.
- Source-linked evidence.
- Periodic catalogue revalidation.
- Automated checks before publication.
- Future producer-assisted information updates.

The platform is intended to complement existing businesses and storefronts without requiring them to migrate to a new payment or inventory system.

## 12. Current Limitations

- Product records are not real-time inventory.
- Confirmed independent producer eligibility remains unresolved.
- Final purchasing costs may depend on seller confirmation.
- The optimizer supports up to 20 required items per basket and 30 candidate products.
- Search is bounded, and incomplete searches are explicitly disclosed.
- Cross-category automatic substitutions are not supported.
- The prototype does not process orders or payments.
- Further usability retesting and producer validation are required.
- The simulation uses fictional assumptions and is limited to its illustrative delivery scenario.

A no-match result applies only to the reviewed catalogue and selected purchasing requirements, not the entire regional market.

## 13. Development Roadmap

| Milestone | Status |
|---|---|
| Problem selection and preliminary research | Completed |
| Technical design and initial optimizer | Completed |
| Responsive application development | Implemented |
| Expanded evidence-aware catalogue | Implemented |
| Deployment and automated technical verification | Baseline verified (117 tests; CI #25) |
| Initial participant testing | Completed (four external testers) |
| Feedback-driven interface improvements | Implemented and deployed |
| Focused usability retesting | One historical independent follow-up reported; final UT-005 separate |
| Developer working-core demonstration | Recorded and linked |
| Working core milestone — 15 December | Passed (Community Track) |
| Focused final UX revision | Three final-round responses collected; verify any later presentation changes separately |
| Final MVP submission — 19 December | Upcoming |
| Hackathon finals — 25–27 December | Upcoming |

## 14. AI-Use Disclosure

ChatGPT assisted with research synthesis, project planning, mathematical design, implementation guidance, catalogue validation, testing and documentation.

The solo participant reviewed the project direction, integrated and tested the implementation, validated evidence and maintained the GitHub repository.

AI-generated materials and synthetic datasets are not represented as independent field research or genuine real-world validation.

## 15. License

The project software is released under the [MIT License](LICENSE).

Third-party source materials remain subject to their respective rights.

Private research evidence, participant contact information and recordings are not included in the public repository.

---

**Asl wa Zad | أصل وزاد**

Know the origin. Support the community.
