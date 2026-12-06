# ALG-001 — Local Economic Opportunity Optimization v1.0
5 December 2026. Proposed mathematical design; first implemented core v0.1.0. This is not a novel underlying branch-and-bound technique, a complete MVP, or actual community impact.

## Inputs and hard constraints
For each category k, choose nonnegative integer quantities x_i with sum over category k = Q_k; enforce requested minimum pack size, origin region/types/strength, known stock, optionally mandatory eligible independent producer. Unique category rows and exact required quantities; no automatic category substitution. Products and seller terms must be supported by reviewed evidence, current for an unqualified feasible result. Unknown stock/pack size/origin/fees/minimums/staleness => conditional, known failure => exclude/reject. Missing prices exclude from priced search with limitation. Preorder unsupported in v0.1, not silently accepted. Distinguish evidence strength, scope and applicability from origin activity. Pending producer eligibility gives zero confirmed local coverage. Do not infer supplier independence from regional branding. Data normalized by a future evidence adapter; v0.1 validates input shapes and reviewed flags only.

Cost in integer fils: S_j = sum p_i*x_i for seller j. T = sum_j(S_j + D_j(S_j, zone, method)). Each active seller charged once, nonnegative fees; minimum orders enforced, free threshold applied only at completed basket. Unknown fee/minimum or stale rule => conditional. Lower bound is product subtotal + supported nonnegative fees; conditional not a confirmed price. Feasible T <= B. Unknown cost never treated as zero; known lower bound > B rejects. No guarantee of actual stock/checkout from snapshot data.

## Ranking
Plan A: minimize T among fully supported feasible plans, then stable line identifiers. Plan B: among same feasible plans with T <= min(B,T_A+P) maximize L=sum e_i*x_i, then minimize T, then stable IDs. e_i=1 only for evidence-supported attributable eligible local producer, otherwise 0. P defaults to zero unless customer opts in. Compare identical required categories/quantities/size/origin/destination in same catalogue; never imply cheapest market-wide. If hard eligibility mandates local for every unit, equal coverage is expected. Eligible product subtotal is potential attributed spending, not revenue or profit. Conditional plans are separate; no definite comparative premium if no established fully feasible baseline. One conditional plan with least lower bound is retained in v0.1, not an exhaustive list.

## Pseudocode
1. Validate input and normalized candidate records; classify mandatory failures and unresolved constraints.
2. Group products by required category, stable ID order. Begin empty basket.
3. DFS by required unit: choose a product at an index >= last chosen index within category; respect stock cap; move to next category after fulfilling current quantity. This enumerates each multiset once. Safe pruning: merchandise subtotal > B; remaining known/optimistic capacity cannot fill quantity; subtotal + remaining quantity * lowest remaining unit price > B. Do not prune on current delivery fee (future units can cross free threshold).
4. At complete basket evaluate per-seller delivery, minimum order, known lower bound and all uncertainty flags. Reject known infeasibility. Retain cheapest fully feasible basket per eligible-local-unit count; retain best conditional lower-bound plan separately.
5. If complete, select A as cheapest overall and B as highest coverage within accepted premium; break ties by cost then stable IDs. Calculate coverage improvement in percentage points, cost difference, eligible product subtotal, distinct eligible producers.
6. Return feasible / conditional / no_match (only within priced reviewed dataset) or search_incomplete. If search cap reached, any least-cost incumbent is provisional and local-support comparison withheld because true baseline is unknown. Never claim an optimum or exhaustive no-match after cap.

## Complexity and implementation limits
For n candidates and Q units in one category with repetition, at most C(n+Q-1,Q) complete multisets before filtering and stock constraints; multiple disjoint category groups multiply respective counts. Worst case combinatorial/exponential when input grows. DFS visits partial states too; each leaf costs O(Q*m) with simple delivery-rule lookup (m rules), plus bookkeeping. Depth O(Q) plus category transitions; retain at most Q+1 best fully feasible plans and one conditional plan, rather than all baskets. First core limits 30 candidates, six total units, 300,000 nodes by default; incomplete status when exceeded. Browser worker/latency benchmark pending. Safe bounds are intentionally conservative, not objective-bound solver proof for arbitrary large catalogues.

## Acceptance tests
Exact budget; one fils over; sold out; known stock caps; unknown stock; cart control; strict origin/strength; scope; unknown pack size; pending beneficiary credit; strict eligibility; same-seller fee once; different sellers; unknown fee; free delivery threshold; minimum order; unknown minimum; stale evidence; missing evidence; invalid requests; search cap; deterministic tie behavior; re-evaluation after price change; premium zero; coverage-first not spending; independent exhaustive reference on 100 deterministic small synthetic cases. Results in docs/test-results.txt. The current 26 test cases are not the complete eventual MVP/UX suite. No authentic purchasing or user tests yet.

## Sources
- Google OR-Tools knapsack and integer branch-and-bound: https://developers.google.com/optimization/pack/knapsack
- INFORMS overview of branch-and-bound: https://www.informs.org/Publications/OR-MS-Tomorrow/Using-Modern-Tools-for-Operations-Research-Concepts-Codes
- Ajv: https://ajv.js.org/guide/getting-started
- Node test runner: https://nodejs.org/api/test.html
