# ALG-001 — Local Economic Opportunity Optimization v1.2

**Project:** Asl wa Zad (Origin and Provision)  
**Tatweer Hackathon 2026 — Community Track**  
**Original design:** 5 December 2026 (v1.0)  
**Documentation revision:** 15 December 2026 (v1.2)  
**Implementation status:** Deployed React working core, evidence-aware catalogue, automated CI, fictional simulation and initial external usability testing; live purchasing and producer eligibility remain unconfirmed.

This revision preserves the historical evidence pipeline and original mathematical objectives while documenting the current deployed working core. The contribution is the application of evidence-aware comparative purchasing optimization to the Al Dhafra community, not a claim to have invented branch-and-bound or established actual economic impact.

## 1. Evidence preparation and integration

The historical FE-001 catalogue is stored in [`catalogue.snapshot.json`](../src/data/catalogue.snapshot.json). [`catalogue.snapshot.schema.json`](../src/data/catalogue.snapshot.schema.json) and [`validateSnapshot.js`](../src/data/validateSnapshot.js) check structure and selected semantic constraints, including unique IDs, valid values and URLs, observation chronology, and prevention of unreviewed eligibility promotion. [`normalizeCatalogue.js`](../src/data/normalizeCatalogue.js) converts admissible historical records into optimizer-compatible conditional candidates while preserving the original snapshot and source references.

| Historical evidence status           | Count | Treatment                               |
| ------------------------------------ | ----: | --------------------------------------- |
| Purchase control observed            |     7 | Conditional candidates only             |
| Historically sold out                |     6 | Excluded from current historical search |
| Needs recheck / conflicting evidence |     3 | Quarantined pending review              |
| Total product candidates             |    16 | Across four sellers                     |
| Confirmed optimizer inputs           |     0 | No promotion to confirmed offers        |
| Confirmed eligible producers         |     0 | No confirmed local coverage credit      |
| Known delivery rules                 |     0 | No fabricated fees or terms             |

All 16 historical records have unknown stock quantity and unresolved producer eligibility, delivery fees and minimum order requirements; eight have unknown pack size. Three records have conflicting origin evidence. These are historical observations, not verified live offers. Validation of URL syntax or a reference does not independently authenticate the underlying claim. Fresh evidence review and independently supported producer attribution remain necessary before promoting any candidate.

## 2. Inputs and hard constraints

For each category k, choose nonnegative integer quantities x_i such that the sum over category k equals Q_k. Enforce requested minimum pack size, origin region/types/strength, known stock, and optionally mandatory eligible independent producer status. Require unique category rows and exact quantities; no automatic category substitution.

Products and seller terms must have sufficiently current, reviewed evidence for an unqualified feasible result. Unknown stock, pack size, origin, fees, minimum orders or stale evidence are conditional when relevant to the request; known failures are excluded or rejected. Missing prices exclude records from priced search, with that limitation disclosed. Preorders are unsupported in v0.1. Distinguish evidence strength, scope and applicability from origin activity. Pending producer eligibility gives zero confirmed local coverage. Do not infer independent production from seller location or regional branding.

The core consumes normalized inputs and validates their shape and reviewed flags; the historical adapter now exists but does not independently verify real-world evidence or confer eligibility.

### Delivered cost

Use integer fils throughout. For each seller j:

- S_j = sum of p_i \* x_i for products purchased from seller j.
- T = sum over active sellers j of (S_j + D_j(S_j, zone, method)).
- B is the customer's maximum budget; a fully feasible basket requires T <= B.

Charge each active seller once. Fees are nonnegative; minimum orders are enforced and free-delivery thresholds are evaluated at the completed basket. Unknown fee, minimum order or stale rule remains conditional. A lower bound is merchandise subtotal plus supported nonnegative fees; it is not a confirmed total. Unknown costs are never treated as zero for confirmed feasibility. Reject if the known lower bound exceeds B. No guarantee of actual stock or checkout follows from snapshot data.

## 3. Ranking objectives

**Plan A — Least-cost plan:** Minimize T among fully supported feasible baskets, then break ties using stable line identifiers.

