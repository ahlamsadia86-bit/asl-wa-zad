// Human-readable evidence labels only; never infer verification from a claim.
const statuses = {
  conditional: "Browse listing; confirmation needed",
  comparison_only: "Comparison only; not offered in shopping",
  quarantined: "On hold; conflicting or insufficient information",
  excluded: "Excluded from shopping",
};
const strengths = {
  self_declared: "Reported by the business, not independently verified",
  seller_declared: "Reported by the seller, not independently verified",
  producer_declared: "Reported by the producer, not independently verified",
  independent: "Independent source",
  insufficient: "Not enough evidence",
  conflicting: "Sources disagree",
};
const scopes = {
  seller_or_producer_level: "About the seller or producer, not this exact product",
  seller_level: "About the seller, not this exact product",
  seller_only: "About the seller, not this exact product",
  product_listing: "The product listing",
  listing_and_historical_claims: "The listing and earlier claims",
  product_specific: "This exact product",
};
const eligibility = {
  pending: "Eligibility not confirmed",
  "not assessed for local credit": "Not assessed for local support",
};
const lookup = (map, key, fallback) => Object.hasOwn(map, key) ? map[key] : fallback;
export function evidenceLabels(product) {
  return {
    status: lookup(statuses, product.reviewStatus, "Not confirmed for shopping"),
    strength: lookup(strengths, product.originClaim?.strength, "Not confirmed"),
    scope: lookup(scopes, product.originClaim?.scope, "Not confirmed"),
    eligibility: lookup(eligibility, product.producerEligibility, "Not confirmed"),
  };
}
export function evidenceCounts(products) {
  const browse = products.filter(p => p.reviewStatus === "conditional");
  return { total: products.length, browse: browse.length,
    priced: browse.filter(p => Number.isSafeInteger(p.priceFils) && p.priceFils >= 0 && p.stockQuantity !== 0 && p.originClaim?.strength !== "conflicting").length,
    notShown: products.length - browse.length };
}
