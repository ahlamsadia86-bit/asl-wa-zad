import { useState, useRef } from "react";
import catalogue from "../data/catalogue.review.public.json";

const categories = [
  "All",
  "Dates",
  "Honey",
  "Bakery & sweets",
  "Coffee",
  "Other",
];

const statusLabels = {
  conditional: "Purchasing conditions require confirmation",
  excluded: "Historically unavailable",
  quarantined: "Evidence under review",
  comparison_only: "Comparison listing",
};

function getCategory(product) {
  const category = String(product.category ?? "").toLowerCase();

  if (/date/.test(category)) return "Dates";
  if (/honey/.test(category)) return "Honey";
  if (/coffee/.test(category)) return "Coffee";

  if (/cookie|cake|bakery|sweet|dessert|pastry|chocolate/.test(category)) {
    return "Bakery & sweets";
  }

  return "Other";
}

function formatPrice(fils) {
  if (fils === null || fils === undefined) {
    return "Price unknown";
  }

  return `AED ${(fils / 100).toFixed(2)}`;
}

function readable(value) {
  return String(value ?? "Unknown").replaceAll("_", " ");
}

function ProductCard({ product }) {
  const evidenceDialog = useRef(null);
  const category = getCategory(product);

  const icons = {
    Dates: "🌴",
    Honey: "🍯",
    "Bakery & sweets": "🍪",
    Coffee: "☕",
    Other: "🛍️",
  };

  return (
    <article className="discovery-card">
      <div className="discovery-card-main">
        <div className="category-illustration" aria-hidden="true">
          {icons[category]}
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

          {product.cartTested && (
            <p className="cart-tested-label">Previously cart-tested</p>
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

export default function CatalogueExplorer() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("conditional");

  const products = catalogue.products;

  const filteredProducts = products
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

      return matchesSearch && matchesCategory && matchesStatus;
    })
    .sort(
      (a, b) => Number(Boolean(b.cartTested)) - Number(Boolean(a.cartTested)),
    );

  function resetFilters() {
    setSearch("");
    setCategory("All");
    setStatus("conditional");
  }

  return (
    <div className="catalogue-explorer">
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
          <ProductCard key={product.productId} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="placeholder">
          <h3>No matching products</h3>

          <p>
            Try another category or search term. Additional historical records
            are available in the research filters.
          </p>

          <button
            type="button"
            className="button secondary"
            onClick={resetFilters}
          >
            Clear filters
          </button>
        </div>
      )}

      <div className="discovery-budget">
        <h2>Shopping on a budget?</h2>

        <p>
          Compare purchasing opportunities within your spending limits using our
          basket planning tool.
        </p>

        <a href="#optimizer" className="button">
          Find my purchasing plan
        </a>

        <small>
          The optimizer currently uses the original historical catalogue.
          Expanded catalogue integration is in development.
        </small>
      </div>
    </div>
  );
}
