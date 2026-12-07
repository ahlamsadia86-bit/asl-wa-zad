import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { validateSnapshot } from "./validateSnapshot.js";

// Stable internal seller identifiers; these do not establish producer identity.
const sellerIds = new Map([
  ["Kharayf", "SL-001"],
  ["Ghanayem Farm", "SL-002"],
  ["Liwa Dates Factory", "SL-003"],
  ["Al Dhafra Honey", "SL-004"],
]);

/** Convert FE-001 historical observations into conditional search inputs only.
 * This is deliberately not a general production catalogue approval workflow.
 * All source records stay unchanged. Never infer stock, region, or delivery.
 */
export function normalizeCatalogue(snapshot) {
  const validation = validateSnapshot(snapshot);
  if (!validation.valid) {
    throw new Error(
      `Invalid historical snapshot: ${validation.errors.join("; ")}`,
    );
  }
  const candidates = [],
    excluded = [],
    quarantined = [],
    evidence = [],
    sellers = new Map();
  for (const p of snapshot.products) {
    const sellerId = sellerIds.get(p.sellerName);
    if (!sellerId)
      throw new Error(`Unmapped historical seller: ${p.sellerName}`);
    sellers.set(sellerId, { sellerId, name: p.sellerName });
    // IDs identify historical observations, not independent proof of claims.
    const listingId = `${snapshot.snapshotId}:${p.productId}:listing`;
    const originId = `${snapshot.snapshotId}:${p.productId}:origin`;
    evidence.push(
      {
        evidenceId: listingId,
        productId: p.productId,
        type: "historical_listing",
        sourceUrl: p.purchaseUrl,
        observedOn: p.recheckDate,
        priceFils: p.priceFils,
        packSizeGrams: p.packSizeGrams,
        availabilityObservation: p.availabilityObservation,
        limitations: [...p.limitations],
      },
      {
        evidenceId: originId,
        productId: p.productId,
        type: "historical_origin_claim",
        sourceUrl: p.originClaim.sourceUrl,
        observedOn: p.recheckDate,
        claim: { ...p.originClaim },
        limitations: [...p.limitations],
      },
    );
    const audit = {
      productId: p.productId,
      sellerId,
      name: p.name,
      evidenceIds: [listingId, originId],
    };
    if (
      p.originClaim.strength === "conflicting" ||
      p.availabilityObservation === "needs_recheck"
    ) {
      quarantined.push({
        ...audit,
        reason: "conflicting_or_unresolved_evidence",
      });
      continue;
    }
    if (p.availabilityObservation === "sold_out" || p.stockQuantity === 0) {
      excluded.push({
        ...audit,
        reason: "historically_sold_out_or_zero_stock",
      });
      continue;
    }
    if (
      p.availabilityObservation !== "purchase_control_observed" ||
      p.priceFils === null
    ) {
      quarantined.push({
        ...audit,
        reason: "historical_offer_not_supported_for_conditional_search",
      });
      continue;
    }
    candidates.push({
      ...audit,
      category: p.category,
      priceFils: p.priceFils,
      packSizeGrams: p.packSizeGrams,
      purchaseUrl: p.purchaseUrl,
      availability: "purchase_control_observed",
      stockQuantity: null, // no current quantity confirmation
      producerId: null,
      beneficiaryEligibility: "pending",
      attributionSupported: false,
      evidenceCurrent: false, // historical observation, not reviewed for live fulfilment
      origin: {
        type: p.originClaim.type,
        strength: p.originClaim.strength,
        region: null,
        applicable: false,
      },
      // seller locality is metadata, not product-level provenance.
      historicalLocality: p.locality,
      observationDate: p.recheckDate,
      limitations: [...p.limitations],
    });
  }
  return {
    catalogueVersion: `${snapshot.snapshotId}-${snapshot.snapshotVersion}-conditional`,
    dataType: "historical_conditional_only",
    candidates,
    excluded,
    quarantined,
    evidence,
    sellers: [...sellers.values()],
    deliveryRules: [], // no destination/method-specific verified rules
    summary: {
      total: snapshot.products.length,
      conditionalCandidates: candidates.length,
      excluded: excluded.length,
      quarantined: quarantined.length,
      confirmedOptimizerInputs: 0,
      confirmedEligibleProducers: 0,
      knownDeliveryRules: 0,
    },
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  try {
    const snapshot = JSON.parse(
      readFileSync(
        new URL("./catalogue.snapshot.json", import.meta.url),
        "utf8",
      ).replace(/^\uFEFF/, ""),
    );
    const result = normalizeCatalogue(snapshot);
    console.log("Historical catalogue normalization: PASS");
    console.table(result.summary);
    console.log(
      "CONDITIONAL ONLY — historical prices, no live fulfilment or eligible-producer confirmation.",
    );
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
