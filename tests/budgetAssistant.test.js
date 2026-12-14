import test from "node:test";
import assert from "node:assert/strict";

import {
  findBudgetProducts,
  getShoppingCategory,
} from "../src/data/budgetAssistant.js";

// Synthetic test fixtures, not catalogue evidence.
const products = [
  {
    productId: "A",
    category: "cookie",
    priceFils: 700,
    reviewStatus: "conditional",
  },
  {
    productId: "B",
    category: "sidr_honey",
    priceFils: 13200,
    reviewStatus: "conditional",
  },
  {
    productId: "C",
    category: "cookie",
    priceFils: 500,
    reviewStatus: "excluded",
  },
  {
    productId: "D",
    category: "dates",
    priceFils: null,
    reviewStatus: "conditional",
  },
  {
    productId: "E",
    category: "cookie",
    priceFils: 900,
    reviewStatus: "conditional",
  },
];

test("category classification is consistent", () => {
  assert.equal(getShoppingCategory(products[0]), "Bakery & sweets");

  assert.equal(getShoppingCategory(products[1]), "Honey");
});

test("exact product budget is accepted", () => {
  const result = findBudgetProducts(products, "Bakery & sweets", "7");

  assert.equal(result.length, 1);
  assert.equal(result[0].productId, "A");
  assert.equal(result[0].remainingBudgetFils, 0);
});

test("one fils below product price is rejected", () => {
  assert.equal(
    findBudgetProducts(products, "Bakery & sweets", "6.99").length,
    0,
  );
});

test("excluded and unpriced products are omitted", () => {
  const result = findBudgetProducts(products, "All", "200");

  assert.deepEqual(
    result.map((p) => p.productId),
    ["A", "E", "B"],
  );
});

test("invalid budgets are rejected", () => {
  for (const budget of ["", "0", "-10", "10.999", "abc"]) {
    assert.throws(() => findBudgetProducts(products, "All", budget));
  }
});

test("remaining budget does not imply final affordability", () => {
  const original = structuredClone(products);

  const result = findBudgetProducts(products, "Honey", "150");

  assert.equal(result[0].remainingBudgetFils, 1800);

  assert.equal(result[0].finalCostConfirmed, false);

  assert.deepEqual(products, original);
});

test("reviewed catalogue categories are classified by product type", () => {
  const expected = {
    cookie: "Bakery & sweets",
    sidr_honey: "Honey",
    samar_honey: "Honey",
    dates: "Dates",
    date_halwa: "Bakery & sweets",
    date_seed_coffee: "Coffee",
    freeze_dried_dates: "Dates",
    freeze_dried_figs: "Other",
    fresh_figs: "Other",
  };

  for (const [category, label] of Object.entries(expected)) {
    assert.equal(getShoppingCategory({ category }), label, category);
  }

  const candidates = [
    { productId: "coffee", category: "date_seed_coffee", priceFils: 1000, reviewStatus: "conditional" },
    { productId: "halwa", category: "date_halwa", priceFils: 1200, reviewStatus: "conditional" },
    { productId: "dates", category: "dates", priceFils: 1300, reviewStatus: "conditional" },
  ];
  assert.deepEqual(findBudgetProducts(candidates, "Coffee", "50").map(p => p.productId), ["coffee"]);
  assert.deepEqual(findBudgetProducts(candidates, "Bakery & sweets", "50").map(p => p.productId), ["halwa"]);
  assert.deepEqual(findBudgetProducts(candidates, "Dates", "50").map(p => p.productId), ["dates"]);
});
