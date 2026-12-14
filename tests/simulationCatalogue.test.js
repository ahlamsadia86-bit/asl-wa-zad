import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { optimizeBasket, eligibleLocal } from "../src/optimizer.js";
import { simulationProducts, simulationDeliveryRules, simulationCatalogueVersion } from "../src/data/simulationCatalogue.js";
import { exampleProducts, rule, request } from "./fixtures.js";

const run = (overrides = {}) => optimizeBasket(request(overrides), simulationProducts, simulationDeliveryRules, { catalogueVersion: simulationCatalogueVersion });
const requirement = (category, quantity = 1, minimumPackSizeGrams = 0) => ({ category, quantity, minimumPackSizeGrams });

test("expanded simulation covers exactly the five authentic shopping categories with unique fictional candidates", () => {
  const authentic = JSON.parse(readFileSync(new URL("../src/data/catalogue.review.public.json", import.meta.url), "utf8"));
  const expected = ["cookie", "date_halwa", "date_seed_coffee", "dates", "sidr_honey"];
  assert.deepEqual([...new Set(simulationProducts.map(p => p.category))].sort(), expected);
  assert.deepEqual([...new Set(authentic.products.filter(p => p.reviewStatus === "conditional").map(p => p.category))].sort(), expected);
  assert.equal(simulationProducts.length, 11);
  assert.equal(new Set(simulationProducts.map(p => p.productId)).size, 11);
  for (const p of simulationProducts) {
    assert.ok(!authentic.products.some(a => a.productId === p.productId));
    assert.ok(p.name.startsWith("Example "));
    assert.equal(new URL(p.purchaseUrl).hostname, "example.com");
    assert.ok(p.evidenceIds.every(id => id.startsWith("synthetic-evidence-")));
    assert.equal(eligibleLocal(p), p.beneficiaryEligibility === "eligible");
  }
});

test("original date candidates and delivery assumptions remain identical to the established test fixture", () => {
  assert.deepEqual(simulationProducts.filter(p => p.category === "dates").map(({name, ...p}) => p), exampleProducts);
  assert.deepEqual(simulationDeliveryRules, [rule()]);
});

test("original AED 200 dates scenario remains reproducible", () => {
  const result = run();
  assert.equal(result.status, "feasible");
  assert.equal(result.leastCostPlan.totalFils, 14000);
  assert.equal(result.localSupportPlan.totalFils, 17000);
  assert.equal(result.metrics.eligibleLocalUnits, 4);
});

test("original AED 150 dates scenario remains reproducible", () => {
  const result = run({ budgetFils: 15000 });
  assert.equal(result.status, "feasible");
  assert.equal(result.leastCostPlan.totalFils, 14000);
  assert.equal(result.localSupportPlan.totalFils, 14750);
  assert.equal(result.metrics.eligibleLocalUnits, 1);
});

test("mixed basket across all five categories respects budget and premium", () => {
  const requirements = ["cookie", "date_halwa", "date_seed_coffee", "dates", "sidr_honey"].map(c => requirement(c));
  const result = run({ requirements, budgetFils: 20000, maximumLocalPremiumFils: 3000 });
  assert.equal(result.status, "feasible");
  assert.equal(result.searchComplete, true);
  assert.equal(result.leastCostPlan.totalFils, 16600);
  assert.equal(result.localSupportPlan.totalFils, 18550);
  assert.equal(result.metrics.eligibleLocalUnits, 4);
  assert.ok(result.metrics.additionalCostFils <= 3000);
  assert.ok(result.localSupportPlan.totalFils <= 20000);
});

test("zero premium chooses the lowest-cost basket; insufficient budget returns no match", () => {
  const requirements = [requirement("cookie"), requirement("sidr_honey")];
  const result = run({ requirements, budgetFils: 20000, maximumLocalPremiumFils: 0 });
  assert.equal(result.leastCostPlan.totalFils, 9100);
  assert.equal(result.localSupportPlan.totalFils, 9100);
  assert.equal(result.metrics.eligibleLocalUnits, 0);
  assert.equal(run({ requirements, budgetFils: 9099 }).status, "no_match");
});

test("fictional eligibility filter and minimum pack weights remain enforced", () => {
  const result = run({ requirements: [requirement("sidr_honey", 1, 500)], requireEligibleProducer: true, budgetFils: 20000 });
  assert.equal(result.status, "feasible");
  assert.equal(result.leastCostPlan.totalFils, 10500);
  assert.equal(result.metrics.eligibleLocalUnits, 1);
  assert.equal(run({ requirements: [requirement("cookie", 1, 101)] }).status, "no_match");
});

test("fictional stock constraints and existing twenty-unit limit remain enforced", () => {
  assert.equal(run({ requirements: [requirement("dates", 19)], budgetFils: 100000 }).status, "no_match");
  assert.equal(run({ requirements: [requirement("cookie", 20)], budgetFils: 100000 }).status, "feasible");
  assert.throws(() => run({ requirements: [requirement("cookie", 21)], budgetFils: 100000 }), /Invalid|20 items/);
});
