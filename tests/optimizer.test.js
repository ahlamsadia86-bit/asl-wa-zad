import test from "node:test";
import assert from "node:assert/strict";
import { optimizeBasket } from "../src/optimizer.js";
import { product, local, rule, request, exampleProducts } from "./fixtures.js";
const run = (p = exampleProducts, r = request(), d = [rule()], opts) =>
  optimizeBasket(r, p, d, opts);
test("comparison: local units maximized, not spending; equal coverage prefers cheaper product", () => {
  let x = run();
  assert.equal(x.status, "feasible");
  assert.equal(x.leastCostPlan.totalFils, 14000);
  assert.equal(x.localSupportPlan.totalFils, 17000);
  assert.equal(x.localSupportPlan.eligibleLocalUnits, 4);
  assert.equal(x.metrics.coverageImprovementPp, 100);
  assert.equal(x.metrics.additionalCostFils, 3000);
  assert.equal(x.localSupportPlan.lines[0].productId, "local");
});
test("zero premium prevents additional spend", () => {
  const x = run(exampleProducts, request({ maximumLocalPremiumFils: 0 }));
  assert.equal(x.localSupportPlan.eligibleLocalUnits, 0);
});
test("exact budget accepted", () =>
  assert.equal(
    run([product("p")], request({ budgetFils: 14000 })).status,
    "feasible",
  ));
test("one fils over budget rejected", () =>
  assert.equal(
    run([product("p")], request({ budgetFils: 13999 })).status,
    "no_match",
  ));
test("sold out excluded", () => {
  const x = run([
    product("cheap", { priceFils: 1, availability: "sold_out" }),
    product("p"),
  ]);
  assert.equal(x.leastCostPlan.lines[0].productId, "p");
  assert.ok(x.excluded.some((e) => e.reasons.includes("sold_out")));
});
test("stock cap respected", () =>
  assert.equal(run([product("p", { stockQuantity: 3 })]).status, "no_match"));
test("unknown stock is conditional", () => {
  const x = run([product("p", { stockQuantity: null })]);
  assert.equal(x.status, "conditional");
  assert.equal(x.leastCostPlan, null);
});
test("cart control does not confirm stock", () =>
  assert.equal(
    run([product("p", { availability: "purchase_control_observed" })]).status,
    "conditional",
  ));
test("strict origin excludes nonmatching and weaker evidence", () => {
  const x = run(
    [product("p"), local("l")],
    request({
      originRequirement: {
        region: "Al Dhafra",
        acceptedOriginTypes: ["grown"],
        minimumEvidenceStrength: "independent",
      },
    }),
  );
  assert.equal(x.status, "no_match");
});
test("seller-level nonapplicable origin stays conditional", () => {
  const x = run(
    [
      local("p", {
        origin: {
          type: "grown",
          region: "Al Dhafra",
          strength: "seller_declared",
          applicable: false,
        },
      }),
    ],
    request({
      originRequirement: {
        region: "Al Dhafra",
        acceptedOriginTypes: ["grown"],
        minimumEvidenceStrength: "seller_declared",
      },
    }),
  );
  assert.equal(x.status, "conditional");
});
test("missing pack size conditional", () =>
  assert.equal(
    run([product("p", { packSizeGrams: null })]).status,
    "conditional",
  ));
test("pending producer eligibility gives zero confirmed local units", () => {
  const x = run([product("p", { beneficiaryEligibility: "pending" })]);
  assert.equal(x.leastCostPlan.eligibleLocalUnits, 0);
});
test("mandatory eligibility makes pending conditional", () =>
  assert.equal(
    run(
      [product("p", { beneficiaryEligibility: "pending" })],
      request({ requireEligibleProducer: true }),
    ).status,
    "conditional",
  ));
test("flat fee charged once for two categories from same seller", () => {
  const p = [
    product("d", { priceFils: 1000 }),
    product("h", { category: "honey", priceFils: 2000 }),
  ];
  const r = request({
    requirements: [
      { category: "dates", quantity: 1 },
      { category: "honey", quantity: 1 },
    ],
  });
  const x = run(p, r, [rule("seller-a", { baseFeeFils: 500 })]);
  assert.equal(x.leastCostPlan.totalFils, 3500);
});
test("fees summed for two sellers", () => {
  const p = [
    product("d", { priceFils: 1000 }),
    product("h", { category: "honey", sellerId: "seller-b", priceFils: 2000 }),
  ];
  const r = request({
    requirements: [
      { category: "dates", quantity: 1 },
      { category: "honey", quantity: 1 },
    ],
  });
  assert.equal(
    run(p, r, [
      rule("seller-a", { baseFeeFils: 500 }),
      rule("seller-b", { baseFeeFils: 700 }),
    ]).leastCostPlan.totalFils,
    4200,
  );
});
test("unknown fee never interpreted as zero", () => {
  const x = run([product("p")], request(), []);
  assert.equal(x.status, "conditional");
  assert.equal(x.conditionalPlans[0].totalFils, null);
  assert.equal(x.conditionalPlans[0].lowerBoundFils, 14000);
});
test("free delivery threshold makes otherwise overbudget partial fee feasible", () => {
  const p = [product("p", { priceFils: 4500 })];
  const d = [
    rule("seller-a", {
      baseFeeFils: 16000,
      thresholdStatus: "known",
      freeDeliveryThresholdFils: 18000,
    }),
  ];
  assert.equal(
    run(p, request({ budgetFils: 18000 }), d).leastCostPlan.totalFils,
    18000,
  );
});
test("minimum order applied per seller", () =>
  assert.equal(
    run([product("p")], request(), [
      rule("seller-a", { minimumOrderFils: 15000 }),
    ]).status,
    "no_match",
  ));
