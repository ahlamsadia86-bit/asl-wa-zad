import { useState } from "react";
import Icon from "./ui/Icon.jsx";

import catalogue from "../data/catalogue.review.public.json";

import { findBudgetProducts } from "../data/budgetAssistant.js";

const categories = [
  "All",
  "Dates",
  "Honey",
  "Bakery & sweets",
  "Coffee",
  "Other",
];

function formatPrice(fils) {
  return `AED ${(fils / 100).toFixed(2)}`;
}

export default function BudgetAssistant() {
  const [category, setCategory] = useState("All");
  const [budget, setBudget] = useState("150");
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    try {
      const matches = findBudgetProducts(catalogue.products, category, budget);

      setResults(matches);
      setError("");
    } catch (err) {
      setResults(null);
      setError(err.message);
    }
  }

  function resetResults() {
    setResults(null);
    setError("");
  }

  return (
    <div className="budget-assistant">
      <h2 className="budget-heading">
        <Icon name="wallet" size={26} />
        Shop within your budget
      </h2>

      <p>Discover regional products that suit your spending limits.</p>

      <form className="budget-assistant-form" onSubmit={handleSubmit}>
        <label htmlFor="shopping-category">What would you like to buy?</label>

        <select
          id="shopping-category"
          value={category}
          onChange={(event) => {
            setCategory(event.target.value);
            resetResults();
          }}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <label htmlFor="shopping-budget">
          How much would you like to spend? (AED)
        </label>

        <div className="budget-input-wrapper">
          <input
            id="shopping-budget"
            type="number"
            min="0.01"
            step="0.01"
            required
            value={budget}
            onChange={(event) => {
              setBudget(event.target.value);
              resetResults();
            }}
          />

          <span className="budget-currency" aria-hidden="true">
            AED
          </span>
        </div>

        <p className="budget-note budget-information">
          <Icon name="info" size={19} />

          <span>
            Prices are based on recorded listings. Delivery and other charges
            may be additional.
          </span>
        </p>
        <button type="submit" className="button primary button-with-icon">
          <Icon name="search" size={20} />
          Find suitable products
        </button>

        {error && <p role="alert">{error}</p>}
      </form>

      {results !== null && (
        <div className="budget-results">
          <h3 role="status">{results.length} matching products</h3>

          <p className="budget-note">
            Recorded merchandise prices only. Final affordability, availability
            and producer eligibility are not confirmed.
          </p>

          {results.length === 0 && (
            <div className="placeholder">
              <h3>No matching products</h3>

              <p>
                Try another category or increase your product budget. Results
                are limited to our documented catalogue.
              </p>
            </div>
          )}

          <div className="discovery-grid">
            {results.map((product) => (
              <article className="discovery-card" key={product.productId}>
                <p className="discovery-location">
                  {product.locality || "Location unconfirmed"}
                </p>

                <h3>{product.sellerName}</h3>

                <p>{product.name}</p>

                <p className="discovery-price">
                  {formatPrice(product.priceFils)}
                </p>

                <div className="budget-remaining">
                  <span>Remaining before additional charges</span>

                  <strong>{formatPrice(product.remainingBudgetFils)}</strong>
                </div>
                {product.cartTested && (
                  <p className="cart-tested-label">Previously cart-tested</p>
                )}

                <p className="budget-note">
                  Research reviewed: {product.recheckDate}
                </p>

                <p className="budget-note">
                  Confirm stock, origin and final charges with the seller.
                </p>

                <a
                  href={product.purchaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button primary discovery-link button-with-icon"
                >
                  View seller listing
                  <Icon name="external" size={17} />
                </a>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
