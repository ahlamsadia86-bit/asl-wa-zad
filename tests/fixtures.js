// SYNTHETIC data ONLY. No actual producers, offers, or sales.
export const product = (id, overrides = {}) => ({
  productId: id,
  sellerId: "seller-a",
  producerId: null,
  category: "dates",
  priceFils: 3500,
  packSizeGrams: 250,
  availability: "confirmed_available",
  stockQuantity: 6,
  beneficiaryEligibility: "not_eligible",
  attributionSupported: false,
  evidenceCurrent: true,
  origin: {
    type: "grown",
    region: "Example region",
    strength: "independent",
    applicable: true,
  },
  evidenceIds: ["synthetic-evidence-" + id],
  purchaseUrl: "https://example.com/" + id,
  ...overrides,
});
export const local = (id, overrides = {}) =>
  product(id, {
    producerId: "synthetic-local-producer",
    beneficiaryEligibility: "eligible",
    attributionSupported: true,
    origin: {
      type: "grown",
      region: "Al Dhafra",
      strength: "producer_declared",
      applicable: true,
    },
    ...overrides,
  });
export const rule = (sellerId = "seller-a", overrides = {}) => ({
  sellerId,
  destinationZone: "Abu Dhabi",
  fulfilmentMethod: "delivery",
  feeType: "flat",
  baseFeeFils: 0,
  minimumOrderFils: 0,
  thresholdStatus: "none",
  freeDeliveryThresholdFils: null,
  evidenceCurrent: true,
  ...overrides,
});
export const request = (overrides = {}) => ({
  budgetFils: 20000,
  requirements: [{ category: "dates", quantity: 4, minimumPackSizeGrams: 200 }],
  fulfilment: { method: "delivery", destinationZone: "Abu Dhabi" },
  maximumLocalPremiumFils: 3000,
  ...overrides,
});
export const exampleProducts = [
  product("ordinary", { priceFils: 3500 }),
  local("local", { priceFils: 4250 }),
  local("expensive", { priceFils: 4875 }),
];
