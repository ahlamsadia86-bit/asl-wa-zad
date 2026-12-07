import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { normalizeCatalogue } from "../src/data/normalizeCatalogue.js";
import { optimizeBasket } from "../src/optimizer.js";
const snapshot = JSON.parse(
  readFileSync(
    new URL("../src/data/catalogue.snapshot.json", import.meta.url),
    "utf8",
  ).replace(/^\uFEFF/, ""),
);
const request = {
  budgetFils: 10000,
  maximumLocalPremiumFils: 0,
  requirements: [{ category: "dates", quantity: 1 }],
  fulfilment: { method: "delivery", destinationZone: "Abu Dhabi" },
};
const run = () => normalizeCatalogue(snapshot);
test("historical records partition exactly into 7 conditional, 6 excluded, 3 quarantined", () => {
  const n = run();
  assert.deepEqual(n.summary, {
    total: 16,
    conditionalCandidates: 7,
    excluded: 6,
    quarantined: 3,
    confirmedOptimizerInputs: 0,
    confirmedEligibleProducers: 0,
    knownDeliveryRules: 0,
  });
  assert.equal(
    new Set(
      [...n.candidates, ...n.excluded, ...n.quarantined].map(
        (p) => p.productId,
      ),
    ).size,
    16,
  );
});
test("normalization leaves original snapshot unchanged", () => {
  const before = structuredClone(snapshot);
  run();
  assert.deepEqual(snapshot, before);
});
test("invalid snapshot is rejected before normalization", () => {
  const d = structuredClone(snapshot);
  d.products[0].priceFils = -1;
  assert.throws(() => normalizeCatalogue(d), /Invalid historical snapshot/);
});
test("conditional candidates preserve historical price and unknown stock", () => {
  for (const p of run().candidates) {
    const original = snapshot.products.find((x) => x.productId === p.productId);
    assert.equal(p.priceFils, original.priceFils);
    assert.equal(p.packSizeGrams, original.packSizeGrams);
    assert.equal(p.stockQuantity, null);
    assert.equal(p.availability, "purchase_control_observed");
    assert.equal(p.evidenceCurrent, false);
  }
});
test("seller locality and claims never become product-level origin or producer eligibility", () => {
  for (const p of run().candidates) {
    assert.equal(p.producerId, null);
    assert.equal(p.beneficiaryEligibility, "pending");
    assert.equal(p.attributionSupported, false);
    assert.equal(p.origin.region, null);
    assert.equal(p.origin.applicable, false);
  }
});
test("historical evidence IDs resolve to original public source URLs", () => {
  const n = run();
  assert.equal(n.evidence.length, 32);
  assert.equal(new Set(n.evidence.map((e) => e.evidenceId)).size, 32);
  for (const p of n.candidates) {
    const original = snapshot.products.find((x) => x.productId === p.productId);
    assert.deepEqual(
      p.evidenceIds.map(
        (id) => n.evidence.find((e) => e.evidenceId === id).sourceUrl,
      ),
      [original.purchaseUrl, original.originClaim.sourceUrl],
    );
  }
});
test("delivery rules are not fabricated", () =>
  assert.deepEqual(run().deliveryRules, []));
test("historical dates search returns conditional only, without budget or local impact claim", () => {
  const n = run();
  const r = optimizeBasket(request, n.candidates, n.deliveryRules, {
    catalogueVersion: n.catalogueVersion,
  });
  assert.equal(r.status, "conditional");
  assert.equal(r.leastCostPlan, null);
  assert.equal(r.localSupportPlan, null);
  assert.equal(r.metrics, null);
  assert.equal(r.conditionalPlans[0].totalFils, null);
  assert.equal(r.conditionalPlans[0].lowerBoundFils, 4900);
  assert.equal(r.conditionalPlans[0].eligibleLocalUnits, 0);
});
test("historically sold-out figs and quarantined honey never enter the search", () => {
  const n = run();
  for (const category of ["figs", "honey"]) {
    const r = optimizeBasket(
      { ...request, requirements: [{ category, quantity: 1 }] },
      n.candidates,
      n.deliveryRules,
    );
    assert.equal(r.status, "no_match");
    assert.equal(r.conditionalPlans.length, 0);
  }
});
