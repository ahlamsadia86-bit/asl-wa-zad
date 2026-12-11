import { readFileSync, writeFileSync } from "node:fs";

import { normalizeReviewedCatalogue } from "./normalizeReviewedCatalogue.js";

const catalogue = JSON.parse(
  readFileSync(
    new URL("./catalogue.review.public.json", import.meta.url),
    "utf8",
  ).replace(/^\uFEFF/, ""),
);

const normalized = normalizeReviewedCatalogue(catalogue);

const browserCatalogue = {
  snapshotId: catalogue.snapshotId,
  preparedDate: catalogue.preparedDate,

  dataType: "expanded_historical_conditional_only",

  summary: normalized.summary,

  products: catalogue.products,

  optimizerInputs: normalized.candidates,

  deliveryRules: normalized.deliveryRules,

  evidence: normalized.evidence,

  withheld: normalized.withheld,
};

writeFileSync(
  new URL("./catalogue.browser.json", import.meta.url),
  JSON.stringify(browserCatalogue, null, 2) + "\n",
  "utf8",
);

console.log("Expanded browser catalogue generated successfully.");

console.table(normalized.summary);

console.log(
  "Conditional exploration only. Final purchasing " +
    "conditions and eligible local impact remain unconfirmed.",
);
