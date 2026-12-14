import { useState } from "react";
import { optimizeBasket } from "../optimizer.js";
import catalogue from "../data/catalogue.browser.json";
import { simulationProducts, simulationDeliveryRules, simulationCatalogueVersion } from "../data/simulationCatalogue.js";
import OptimizerResults from "./OptimizerResults.jsx";
import Icon from "./ui/Icon.jsx";

function toFils(value) {
  const text = String(value).trim();

  if (!/^\d+(\.\d{1,2})?$/.test(text)) {
    throw new Error("Enter a valid AED amount with up to two decimals.");
  }

  const [whole, decimal = ""] = text.split(".");

  const fils = Number(whole) * 100 + Number(decimal.padEnd(2, "0"));

  if (!Number.isSafeInteger(fils) || fils > 100000000) {
    throw new Error("The amount is outside the supported range.");
  }

  return fils;
}

function readable(value) {
  return value
    .replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function OptimizerForm({ mode }) {
  const simulation = mode === "simulation";

  const products = simulation ? simulationProducts : catalogue.optimizerInputs;

  const rules = simulation ? simulationDeliveryRules : catalogue.deliveryRules;

  const categories = [
    ...new Set(products.map((product) => product.category)),
  ].sort();

  const names = simulation
    ? Object.fromEntries(simulationProducts.map((product) => [product.productId, product.name]))
    : Object.fromEntries(
        catalogue.products.map((product) => [product.productId, product.name]),
      );

  const defaultCategory = categories.includes("dates")
    ? "dates"
    : categories[0];

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [submittedBudgetFils, setSubmittedBudgetFils] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setResult(null);

    try {
      const form = new FormData(event.currentTarget);

      const requirements = categories
        .map((category, index) => ({
          category,
          quantity: Number(form.get(`quantity-${index}`)),
          minimumPackSizeGrams: Number(form.get(`pack-${index}`)),
        }))
        .filter((item) => item.quantity > 0);

      if (requirements.length === 0) {
        throw new Error("Choose at least one product category.");
      }

      const totalUnits = requirements.reduce(
        (sum, item) => sum + item.quantity,
        0,
      );

      if (totalUnits > 20) {
        throw new Error("Choose no more than twenty total product units.");
      }

      const request = {
        budgetFils: toFils(form.get("budget")),

        maximumLocalPremiumFils: toFils(form.get("premium")),

        requirements,

        fulfilment: {
          method: String(form.get("method")),
          destinationZone: String(form.get("destination")).trim(),
        },

        requireEligibleProducer: form.has("eligibleOnly"),
      };

      const response = optimizeBasket(request, products, rules, {
        catalogueVersion: simulation
          ? simulationCatalogueVersion
          : catalogue.snapshotId,
      });

      setSubmittedBudgetFils(request.budgetFils);
      setResult(response);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <>
      <form
        className="optimizer-form"
        onSubmit={handleSubmit}
        onChange={() => {
          setResult(null);
          setError("");
        }}
      >
        <fieldset>
          <legend>01 — What do you need?</legend>

          <p className="plan-caption">
            Choose up to 20 items. Leave unwanted items at 0.
          </p>

          <div className="requirement-list">
            {categories.map((category, index) => (
              <div className="requirement-row" key={category}>
                <strong className="requirement-name">
                  {readable(category)}
                </strong>

                <label>
                  Quantity
                  <input
                    type="number"
                    name={`quantity-${index}`}
                    min="0"
                    max="20"
                    step="1"
                    required
                    defaultValue={
                      simulation && category === defaultCategory ? 4 : 0
                    }
                  />
                </label>

                <label>
                  Minimum pack weight (g)
                  <input
                    type="number"
                    name={`pack-${index}`}
                    min="0"
                    max="1000000"
                    step="1"
                    required
                    defaultValue={simulation && category === defaultCategory ? 200 : 0}
                  />
                </label>
              </div>
            ))}
          </div>

          <small>
            A minimum pack size of zero means no minimum weight requirement.
          </small>
        </fieldset>

        <fieldset>
          <legend>02 — Your budget</legend>

          <label>
            Maximum total budget (AED)
            <input
              type="number"
              name="budget"
              min="0"
              max="1000000"
              step="0.01"
              defaultValue={simulation ? "200" : ""}
              placeholder="Enter your budget"
              required
            />
          </label>
        </fieldset>

        <fieldset>
          <legend>03 — Support local businesses</legend>

          <label>
            Maximum additional amount (AED)
            <input
              type="number"
              name="premium"
              min="0"
              max="1000000"
              step="0.01"
              defaultValue={simulation ? "30" : "0"}
              required
            />
          </label>

          <p className="plan-caption">
            Enter 0 if you prefer the cheapest option. Your total budget will
            not be exceeded in a confirmed shopping plan.
          </p>

          <label className="optimizer-checkbox">
            <input type="checkbox" name="eligibleOnly" />
            {simulation ? "Only include fictional eligible local producers" : "Only include confirmed independent local producers"}
          </label>
          {!simulation && (
            <small>
              Independent producer status has not yet been confirmed for our
              current product listings.
            </small>
          )}
        </fieldset>

        <fieldset>
          <legend>04 — Fulfilment</legend>

          <div className="fulfilment-grid">
            <label>
              Method
              <select name="method" defaultValue="delivery">
                <option value="delivery">Delivery</option>

                {!simulation && <option value="pickup">Pickup</option>}
              </select>
            </label>

            <label>
              Destination
              <input
                name="destination"
                defaultValue="Abu Dhabi"
                maxLength="100"
                readOnly={simulation}
                required
              />
            </label>
          </div>

          <p className="plan-caption">
            Unconfirmed delivery and collection charges remain unknown.
          </p>
        </fieldset>

        {error && (
          <p className="optimizer-warning" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="button primary button-with-icon">
          <Icon name="basket" size={21} />
          Find my basket
        </button>
      </form>

      <OptimizerResults
        result={result}
        names={names}
        simulation={simulation}
        budgetFils={submittedBudgetFils}
      />
    </>
  );
}

export default function BasketOptimizer({ mode, onModeChange }) {
  return (
    <div className="basket-optimizer">
      <p>
        Enter your shopping requirements and compare purchasing opportunities
        using our evidence-aware optimization engine.
      </p>

      <div className="optimizer-mode">
        <label htmlFor="optimizer-mode">How would you like to shop?</label>

        <select
          id="optimizer-mode"
          value={mode}
          onChange={(event) => onModeChange(event.target.value)}
        >
          <option value="authentic">Shop with real products</option>

          <option value="simulation">Try a local-support simulation</option>
        </select>
      </div>

      <div className="optimizer-warning">
        {mode === "authentic" ? (
          <>
            <strong>Shopping with real products</strong>

            <p>
              Find possible combinations using recorded product prices. Current
              stock, final charges and independent producer eligibility still
              require confirmation.
            </p>
          </>
        ) : (
          <>
            <strong>Simulation mode</strong>

            <p>
              Explore five categories using fictional products, prices, stock and
              producer eligibility. This example assumes Abu Dhabi delivery with
              no delivery fee or minimum order. It does not represent actual
              offers, purchases or community impact.
            </p>
          </>
        )}
      </div>

      <OptimizerForm key={mode} mode={mode} />
    </div>
  );
}
