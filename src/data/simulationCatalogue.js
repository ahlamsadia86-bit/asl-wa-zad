// FICTIONAL DEMONSTRATION ONLY — not live stock, prices, sellers or actual impact.
// One illustrative seller, Abu Dhabi delivery, zero delivery fee/minimum order.
// The original date scenario is kept unchanged for reproducibility of UT-001.
export const simulationCatalogueVersion = "synthetic-demo-0.2";

function exampleProduct(productId, name, category, priceFils, packSizeGrams,
  { eligible = false, stockQuantity = 20, originType = "processed", producerId } = {}) {
  return {
    productId, name, sellerId: "seller-a",
    producerId: eligible ? (producerId ?? "synthetic-local-" + category) : null,
    category, priceFils, packSizeGrams,
    availability: "confirmed_available", stockQuantity,
    beneficiaryEligibility: eligible ? "eligible" : "not_eligible",
    attributionSupported: eligible, evidenceCurrent: true,
    origin: {
      type: originType, region: eligible ? "Al Dhafra" : "Example region",
      strength: eligible ? "producer_declared" : "independent", applicable: true,
    },
    evidenceIds: ["synthetic-evidence-" + productId],
    purchaseUrl: "https://example.com/" + productId,
  };
}
const dateOptions = { stockQuantity: 6, originType: "grown" };
const localDateOptions = { ...dateOptions, eligible: true, producerId: "synthetic-local-producer" };
const additionalCategories = [
  ["cookie", "cookie", 100, 600, 800, "processed"],
  ["date_halwa", "date halwa", 180, 1800, 2200, "processed"],
  ["date_seed_coffee", "date seed coffee", 250, 2200, 2800, "processed"],
  ["sidr_honey", "Sidr honey", 500, 8500, 10500, "harvested"],
];
export const simulationProducts = [
  exampleProduct("ordinary", "Example non-local dates", "dates", 3500, 250, dateOptions),
  exampleProduct("local", "Example local dates", "dates", 4250, 250, localDateOptions),
  exampleProduct("expensive", "Example premium local dates", "dates", 4875, 250, localDateOptions),
  ...additionalCategories.flatMap(([category, label, weight, ordinary, local, originType]) => [
    exampleProduct("synthetic-ordinary-" + category, "Example non-local " + label, category, ordinary, weight, { originType }),
    exampleProduct("synthetic-local-" + category, "Example local " + label, category, local, weight, { originType, eligible: true }),
  ]),
];
export const simulationDeliveryRules = [{
  sellerId: "seller-a", destinationZone: "Abu Dhabi", fulfilmentMethod: "delivery",
  feeType: "flat", baseFeeFils: 0, minimumOrderFils: 0,
  thresholdStatus: "none", freeDeliveryThresholdFils: null, evidenceCurrent: true,
}];
