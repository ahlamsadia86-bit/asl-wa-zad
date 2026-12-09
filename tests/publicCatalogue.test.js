import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const catalogue = JSON.parse(
  readFileSync(
    new URL("../src/data/catalogue.review.public.json", import.meta.url),
    "utf8",
  ).replace(/^\uFEFF/, ""),
);

const products = catalogue.products;

test("expanded catalogue contains 26 unique research records", () => {
  assert.equal(products.length, 26);

  const ids = new Set(products.map((product) => product.productId));

  assert.equal(ids.size, 26);
});

test("expanded catalogue preserves approved classifications", () => {
  const counts = {
    conditional: 14,
    excluded: 6,
    quarantined: 3,
    comparison_only: 3,
  };

  for (const [status, expected] of Object.entries(counts)) {
    assert.equal(
      products.filter((product) => product.reviewStatus === status).length,
      expected,
    );
  }
});

test("three cart-tested products remain conditional", () => {
  const tested = products.filter((product) => product.cartTested);

  assert.equal(tested.length, 3);

  for (const product of tested) {
    assert.equal(product.reviewStatus, "conditional");
  }
});

test("unconfirmed purchasing conditions are preserved", () => {
  for (const product of products) {
    assert.equal(product.stockQuantity, null);
    assert.equal(product.deliveryFeeFils, null);
    assert.equal(product.approvedOptimizerInput, false);
    assert.equal(product.confirmedLocalCredit, false);
  }
});

test("purchasing links use HTTPS and dummy listing is excluded", () => {
  for (const product of products) {
    assert.equal(new URL(product.purchaseUrl).protocol, "https:");

    assert.ok(!product.name.toLowerCase().includes("dummy"));
  }
});
