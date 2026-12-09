import { readFileSync, writeFileSync } from "node:fs";
import { normalizeCatalogue } from "./normalizeCatalogue.js";

const snapshot = JSON.parse(
  readFileSync(
    new URL("./catalogue.snapshot.json", import.meta.url),
    "utf8",
  ).replace(/^\uFEFF/, ""),
);

const normalized = normalizeCatalogue(snapshot);

const statuses = new Map();

normalized.candidates.forEach((product) => {
  statuses.set(product.productId, "conditional");
});

normalized.excluded.forEach((product) => {
  statuses.set(product.productId, "excluded");
});

normalized.quarantined.forEach((product) => {
  statuses.set(product.productId, "quarantined");
});

const products = snapshot.products.map((product) => {
  const status = statuses.get(product.productId);

  if (!status) {
    throw new Error(`Missing classification: ${product.productId}`);
  }

  return {
    ...product,
    reviewStatus: status,
  };
});

const browserCatalogue = {
  snapshotId: snapshot.snapshotId,
  preparedDate: snapshot.preparedDate,
  dataType: "historical_conditional_only",
  summary: normalized.summary,
  products,
  optimizerInputs: normalized.candidates,
  deliveryRules: [],
};
writeFileSync(
  new URL("./catalogue.browser.json", import.meta.url),
  JSON.stringify(browserCatalogue, null, 2) + "\n",
  "utf8",
);

console.log("Browser catalogue generated successfully.");
console.table(normalized.summary);
