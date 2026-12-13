# Asl wa Zad | أصل وزاد

**Know the origin. Support the community.**

A provenance-aware local purchasing and basket optimization platform designed to help customers discover Al Dhafra food businesses, make informed purchasing decisions and support eligible independent local producers.

**Tatweer Hackathon 2026 — Edition 2**

**Track:** Community | **Participation:** Solo

**Developer:** [Saadiya Ahlam M A Mannan](https://github.com/ahlamsadia86-bit)

[Live Application](https://asl-wa-zad.vercel.app/) | [GitHub Actions](https://github.com/ahlamsadia86-bit/asl-wa-zad/actions) | [Technical Design](docs/ALG-001_Optimization_Design.md)

## Project Status

**Updated: 13 December 2026**

| Component | Status |
|---|---|
| Responsive React web application | Implemented |
| Local Basket Optimizer | Implemented |
| Evidence-aware product catalogue | Implemented |
| Automated tests | 62/62 passing |
| Continuous integration | Successful |
| Production deployment | Available on Vercel |
| Participant testing | Pilot completed; independent testing in progress |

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

The application explicitly identifies conditional results when stock, delivery fees, minimum-order requirements or other purchasing conditions remain unresolved.

### Local-Support Simulation

A clearly labelled fictional scenario demonstrates how changes in budget and local-support preferences can affect purchasing recommendations.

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
| Conditional browser candidates | 13 |
| Withheld records | 13 |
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

Technical verification at commit `86ae339` confirmed successful local and continuous integration execution.

| Metric | Local | GitHub CI |
|---|---:|---:|
| Tests executed | 62 | 62 |
| Tests passed | 62 | 62 |
| Failed tests | 0 | 0 |
| Test suite duration | 461.872 ms | 242.948 ms |
| Production build | Passed | Passed |

[View verified GitHub Actions Run #13](https://github.com/ahlamsadia86-bit/asl-wa-zad/actions/runs/48976684323)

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
- Authentic conditional basket calculations.

The reported durations relate to automated test execution, not end-user response times.

Passing automated tests establishes correctness within the tested scenarios, not universal correctness or demonstrated economic impact.

## 9. Getting Started

### Prerequisites

- Node.js 22 or newer.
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

Participant testing has been initiated through a structured usability questionnaire covering five core application tasks.

A pilot submission has been verified. Independent participant results will be reported after genuine testing and consent review.

Potential local spending must not be interpreted as actual producer revenue. No confirmed partnership, completed independent participant test or measured economic uplift is claimed at this stage.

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
- Further independent participant testing and producer validation are required.

A no-match result applies only to the reviewed catalogue and selected purchasing requirements, not the entire regional market.

## 13. Development Roadmap

| Milestone | Status |
|---|---|
| Problem selection and preliminary research | Completed |
| Technical design and initial optimizer | Completed |
| Responsive application development | Implemented |
| Expanded evidence-aware catalogue | Implemented |
| Deployment and automated technical verification | Completed |
| Working core milestone — 15 December | In preparation |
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
