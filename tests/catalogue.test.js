import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validateSnapshot } from "../src/data/validateSnapshot.js";
const snapshot = JSON.parse(
  readFileSync(
    new URL("../src/data/catalogue.snapshot.json", import.meta.url),
    "utf8",
  ).replace(/^\uFEFF/, ""),
);
const changed = (fn) => {
  const d = structuredClone(snapshot);
  fn(d);
  return d;
};
test("FE-001 staging snapshot validates without promotion to optimizer", () => {
  const r = validateSnapshot(snapshot);
  assert.equal(r.valid, true, JSON.stringify(r.errors));
  assert.equal(r.summary.productCandidates, 16);
  assert.equal(r.summary.uniqueSellers, 4);
  assert.equal(r.summary.approvedOptimizerInputs, 0);
});
test("missing required field rejected", () =>
  assert.equal(
    validateSnapshot(changed((d) => delete d.products[0].stockQuantity)).valid,
    false,
  ));
test("negative monetary value rejected", () =>
  assert.equal(
    validateSnapshot(changed((d) => (d.products[0].priceFils = -1))).valid,
    false,
  ));
test("duplicate product ID rejected even if records differ", () =>
  assert.equal(
    validateSnapshot(
      changed((d) => (d.products[1].productId = d.products[0].productId)),
    ).valid,
    false,
  ));
test("unsupported origin classification rejected", () =>
  assert.equal(
    validateSnapshot(
      changed((d) => (d.products[0].originClaim.type = "certified")),
    ).valid,
    false,
  ));
test("invalid URL rejected", () =>
  assert.equal(
    validateSnapshot(
      changed((d) => (d.products[0].purchaseUrl = "javascript:alert(1)")),
    ).valid,
    false,
  ));
test("invalid observation chronology rejected", () =>
  assert.equal(
    validateSnapshot(changed((d) => (d.products[0].recheckDate = "2026-12-02")))
      .valid,
    false,
  ));
test("unknown stock remains null and staging-only", () => {
  const d = structuredClone(snapshot);
  const r = validateSnapshot(d);
  assert.equal(r.valid, true);
  assert.equal(r.summary.unknownStock, 16);
  assert.deepEqual(d, snapshot);
});
test("unreviewed eligibility promotion rejected", () =>
  assert.equal(
    validateSnapshot(
      changed((d) => (d.products[0].producerEligibility = "eligible")),
    ).valid,
    false,
  ));
