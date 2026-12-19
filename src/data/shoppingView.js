import { localizedSearchText, normalizeDigits } from "./locale.js";
import { getShoppingCategory, findBudgetProducts } from "./budgetAssistant.js";
import { businessDirectory, businessFromSearch, businessPath } from "./reconnect.js";

// The URL contract is also used by previously shared links and QR codes.
const views = new Set(["home", "catalogue", "saved", "optimizer", "simulation", "evidence"]);

export function shoppingView(search, hash, directory) {
  const business = businessFromSearch(search, directory);
  const requested = hash.replace(/^#/, "");
  if (business && (!requested || requested === "catalogue")) {
    return { page: "business", business };
  }
  return { page: views.has(requested) ? requested : "home", business: "" };
}

export function localBusinessHref(key, directory) {
  return businessPath(key, directory);
}

export function visibleCategories(products) {
  const present = new Set(products.map(getShoppingCategory));
  return ["Dates", "Honey", "Bakery & sweets", "Coffee", "Other"].filter(category => present.has(category));
}

export function shoppingProducts(products, {
  search = "", category = "All", budget = "", sort = "recommended",
} = {}) {
  const browsable = products.filter(product => product.reviewStatus === "conditional");
  const source = budget.trim() === "" ? browsable : findBudgetProducts(browsable, category, normalizeDigits(budget));
  const term = search.trim().toLowerCase();
  const matches = source.filter(product => (
    (category === "All" || getShoppingCategory(product) === category) &&
    [product.name, product.sellerName, product.locality, getShoppingCategory(product), localizedSearchText(product)]
      .join(" ").toLowerCase().includes(term)
  ));
  const price = product => Number.isSafeInteger(product.priceFils) ? product.priceFils : Infinity;
  return matches.sort((a, b) => {
    if (sort === "price" || sort === "price-desc") {
      // Missing prices are never ranked as cheap or expensive; keep them last.
      if (price(a) !== price(b)) {
        if (!Number.isFinite(price(a))) return 1;
        if (!Number.isFinite(price(b))) return -1;
        return (price(a) - price(b)) * (sort === "price-desc" ? -1 : 1);
      }
    } else {
      const difference = Number(Boolean(b.cartTested)) - Number(Boolean(a.cartTested));
      if (difference) return difference;
    }
    return a.productId.localeCompare(b.productId);
  });
}

// Search results are generated only from an explicitly submitted, meaningful query.
export function submittedShoppingResults(products, query, sort = "price") {
  if (!query) return null;
  const { search = "", category = "All", budget = "" } = query;
  if (!search.trim() && category === "All" && !budget.trim()) {
    throw new Error("Choose a category, enter a product or business name, or set a maximum price.");
  }
  return shoppingProducts(products, { search, category, budget, sort: sort === "price-desc" ? "price-desc" : "price" });
}

export function savedBusinessKeys(products, saved) {
  const directory = businessDirectory(products);
  return saved.filter(key => Object.hasOwn(directory, key));
}

export function formatAED(fils) {
  return Number.isSafeInteger(fils) ? `AED ${(fils / 100).toFixed(2).replace(/\.00$/, "")}` : "Check price";
}

export function amountInFils(value) {
  const text = normalizeDigits(value).trim();
  if (!/^\d+(\.\d{1,2})?$/.test(text)) throw new Error("Enter an AED amount with up to two decimal places.");
  const [whole, decimal = ""] = text.split(".");
  const fils = Number(whole) * 100 + Number(decimal.padEnd(2, "0"));
  if (!Number.isSafeInteger(fils) || fils > 100000000) throw new Error("Enter an amount up to AED 1,000,000.");
  return fils;
}

export function basketRequest(values, simulation) {
  if (Object.values(values.items).some(item => String(item.quantity).trim() === "")) {
    throw new Error("Enter a quantity for each selected product.");
  }
  if (Object.values(values.items).some(item => !/^\d+$/.test(normalizeDigits(item.quantity).trim()) || !/^\d*$/.test(normalizeDigits(item.weight).trim()))) {
    throw new Error("Use whole-number quantities and weights. Choose up to 20 items.");
  }
  const requirements = Object.entries(values.items)
    .map(([category, item]) => ({category, quantity: Number(normalizeDigits(item.quantity)), minimumPackSizeGrams: Number(normalizeDigits(item.weight))}))
    .filter(item => item.quantity !== 0);
  if (!requirements.length) throw new Error("Choose at least one product and quantity.");
  if (requirements.some(item => !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 20 ||
    !Number.isInteger(item.minimumPackSizeGrams) || item.minimumPackSizeGrams < 0 || item.minimumPackSizeGrams > 1000000)) {
    throw new Error("Use whole-number quantities and weights. Choose up to 20 items.");
  }
  if (requirements.reduce((total, item) => total + item.quantity, 0) > 20) throw new Error("Choose no more than 20 items in total.");
  return {
    budgetFils: amountInFils(values.budget),
    maximumLocalPremiumFils: simulation ? amountInFils(values.premium) : 0,
    requirements,
    ...(simulation
      ? { fulfilment: { method: "delivery", destinationZone: "Abu Dhabi" } }
      : { pricingScope: "merchandise" }),
    requireEligibleProducer: simulation && values.eligibleOnly,
  };
}
