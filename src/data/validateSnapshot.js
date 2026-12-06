import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import Ajv from "ajv";
import addFormats from "ajv-formats";

const schema = JSON.parse(
  readFileSync(
    new URL("./catalogue.snapshot.schema.json", import.meta.url),
    "utf8",
  ),
);
const ajv = new Ajv({ allErrors: true, strict: true });
addFormats(ajv);
const validateSchema = ajv.compile(schema);

// Validation does not modify or approve historical source claims.
export function validateSnapshot(data) {
  if (!validateSchema(data)) {
    return {
      valid: false,
      errors: validateSchema.errors.map(
        (e) => `${e.instancePath || "/"}: ${e.message}`,
      ),
    };
  }
  const errors = [],
    seen = new Set();
  for (const p of data.products) {
    if (seen.has(p.productId))
      errors.push(`Duplicate product ID: ${p.productId}`);
    seen.add(p.productId);
    if (p.snapshotDate > p.recheckDate || p.recheckDate > data.preparedDate) {
      errors.push(`${p.productId}: invalid observation date order`);
    }
    for (const url of [p.purchaseUrl, p.originClaim.sourceUrl]) {
      try {
        const parsed = new URL(url);
        if (
          !["http:", "https:"].includes(parsed.protocol) ||
          parsed.username ||
          parsed.password
        )
          throw new Error();
      } catch {
        errors.push(`${p.productId}: invalid public URL`);
      }
    }
    if (p.availabilityObservation === "sold_out" && p.stockQuantity > 0)
      errors.push(`${p.productId}: sold-out/stock conflict`);
  }
  if (errors.length) return { valid: false, errors };
  const count = (fn) => data.products.filter(fn).length;
  return {
    valid: true,
    errors: [],
    summary: {
      productCandidates: data.products.length,
      uniqueSellers: new Set(data.products.map((p) => p.sellerName)).size,
      purchaseControlObserved: count(
        (p) => p.availabilityObservation === "purchase_control_observed",
      ),
      historicallySoldOut: count(
        (p) => p.availabilityObservation === "sold_out",
      ),
      needsRecheck: count((p) => p.availabilityObservation === "needs_recheck"),
      unknownStock: count((p) => p.stockQuantity === null),
      unknownPackSize: count((p) => p.packSizeGrams === null),
      unknownDeliveryFee: count((p) => p.deliveryFeeFils === null),
      unknownMinimumOrder: count((p) => p.minimumOrderFils === null),
      pendingEligibility: count((p) => p.producerEligibility === "pending"),
      conflictingOrigin: count((p) => p.originClaim.strength === "conflicting"),
      approvedOptimizerInputs: 0,
    },
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  try {
    const data = JSON.parse(
      readFileSync(
        new URL("./catalogue.snapshot.json", import.meta.url),
        "utf8",
      ).replace(/^\uFEFF/, ""),
    );
    const result = validateSnapshot(data);
    if (!result.valid) {
      console.error("Snapshot validation FAILED:", result.errors);
      process.exitCode = 1;
    } else {
      console.log("Historical snapshot structure: PASS");
      console.table(result.summary);
      console.log(
        "STAGING ONLY — no live stock, origin, purchasing or eligibility confirmation.",
      );
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