**Plan B — Local-support plan:** Among the same feasible baskets satisfying T <= min(B, T_A + P), maximize L = sum of e_i \* x_i, then minimize T, then break ties using stable identifiers. Here T_A is Plan A's total and P is the customer's accepted premium (zero by default). e_i = 1 only for evidence-supported, attributable, eligible local producers; otherwise e_i = 0.

Both plans use identical category, quantity, size, origin and destination requirements within the same catalogue. Neither is a claim of market-wide lowest price. When hard eligibility requires every unit to be local, equal coverage is expected. Eligible product subtotal represents potential attributed purchasing expenditure, not realized revenue or profit. Conditional plans stay separate. Do not claim a definite comparative premium without an established fully feasible baseline. The initial engine retains one conditional plan with the lowest lower bound, not all conditional combinations.

## 4. Algorithm pseudocode

1. Validate the historical snapshot and semantic constraints. Normalize conditional candidates, exclude historical sold-out records and quarantine conflicting evidence. Keep evidence references and unresolved values.
2. Validate the purchasing request and normalized candidates; classify mandatory failures and uncertainty. Group candidates by required category in stable ID order. Start an empty basket.
3. Perform depth-first search by required unit. Select a product at an index greater than or equal to the last selected index in its category; respect stock caps and move to the next category after fulfilling the current quantity. Enumerate each multiset once.
4. Prune when merchandise subtotal exceeds budget, remaining known/optimistic capacity cannot fulfill the quantity, or subtotal plus remaining quantity times the lowest remaining unit price exceeds budget. Never prune solely on the partial basket's delivery charge: later items may qualify for free delivery.
5. At a complete basket, evaluate each seller's delivery terms, minimum order, lower bound and unresolved constraints. Reject known infeasibility. Retain the cheapest fully feasible basket for each eligible-local-unit count; separately retain the best conditional lower-bound plan.
6. If search completes, select Plan A as the cheapest overall and Plan B as the highest eligible coverage within the accepted premium; break ties by cost and stable IDs. Report coverage improvement (percentage points), cost difference, eligible product subtotal and distinct eligible producers when supported.
7. Return `feasible`, `conditional`, `no_match` or `search_incomplete`. If the search cap is reached, any least-cost incumbent is provisional, and the local-support comparison is withheld because the true baseline is unknown. Never assert an optimum or exhaustive no-match after interruption.

## 5. Complexity and implementation limits

For n candidates and Q required units in one category with repetition, at most C(n + Q - 1, Q) complete multisets exist before stock constraints and filtering. For disjoint category groups, multiply the respective counts. Worst-case search is combinatorial; partial states also contribute to runtime. With simple delivery-rule lookup, a leaf costs O(Q \* m), where m is the number of rules, plus bookkeeping. DFS depth is O(Q) plus category transitions. The engine retains at most Q + 1 best fully feasible plans and one conditional plan rather than all complete baskets.

The current limits are 30 candidates, 20 total units, six distinct requirement categories and 300,000 search nodes by default. Search interruption is disclosed. These are conservative bounds, not an arbitrary-scale performance guarantee. Developer-confirmed production acceptance checks are complete; systematic device latency benchmarking remains pending.

See [`optimizer.js`](../src/optimizer.js) and the original [synthetic benchmark results](benchmark-results.txt).

## 6. Technical acceptance tests and observed results

### Historical baseline — 7 December 2026

| Test suite                             | Passed locally |
| -------------------------------------- | -------------: |
| Optimizer                              |          26/26 |
| Catalogue validation                   |            9/9 |
| Evidence normalization and integration |            9/9 |
| **Total**                              |      **44/44** |

All 44 automated tests passed successfully in the local Windows development environment, with zero failures, cancellations or skipped tests.

The recorded test suite duration was 622.273 ms. This represents the execution time of the complete test suite, not browser latency or individual optimization runtime.

One optimizer test compares the search results against an independent exhaustive enumeration implementation across 100 deterministic small synthetic cases. These cases are included within the 26 optimizer tests, rather than counted as additional individual tests.

### Test coverage

- [Optimizer tests](../tests/optimizer.test.js): Budget boundaries, stock limits, provenance requirements, conditional evidence, seller-specific delivery fees, free-delivery thresholds, minimum orders, local-support premiums, coverage ranking, deterministic results, search limits and reference enumeration.

