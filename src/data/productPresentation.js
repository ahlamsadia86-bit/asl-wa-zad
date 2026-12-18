// Display-only summaries. Never modify catalogue data or infer verification.
const origins = {
  "Al Mirfa (business location)": {
    label: "Al Mirfa · seller location",
    detail: "The seller is based in Al Mirfa. The origin of this product is not confirmed.",
  },
  "Al Sila (seller claim)": {
    label: "Al Sila · reported by seller",
    detail: "The seller reports Al Sila. The product's origin is not independently confirmed; earlier records stated a different location.",
  },
  "Liwa (seller claim)": {
    label: "Liwa · reported by seller",
    detail: "The seller reports cultivation in Liwa. The origin of this specific product is not confirmed.",
  },
  "Liwa (listing claim)": {
    label: "Liwa · stated in listing",
    detail: "The listing describes Liwa dates. The farm and seller's Al Dhafra location are not confirmed.",
  },
  "UAE manufacture declared": {
    label: "Made in UAE · reported by seller",
    detail: "The seller reports UAE manufacture. An Al Dhafra farm or producer has not been confirmed.",
  },
};

const notes = {
  "FE002-N01": "Confirm the price of your chosen date variety with the seller.",
  "FE002-N10": "The listing shows different sizes and prices. Ask the seller for the exact size and price.",
  "P-012": "Earlier purchase-charge information differs. Confirm the final amount with the seller.",
  "P-013": "Earlier purchase-charge information differs. Confirm the final amount with the seller.",
};
const displayNames = {
  "FE002-N01": "Mezaira Box",
  "FE002-N10": "Liwa Medjool dates",
};

export function customerProduct(product) {
  const origin = Object.hasOwn(origins, product.locality) ? origins[product.locality] : {
    label: "Location unconfirmed",
    detail: "Product origin has not been confirmed. Check with the seller.",
  };
  return {
    name: Object.hasOwn(displayNames,product.productId) ? displayNames[product.productId] : product.name,
    originLabel: origin.label,
    originDetail: origin.detail,
    note: Object.hasOwn(notes,product.productId) ? notes[product.productId] : null,
    priceKnown: Number.isSafeInteger(product.priceFils) && product.priceFils >= 0,
    packKnown: Number.isSafeInteger(product.packSizeGrams) && product.packSizeGrams > 0,
    stockKnown: Number.isSafeInteger(product.stockQuantity) && product.stockQuantity >= 0,
  };
}

export function recordedDate(value, locale) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const date = new Date(value + "T00:00:00Z");
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0,10) !== value) return null;
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-AE" : "en-GB", {
    day:"numeric", month:"short", year:"numeric", timeZone:"UTC",
  }).format(date);
}
