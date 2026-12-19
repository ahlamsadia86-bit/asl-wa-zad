import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { evidenceCounts, evidenceLabels } from "../src/data/evidencePresentation.js";
import { translate } from "../src/data/locale.js";

const products = JSON.parse(readFileSync(new URL("../src/data/catalogue.review.public.json", import.meta.url), "utf8")).products;

test("research counts match reviewed catalogue without changing the data", () => {
  const before = JSON.stringify(products);
  assert.deepEqual(evidenceCounts(products), { total:26, browse:14, priced:13, notShown:12 });
  products.forEach(evidenceLabels);
  assert.equal(JSON.stringify(products), before);
});

test("all reviewed evidence statuses are explained in both languages", () => {
  for (const p of products) {
    const labels = evidenceLabels(p);
    for (const label of Object.values(labels)) {
      assert.notEqual(translate("ar", label), label);
      assert.equal(translate("en", label), label);
    }
    assert.notEqual(labels.status, "Not confirmed for shopping");
  }
  assert.equal(evidenceLabels({reviewStatus:"constructor"}).status, "Not confirmed for shopping");
});

test("seller-wide claim and unverified producer are not treated as verified product provenance", () => {
  const p = products.find(p => p.productId === "P-001");
  const labels = evidenceLabels(p);
  assert.match(labels.strength, /not independently verified/);
  assert.match(labels.scope, /not this exact product/);
  assert.equal(labels.eligibility, "Eligibility not confirmed");
});

test("mode-specific explanation and search completion support Arabic", () => {
  for (const key of [
    "Simulation uses fictional prices, stock and producer information. It does not represent actual offers or measured impact.",
    "Real estimates use recorded product prices only. Ask sellers to confirm current prices, availability and the final amount.",
    "The calculation completed for the selected catalogue and requirements.",
    "The calculation did not complete. An optimal result cannot be confirmed.",
    "Search paths ruled out early",
  ]) assert.notEqual(translate("ar", key), key);
});
