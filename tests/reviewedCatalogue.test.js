import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { normalizeReviewedCatalogue } from "../src/data/normalizeReviewedCatalogue.js";

import { optimizeBasket } from "../src/optimizer.js";

const catalogue = JSON.parse(
  readFileSync(
    new URL("../src/data/catalogue.review.public.json", import.meta.url),
    "utf8",
  ).replace(/^\uFEFF/, ""),
);

function exampleRequest(budgetFils = 15000) {
  return {
    budgetFils,
    maximumLocalPremiumFils: 0,

    requirements: [
      {
        category: "cookie",
        quantity: 1,
        minimumPackSizeGrams: 0,
      },
      {
        category: "sidr_honey",
        quantity: 1,
        minimumPackSizeGrams: 500,
      },
    ],

    fulfilment: {
      method: "delivery",
      destinationZone: "Abu Dhabi",
    },

    requireEligibleProducer: false,
  };
}

function selectedRealProducts(normalized) {
  const products = normalized.candidates.filter((product) =>
    ["FE002-N02", "P-015"].includes(product.productId),
  );

  assert.equal(products.length, 2);

  return products;
}

test("expanded research records are safely partitioned", () => {
  const result = normalizeReviewedCatalogue(catalogue);

  assert.equal(result.summary.total, 26);

  assert.equal(result.candidates.length + result.withheld.length, 26);

  assert.equal(result.summary.confirmedOptimizerInputs, 0);

  for (const candidate of result.candidates) {
    const source = catalogue.products.find(
      (p) => p.productId === candidate.productId,
    );

    assert.equal(source.reviewStatus, "conditional");
    assert.equal(candidate.priceFils, source.priceFils);
    assert.equal(candidate.packSizeGrams, source.packSizeGrams);
  }
});

test("authentic candidates receive no unsupported local credit", () => {
  const result = normalizeReviewedCatalogue(catalogue);

  assert.ok(result.candidates.length > 0);

  for (const product of result.candidates) {
    assert.equal(product.stockQuantity, null);
    assert.equal(product.producerId, null);
    assert.equal(product.beneficiaryEligibility, "pending");
    assert.equal(product.attributionSupported, false);
    assert.equal(product.evidenceCurrent, false);
    assert.equal(product.origin.applicable, false);
  }

  assert.equal(result.deliveryRules.length, 0);
});

test("expanded evidence references resolve to authentic listing URLs", () => {
  const result = normalizeReviewedCatalogue(catalogue);

  for (const candidate of result.candidates) {
    for (const evidenceId of candidate.evidenceIds) {
      const record = result.evidence.find((e) => e.evidenceId === evidenceId);

      assert.ok(record);

      assert.equal(record.sourceUrl, candidate.purchaseUrl);

      assert.equal(new URL(record.sourceUrl).protocol, "https:");
    }
  }
});

test("authentic mixed-category basket has AED 139 conditional lower bound", () => {
  const normalized = normalizeReviewedCatalogue(catalogue);

  const result = optimizeBasket(
    exampleRequest(),
    selectedRealProducts(normalized),
    normalized.deliveryRules,
  );

  assert.equal(result.status, "conditional");
  assert.equal(result.searchComplete, true);

  const plan = result.conditionalPlans[0];

  assert.equal(plan.subtotalFils, 13900);
  assert.equal(plan.lowerBoundFils, 13900);
  assert.equal(plan.totalFils, null);
  assert.equal(plan.eligibleLocalUnits, 0);

  assert.ok(plan.sellerCosts.every((seller) => seller.deliveryFils === null));

  assert.equal(result.leastCostPlan, null);
  assert.equal(result.localSupportPlan, null);
  assert.equal(result.metrics, null);
});

test("authentic basket rejected one fils below recorded merchandise cost", () => {
  const normalized = normalizeReviewedCatalogue(catalogue);

  const result = optimizeBasket(
    exampleRequest(13899),
    selectedRealProducts(normalized),
    normalized.deliveryRules,
  );

  assert.equal(result.status, "no_match");
  assert.equal(result.conditionalPlans.length, 0);
});

test("duplicate research IDs and unsupported approval promotion rejected", () => {
  const duplicate = structuredClone(catalogue);

  duplicate.products.push(structuredClone(duplicate.products[0]));

  assert.throws(() => normalizeReviewedCatalogue(duplicate), /duplicate/);

  const promoted = structuredClone(catalogue);

  const candidate = promoted.products.find(
    (p) => p.reviewStatus === "conditional",
  );

  candidate.approvedOptimizerInput = true;

  assert.throws(() => normalizeReviewedCatalogue(promoted), /approval flags/);
});

test("normalization does not modify original research evidence", () => {
  const original = structuredClone(catalogue);

  normalizeReviewedCatalogue(catalogue);

  assert.deepEqual(catalogue, original);
});
