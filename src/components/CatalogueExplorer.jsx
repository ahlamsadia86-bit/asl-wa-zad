import { useState, useRef, useEffect } from "react";
import BusinessReconnect from "./BusinessReconnect.jsx";
import { STORAGE_KEY, businessKey, businessDirectory, businessFromSearch, readSaved, toggleSaved } from "../data/reconnect.js";
import Icon from "./ui/Icon.jsx";
import catalogue from "../data/catalogue.review.public.json";
import {
  getShoppingCategory as getCategory,
  findBudgetProducts,
} from "../data/budgetAssistant.js";

const categories = [
  "All",
  "Dates",
  "Honey",
  "Bakery & sweets",
  "Coffee",
  "Other",
];

const statusLabels = {
  conditional: "Confirm availability and final cost",
  excluded: "Historically unavailable",
  quarantined: "Evidence under review",
  comparison_only: "Comparison listing",
};

function formatPrice(fils) {
  if (fils === null || fils === undefined) {
    return "Price unknown";
  }

  return `AED ${(fils / 100).toFixed(2)}`;
}

function readable(value) {
  return String(value ?? "Unknown").replaceAll("_", " ");
}

const categoryIcons = {
  Dates: "dates",
  Honey: "honey",
  "Bakery & sweets": "sweets",
  Coffee: "coffee",
  Other: "basket",
};

const directory = businessDirectory(catalogue.products);

