const isId = (value) =>
  typeof value === "string" &&
  value.trim() === value &&
  value.length > 0 &&
  value.length <= 100;

const isAmount = (value) =>
  Number.isSafeInteger(value) && value >= 0 && value <= 100_000_000;

function isHttps(value) {
  try {
    return typeof value === "string" && new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function isDate(value) {
  return (
    typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString().slice(0, 10) === value
  );
}

export function normalizeReviewedCatalogue(catalogue) {
  if (!isId(catalogue?.snapshotId) || !Array.isArray(catalogue.products)) {
    throw new Error("Invalid review catalogue");
  }

  const candidates = [];
  const withheld = [];
  const evidence = [];
  const ids = new Set();
  const sellers = new Map();

  for (const p of catalogue.products) {
    // Prevent invalid or duplicate research records.
    if (!isId(p?.productId) || ids.has(p.productId) || !isId(p.reviewStatus)) {
      throw new Error("Invalid or duplicate research record");
    }

    ids.add(p.productId);

    // Only reviewed conditional candidates enter this adapter.
    if (p.reviewStatus !== "conditional") {
      withheld.push({
        productId: p.productId,
        reason: p.reviewStatus,
      });

      continue;
    }

    // Do not promote historical research into verified offers.
    if (
      p.approvedOptimizerInput !== false ||
      p.confirmedLocalCredit !== false ||
      p.producerEligibility !== "pending"
    ) {
      throw new Error(`Unexpected approval flags: ${p.productId}`);
    }

    // Validate fields required by the optimizer.
    if (
      typeof p.name !== "string" ||
      !p.name.trim() ||
      !isId(p.sellerName) ||
      !isId(p.category) ||
      !isHttps(p.purchaseUrl) ||
      !isDate(p.recheckDate) ||
      !Array.isArray(p.limitations) ||
      !p.limitations.every((item) => typeof item === "string") ||
      !(
        p.packSizeGrams === null ||
        (isAmount(p.packSizeGrams) && p.packSizeGrams > 0)
      ) ||
      !(p.stockQuantity === null || isAmount(p.stockQuantity)) ||
      !(p.priceFils === null || isAmount(p.priceFils))
    ) {
      throw new Error(`Invalid conditional record: ${p.productId}`);
    }

    // Withhold candidates with unresolved critical problems.
    if (
      p.priceFils === null ||
      p.stockQuantity === 0 ||
      p.originClaim?.strength === "conflicting"
    ) {
      withheld.push({
        productId: p.productId,
        reason: "unpriced_zero_stock_or_conflict",
      });

      continue;
    }

    // Seller identity is not proof of producer identity.
    const sellerId = p.sellerName;

    sellers.set(sellerId, {
      sellerId,
      name: p.sellerName,
    });

    const listingId = `review:${p.productId}:listing`;

    if (!isId(listingId)) {
      throw new Error("Evidence ID too long");
    }

    evidence.push({
      evidenceId: listingId,
      productId: p.productId,
      sourceUrl: p.purchaseUrl,
      observedOn: p.recheckDate,
      originClaim: structuredClone(p.originClaim ?? null),
      limitations: [...p.limitations],
    });

    candidates.push({
      productId: p.productId,
      sellerId,
      name: p.name,
      category: p.category,

      priceFils: p.priceFils,
      packSizeGrams: p.packSizeGrams,

      purchaseUrl: p.purchaseUrl,
      evidenceIds: [listingId],

      availability:
        p.cartTested === true ? "purchase_control_observed" : "unknown",

      // No live quantity confirmation.
      stockQuantity: null,

      // No confirmed producer attribution.
      producerId: null,
      beneficiaryEligibility: "pending",
      attributionSupported: false,
      evidenceCurrent: false,

      // Preserve uncertainty instead of inventing provenance.
      origin: {
        type: "unknown",
        strength: "insufficient",
        region: null,
        applicable: false,
      },

      historicalLocality: p.locality,
      observationDate: p.recheckDate,
      limitations: [...p.limitations],
    });
  }

  if (candidates.length > 30) {
    throw new Error("Optimizer supports at most 30 candidates");
  }

  return {
    candidates,
    withheld,
    evidence,
    sellers: [...sellers.values()],

    // No verified destination-specific rules yet.
    deliveryRules: [],

    summary: {
      total: catalogue.products.length,
      conditionalCandidates: candidates.length,
      withheld: withheld.length,
      confirmedOptimizerInputs: 0,
      confirmedEligibleProducers: 0,
      knownDeliveryRules: 0,
    },
  };
}
