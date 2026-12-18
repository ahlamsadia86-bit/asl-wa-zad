import { useLanguage } from "../context/Language.jsx";
import { useEffect, useRef, useState } from "react";
import { optimizeBasket } from "../optimizer.js";
import catalogue from "../data/catalogue.browser.json";
import { simulationProducts, simulationDeliveryRules, simulationCatalogueVersion } from "../data/simulationCatalogue.js";
import { basketRequest } from "../data/shoppingView.js";
import OptimizerResults from "./OptimizerResults.jsx";

const namesByCategory = {
  cookie: "Cookies", date_halwa: "Date halwa", date_seed_coffee: "Date seed coffee",
  dates: "Dates", sidr_honey: "Sidr honey",
};
const categoryName = category => namesByCategory[category] ?? category.replaceAll("_", " ");
const categoriesFrom = products => [...new Set(products.map(product => product.category))].sort();

function startingValues(categories, simulation) {
  return {
    budget: simulation ? "200" : "",
    premium: simulation ? "30" : "0",
    eligibleOnly: false,
    items: Object.fromEntries(categories.map(category => [category, {
      quantity: simulation && category === "dates" ? "4" : "0",
      weight: simulation && category === "dates" ? "200" : "0",
    }])),
  };
}

export default function BasketOptimizer({ mode, active }) {
  const { t } = useLanguage();
  const simulation = mode === "simulation";
  const products = simulation ? simulationProducts : catalogue.optimizerInputs;
  const categories = categoriesFrom(products);
  const names = Object.fromEntries((simulation ? products : catalogue.products).map(p => [p.productId, p.name]));
  const [values, setValues] = useState(() => startingValues(categories, simulation));
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [preferences, setPreferences] = useState(false);
  const resultsRef = useRef(null);
  const editRef = useRef(null);
  const focusRequest = useRef("");

  useEffect(() => {
    if (!active || !focusRequest.current) return;
    const target = focusRequest.current === "results" ? resultsRef.current : editRef.current;
    focusRequest.current = "";
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "start" });
  }, [result, active]);

  function update(field, value) {
    setValues(previous => ({ ...previous, [field]: value }));
    setResult(null);
    setError("");
  }

  function updateItem(category, field, value) {
    setValues(previous => ({
      ...previous,
      items: {...previous.items, [category]: {...previous.items[category], [field]: value}},
    }));
    setResult(null);
    setError("");
  }

  function submit(event) {
    event.preventDefault();
    setError("");
    try {
      const request = basketRequest(values, simulation);
      const outcome = optimizeBasket(request, products, simulation ? simulationDeliveryRules : [], {
        catalogueVersion: simulation ? simulationCatalogueVersion : catalogue.snapshotId,
      });
      focusRequest.current = "results";
      setResult({ outcome, request });
    } catch (err) {
      setResult(null);
      setError(err.message);
    }
  }

  function edit() {
    focusRequest.current = "form";
    setResult(null);
  }

  const activeCategories = categories.filter(category => values.items[category].quantity !== "0");
  return <div className="basket-workspace">
    <form className="basket-form" onSubmit={submit} hidden={Boolean(result)} noValidate>
      <fieldset className="basket-items">
        <legend ref={editRef} tabIndex={-1}>{t("What do you need?")}</legend>
        <p className="muted">{t("Choose products and quantities (up to 20 items).")}</p>
        <div className="item-picker">
          {categories.map(category => {
            const item = values.items[category];
            const selected = item.quantity !== "0";
            const label = t(categoryName(category));
            return <div key={category} className={`item-option ${selected ? "selected" : ""}`}>
              <button className="item-choice" type="button" aria-pressed={selected} onClick={() => updateItem(category, "quantity", selected ? "0" : "1")}>
                <span>{label}</span><span aria-hidden="true">{selected ? "✓" : "+"}</span>
              </button>
              {selected && <label className="quantity-label">{t("Qty")}
                <input type="text" inputMode="numeric" dir="ltr" required aria-label={t("{name} quantity",{name:label})} value={item.quantity} onChange={e => updateItem(category, "quantity", e.target.value)} onBlur={e => { if (e.target.value === "") updateItem(category, "quantity", "1"); }} />
              </label>}
            </div>;
          })}
        </div>
      </fieldset>
      <div className="basket-settings">
        <fieldset className="budget-field">
          <legend>{t("Your budget")}</legend>
          <label>{t("Total product budget (AED)")}
            <input type="text" dir="ltr" inputMode="decimal" required placeholder={t("e.g. 150")} value={values.budget} onChange={e => update("budget", e.target.value)} />
          </label>
          {simulation && <label>{t("Maximum extra for local options (AED)")}
            <input type="text" dir="ltr" inputMode="decimal" required value={values.premium} onChange={e => update("premium", e.target.value)} />
            <small>{t("Within your total budget, not on top of it. Enter 0 to pay no extra.")}</small>
          </label>}
        </fieldset>
        <div className="preferences">
          <button className="text-button" type="button" aria-expanded={preferences} aria-controls={`${mode}-preferences`} onClick={() => setPreferences(open => !open)}>
            {t(preferences ? "Hide advanced preferences" : "Show advanced preferences")}
          </button>
          <div hidden={!preferences} id={`${mode}-preferences`} className="preferences-body">
            <fieldset>
              <legend>{t("Minimum pack sizes")}</legend>
              {activeCategories.length ? activeCategories.map(category => <label key={category}>{t("Minimum weight for {name} (g)",{name:t(categoryName(category))})}
                <input type="text" inputMode="numeric" dir="ltr" value={values.items[category].weight} onChange={e => updateItem(category, "weight", e.target.value)} />
              </label>) : <p className="muted">{t("Choose a product first.")}</p>}
              <small>{t("0 means any pack size.")}</small>
            </fieldset>
            {simulation && <label className="check-label">
              <input type="checkbox" checked={values.eligibleOnly} onChange={e => update("eligibleOnly", e.target.checked)} />
              {t("Only include fictional eligible producers")}
            </label>}
          </div>
        </div>
        {error && <p role="alert" className="warning">{t(error)}</p>}
        <button type="submit" className="button primary submit-basket">{simulation ? t("Compare plans") : t("Find a basket")}</button>
        {!simulation && <small>{t("Item prices only. The final amount payable must be confirmed with each seller.")}</small>}
      </div>
    </form>
    {result && <section className="basket-results" aria-labelledby={`${mode}-result-title`}>
      <button type="button" className="text-button" onClick={edit}><span className="directional-arrow" aria-hidden="true">←</span> {t("Edit basket")}</button>
      <h2 id={`${mode}-result-title`} ref={resultsRef} tabIndex={-1}>{simulation ? t("Your comparison") : t("Your basket")}</h2>
      <OptimizerResults result={result.outcome} simulation={simulation} names={names} budgetFils={result.request.budgetFils} onEdit={edit} />
    </section>}
  </div>;
}