test("unknown minimum order conditional", () =>
  assert.equal(
    run([product("p")], request(), [
      rule("seller-a", { minimumOrderFils: null }),
    ]).status,
    "conditional",
  ));
test("stale evidence conditional", () =>
  assert.equal(
    run([product("p", { evidenceCurrent: false })]).status,
    "conditional",
  ));
test("missing evidence excluded", () =>
  assert.equal(run([product("p", { evidenceIds: [] })]).status, "no_match"));
test("invalid input and duplicate categories rejected", () => {
  assert.throws(() => run(exampleProducts, request({ budgetFils: -1 })));
  assert.throws(() =>
    run(
      exampleProducts,
      request({
        requirements: [
          { category: "dates", quantity: 1 },
          { category: "dates", quantity: 1 },
        ],
      }),
    ),
  );
});
test("search limit disclosed, no false optimum", () => {
  const x = run(exampleProducts, request(), [rule()], { maxNodes: 1 });
  assert.equal(x.status, "search_incomplete");
  assert.equal(x.searchComplete, false);
  assert.equal(x.localSupportPlan, null);
});
test("deterministic when input ordering changes", () => {
  const a = run(),
    b = run([...exampleProducts].reverse());
  assert.deepEqual(a.leastCostPlan, b.leastCostPlan);
  assert.deepEqual(a.localSupportPlan, b.localSupportPlan);
});
test("re-evaluate changed price with same original request", () => {
  const p = [product("p")];
  assert.equal(run(p, request({ budgetFils: 14000 })).status, "feasible");
  assert.equal(
    run([{ ...p[0], priceFils: 3501 }], request({ budgetFils: 14000 })).status,
    "no_match",
  );
});
test("reference enumeration agrees on 100 deterministic small synthetic cases", () => {
  let seed = 1337;
  const rnd = (n) => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed >>> 8) % n;
  };
  for (let t = 0; t < 100; t++) {
    const p = Array.from({ length: 4 }, (_, i) =>
      (i % 2 ? local : product)("p" + i, {
        priceFils: 100 + rnd(500),
        stockQuantity: 1 + rnd(4),
        sellerId: i < 2 ? "seller-a" : "seller-b",
      }),
    );
    const d = [
      rule("seller-a", {
        baseFeeFils: 50 + rnd(300),
        thresholdStatus: "known",
        freeDeliveryThresholdFils: 500 + rnd(900),
      }),
      rule("seller-b", { baseFeeFils: 50 + rnd(300) }),
    ];
    const qty = 1 + rnd(4),
      budget = 100 + rnd(2200),
      premium = rnd(500);
    const r = request({
      budgetFils: budget,
      maximumLocalPremiumFils: premium,
      requirements: [{ category: "dates", quantity: qty }],
    });
    const combos = [];
    // Independent four-loop enumeration and separate cost calculation, no optimizer functions.
    for (let a = 0; a <= p[0].stockQuantity; a++)
      for (let b = 0; b <= p[1].stockQuantity; b++)
        for (let c = 0; c <= p[2].stockQuantity; c++)
          for (let e = 0; e <= p[3].stockQuantity; e++) {
            if (a + b + c + e !== qty) continue;
            const sa = a * p[0].priceFils + b * p[1].priceFils,
              sb = c * p[2].priceFils + e * p[3].priceFils;
            const cost =
              sa +
              sb +
              (sa && sa < d[0].freeDeliveryThresholdFils
                ? d[0].baseFeeFils
                : 0) +
              (sb ? d[1].baseFeeFils : 0);
            if (cost <= budget) combos.push({ cost, coverage: b + e });
          }
    const x = run(p, r, d);
    assert.equal(x.searchComplete, true);
    if (!combos.length) {
      assert.equal(x.status, "no_match");
      continue;
    }
    const min = Math.min(...combos.map((k) => k.cost));
    const best = combos
      .filter((k) => k.cost <= min + premium)
      .sort((a, b) => b.coverage - a.coverage || a.cost - b.cost)[0];
    assert.equal(x.leastCostPlan.totalFils, min, `case ${t}`);
    assert.equal(x.localSupportPlan.totalFils, best.cost, `case ${t}`);
    assert.equal(
      x.localSupportPlan.eligibleLocalUnits,
      best.coverage,
      `case ${t}`,
    );
  }
});
