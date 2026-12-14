export function getShoppingCategory(product) {
  const category = String(product.category ?? "").toLowerCase();

  if (/honey/.test(category)) return "Honey";
  if (/coffee/.test(category)) return "Coffee";

  if (/cookie|cake|bakery|sweet|dessert|pastry|chocolate|halwa|halawa/.test(category)) {
    return "Bakery & sweets";
  }

  if (/date/.test(category)) return "Dates";

  return "Other";
}

export function findBudgetProducts(products, category, budget) {
  const value = String(budget).trim();

  if (!/^\d+(\.\d{1,2})?$/.test(value)) {
    throw new Error("Enter a valid budget with up to two decimal places.");
  }

  const budgetFils = Math.round(Number(value) * 100);

  if (!Number.isSafeInteger(budgetFils) || budgetFils <= 0) {
    throw new Error("Enter a budget greater than zero.");
  }

  return products
    .filter((product) => {
      const matchesCategory =
        category === "All" || getShoppingCategory(product) === category;

      return (
        product.reviewStatus === "conditional" &&
        Number.isSafeInteger(product.priceFils) &&
        product.priceFils >= 0 &&
        product.priceFils <= budgetFils &&
        matchesCategory
      );
    })
    .sort(
      (a, b) =>
        a.priceFils - b.priceFils || a.productId.localeCompare(b.productId),
    )
    .map((product) => ({
      ...product,
      remainingBudgetFils: budgetFils - product.priceFils,
      finalCostConfirmed: false,
    }));
}