function ProductCard({ product, saved, onReconnect }) {
  const evidenceDialog = useRef(null);
  const category = getCategory(product);

  return (
    <article className="discovery-card">
      <div className="discovery-card-main">
        <div className="category-illustration" aria-hidden="true">
          <Icon name={categoryIcons[category] ?? "basket"} size="1em" />
        </div>

        <div className="discovery-card-content">
          <p className="discovery-location">
            {product.locality || "Location unconfirmed"}
          </p>

          <h3>{product.sellerName}</h3>

          <p className="discovery-product-name">
            {product.name}
            {product.packSizeGrams ? ` · ${product.packSizeGrams}g` : ""}
          </p>

          <p className="discovery-price">{formatPrice(product.priceFils)}</p>
          <small className="recorded-price-note">Recorded price</small>

          {product.cartTested && (
            <p className="cart-tested-label">Cart checked previously</p>
          )}

          <p className="discovery-condition">
            {statusLabels[product.reviewStatus]}
          </p>
        </div>
      </div>

      <a
        className="button primary discovery-link"
        href={product.purchaseUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        View seller listing
      </a>

      <button
        type="button"
        className="evidence-trigger"
        onClick={() => evidenceDialog.current.showModal()}
      >
        Product evidence and conditions
      </button>

      {product.reviewStatus === "conditional" && Object.hasOwn(directory, businessKey(product.sellerName)) && (
        <button type="button" className="evidence-trigger" onClick={() => onReconnect(businessKey(product.sellerName))}>
          {saved.includes(businessKey(product.sellerName)) ? "Saved business · share / manage" : "Save / share business"}
        </button>
      )}

      <dialog
        ref={evidenceDialog}
        className="evidence-dialog"
        aria-label={`Product evidence for ${product.name}`}
      >
        <div className="evidence-dialog-header">
          <h3>Product evidence</h3>

          <button
            type="button"
            autoFocus
            onClick={() => evidenceDialog.current.close()}
          >
            Close
          </button>
        </div>

        <p>Research reviewed: {product.recheckDate}</p>

        <dl className="product-facts">
          <dt>Pack size</dt>
          <dd>
            {product.packSizeGrams ? `${product.packSizeGrams} g` : "Unknown"}
          </dd>

          <dt>Origin evidence</dt>
          <dd>{readable(product.originClaim?.strength)}</dd>

          <dt>Evidence scope</dt>
          <dd>{readable(product.originClaim?.scope)}</dd>

          <dt>Producer eligibility</dt>
          <dd>{readable(product.producerEligibility)}</dd>

          <dt>Stock quantity</dt>
          <dd>{product.stockQuantity ?? "Unknown"}</dd>

          <dt>Delivery fee</dt>
          <dd>
            {product.deliveryFeeFils == null
              ? "Unknown"
              : formatPrice(product.deliveryFeeFils)}
          </dd>
        </dl>

        <p>{product.originClaim?.text}</p>

        <ul>
          {(product.limitations ?? []).map((limitation, index) => (
            <li key={index}>{limitation}</li>
          ))}
        </ul>

        {product.originClaim?.sourceUrl && (
          <a
            href={product.originClaim.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View original origin evidence
          </a>
        )}
      </dialog>
    </article>
  );
}

export default function CatalogueExplorer({ onOpenBasket }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("conditional");
  const [budget, setBudget] = useState("");
  const [businessFilter, setBusinessFilter] = useState(() => businessFromSearch(window.location.search, directory));
  const [saved, setSaved] = useState(() => { try { return readSaved(localStorage.getItem(STORAGE_KEY), directory); } catch { return []; } });
  const [savedOnly, setSavedOnly] = useState(false);
  const [activeBusiness, setActiveBusiness] = useState("");
  const [storageMessage, setStorageMessage] = useState("");
  const reconnectDialog = useRef(null);

  useEffect(() => {
    if (activeBusiness && reconnectDialog.current && !reconnectDialog.current.open) reconnectDialog.current.showModal();
  }, [activeBusiness]);
  useEffect(() => {
    if (businessFromSearch(window.location.search, directory)) document.getElementById("catalogue")?.scrollIntoView();
  }, []);
  function openReconnect(key) { setStorageMessage(""); setActiveBusiness(key); }
  function changeSaved(key) {
    const next = toggleSaved(saved, key, directory);
    setSaved(next);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); setStorageMessage(""); }
    catch { setStorageMessage("Browser storage is unavailable; changes apply to this visit only."); }
  }
  function clearBusinessLink() {
    const url = new URL(window.location.href);
    if (url.searchParams.has("business")) { url.searchParams.delete("business"); window.history.replaceState(null, "", url); }
    setBusinessFilter("");
  }

  const products = catalogue.products;
  const hasBudget = budget.trim() !== "";

  let budgetError = "";
  let matchingProducts = products;

  if (hasBudget) {
    try {
      matchingProducts = findBudgetProducts(products, category, budget);
    } catch (error) {
      budgetError = error.message;
      matchingProducts = [];
    }
  }

  const filteredProducts = matchingProducts
    .filter((product) => {
      const searchableText = [
        product.name,
        product.sellerName,
        product.locality,
        product.category,
        getCategory(product),
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(
        search.trim().toLowerCase(),
      );

      const matchesCategory =
        category === "All" || getCategory(product) === category;

      const matchesStatus = status === "all" || product.reviewStatus === status;

      const key = businessKey(product.sellerName);
      return matchesSearch && matchesCategory && matchesStatus && (!businessFilter || key === businessFilter) && (!savedOnly || saved.includes(key));
    })
    .sort(
      (a, b) => Number(Boolean(b.cartTested)) - Number(Boolean(a.cartTested)),
    );

  function resetFilters() {
    clearBusinessLink();
    setSavedOnly(false);
    setSearch("");
    setCategory("All");
    setStatus("conditional");
    setBudget("");
  }

  return (
    <div className="catalogue-explorer">
      <div className="final-reconnect-filter">
        <div><strong>Reconnect after your visit</strong><p className="budget-note">Save businesses on this browser or share a link and QR code from their product cards.</p></div>
        <button type="button" className="button secondary" aria-pressed={savedOnly} onClick={() => { const next = !savedOnly; resetFilters(); setSavedOnly(next); }}>{savedOnly ? "Show all businesses" : "Saved businesses (" + saved.length + ")"}</button>
      </div>
      {businessFilter && <p className="discovery-disclaimer">Showing listings for <strong>{directory[businessFilter]}</strong>. Clear filters to discover other businesses.</p>}
      {savedOnly && !saved.length && <p role="status" className="budget-note">No saved businesses yet. Show all businesses and choose Save / share business on a product card.</p>}
      <div className="discovery-search">
        <label htmlFor="product-search">What would you like to buy?</label>

        <input
          id="product-search"
          type="search"
          placeholder="Search dates, honey, businesses..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div
        className="category-chips"
        role="group"
        aria-label="Product categories"
      >
        {categories.map((item) => (
          <button
            type="button"
            key={item}
            aria-pressed={category === item}
            className={
              category === item ? "category-chip active" : "category-chip"
            }
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="discovery-search discovery-budget-filter">
        <label htmlFor="catalogue-budget">
          Maximum product price (AED) — optional
        </label>

        <input
          id="catalogue-budget"
          type="text"
          inputMode="decimal"
          placeholder="e.g. 50"
          value={budget}
          aria-invalid={Boolean(budgetError)}
          aria-describedby="catalogue-budget-note"
          onChange={(event) => {
            const value = event.target.value;
            setBudget(value);

            if (value.trim() !== "") {
              setStatus("conditional");
            }
          }}
        />

        <p id="catalogue-budget-note" className="budget-note">
          Example: choose Bakery &amp; sweets and enter 50 to see individual products priced AED 50 or less. This is a product price limit, not your whole shopping basket budget. Delivery and other charges are not included. Leave empty to see all prices.
        </p>

        {budgetError && (
          <p className="budget-error" role="alert">
            {budgetError}
          </p>
        )}
      </div>
      {(search || category !== "All" || status !== "conditional" || budget || businessFilter || savedOnly) && (
        <button
          type="button"
          className="button secondary"
          onClick={resetFilters}
        >
          Clear filters
        </button>
      )}
      <div className="discovery-heading">
        <h2>Discover regional businesses</h2>

        <p role="status">
          Showing {filteredProducts.length} of {products.length} research
          records
        </p>
      </div>

      <p className="discovery-disclaimer">
        Prices are recorded observations, not live quotations. Confirm stock,
        origin and final purchasing conditions with the seller.
      </p>

      <details className="research-filters">
        <summary>Research details and additional filters</summary>

        <div className="catalogue-filters">
          <label>
            Evidence status
            <select
              value={status}
              disabled={hasBudget}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="conditional">
                Conditional purchasing candidates
              </option>

              <option value="all">All research records</option>

              <option value="excluded">Historically unavailable</option>

              <option value="quarantined">Evidence under review</option>

              <option value="comparison_only">Comparison listings</option>
            </select>
            {hasBudget && (
              <small>
                Clear your price limit to explore other research records.
              </small>
            )}
          </label>
        </div>

        <p>Total records: {catalogue.summary.total}</p>

        <p>
          Conditional: {catalogue.summary.conditionalCandidates}
          {" · "}Excluded: {catalogue.summary.excluded}
          {" · "}Under review: {catalogue.summary.quarantined}
          {" · "}Comparison: {catalogue.summary.comparisonOnly}
        </p>

        <p>
          No producer has received confirmed eligibility or local-impact credit
          from this research.
        </p>
      </details>

      <div className="discovery-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.productId} product={product} saved={saved} onReconnect={openReconnect} />
        ))}
      </div>

      {!budgetError && filteredProducts.length === 0 && (
        <div className="placeholder">
          <h3>No matching products</h3>

          <p>Try another search term, category or maximum price.</p>
        </div>
      )}

      <BusinessReconnect dialogRef={reconnectDialog} business={activeBusiness} directory={directory} saved={saved} onToggle={changeSaved} storageMessage={storageMessage} onClose={() => setActiveBusiness("")} />
      <div className="discovery-budget">
        <h2>Shopping for several products?</h2>

        <p>
          Tell us what you need and your total budget. We will help you find a
          suitable combination of regional products.
        </p>

        <a href="#optimizer" className="button" onClick={onOpenBasket}>
          Build my shopping basket
        </a>

        <small>
          Based on documented product prices. Final purchasing costs require
          confirmation.
        </small>
      </div>
    </div>
  );
}