- [Catalogue validation tests](../tests/catalogue.test.js): Snapshot structure, required fields, monetary values, duplicate identifiers, origin classifications, URL validity, observation chronology, preservation of unknown stock and prevention of unsupported eligibility promotion.

- [Evidence normalization tests](../tests/normalization.test.js): Record classification, input immutability, invalid snapshot rejection, historical prices, unknown quantities, evidence scope, source references, delivery uncertainty, conditional recommendations and exclusion of sold-out or quarantined records.

### Testing evidence and limitations

The [original test log](test-results.txt) documents the initial 26-test execution. Subsequent local testing confirmed 44 successful tests following catalogue validation and evidence normalization integration.

The historical results demonstrate technical correctness within the tested scenarios. The subsequent release has successful CI, deployment and usability evidence; live purchasing verification remains pending.

### Current release — 14–15 December 2026

Application commit [`a219a05`](https://github.com/ahlamsadia86-bit/asl-wa-zad/commit/a219a05101c6a19ff315c33afe11b5ca6da450f3) passed [CI run #16](https://github.com/ahlamsadia86-bit/asl-wa-zad/actions/runs/49235578979): 71 tests passed, zero failures, suite duration 381.459 ms and frontend build 187 ms. Documentation-only CI run #17 also succeeded. The developer confirmed ten interactive production acceptance checks.

The expanded reviewed catalogue contains 26 records, 13 conditional candidates and 13 withheld records. The separate [fictional simulation catalogue](../src/data/simulationCatalogue.js) contains 11 candidates across five categories. The same optimization engine handles both datasets, without promoting fictional evidence into authentic purchasing claims. See [current project validation and demonstration](../README.md#10-community-impact) for anonymized participant findings.

### Reproduce locally

From the repository root, with Node.js and npm installed, execute:

```bash
npm ci
node src/data/validateSnapshot.js
node src/data/normalizeCatalogue.js
npm test
npm run demo
node benchmark.js
```

Expected automated test summary for the current application release:

```text
Tests: 71
Passed: 71
Failed: 0
Skipped: 0
```

Execution times may vary depending on the hardware and runtime environment.

The demonstration and benchmark use synthetic fixtures. Historical catalogue validation and normalization use documented product records without treating unconfirmed purchasing conditions as verified facts.

## 7. Implementation evidence and remaining work

- [First working optimization core](https://github.com/ahlamsadia86-bit/asl-wa-zad/commit/9b43918a4945f443822f3e8cbc517755560d3211)
- [Catalogue validation commit](https://github.com/ahlamsadia86-bit/asl-wa-zad/commit/f230e5f)
- [Evidence normalization commit](https://github.com/ahlamsadia86-bit/asl-wa-zad/commit/51b6fc4)
- [Project overview and AI-use disclosure](../README.md)
- [MIT License](../LICENSE)

Remaining priorities: review actionable authentic offers; verify eligible independent producer attribution and purchasing conditions; conduct further usability testing and assess maintenance sustainability. The responsive web interface, CI, deployment and initial participant testing are complete. No partnership, actual sales, or measured real-world economic impact is claimed.

## 8. Technical references

- [Google OR-Tools — Knapsack problem](https://developers.google.com/optimization/pack/knapsack): related combinatorial optimization background, not a runtime dependency.
- [INFORMS — Operations research concepts and codes](https://www.informs.org/Publications/OR-MS-Tomorrow/Using-Modern-Tools-for-Operations-Research-Concepts-Codes): background reference carried forward from v1.0.
- [Ajv — Getting started](https://ajv.js.org/guide/getting-started): JSON Schema validation.
- [Node.js — Test runner](https://nodejs.org/api/test.html): automated testing.

## Revision history

| Version | Date       | Change                                                                                                                                      |
| ------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.0     | 5 Dec 2026 | Original mathematical design and initial optimizer implementation                                                                           |
| 1.1     | 7 Dec 2026 | Documented validation and historical normalization, updated test counts, clarified limitations and reproduction steps; objectives unchanged |
| 1.2     | 15 Dec 2026 | Updated deployment and validation status, current limits and CI results; preserved historical baseline and mathematical design. |
