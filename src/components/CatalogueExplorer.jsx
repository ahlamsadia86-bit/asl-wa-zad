import { useState } from "react";
import catalogue from "../data/catalogue.review.public.json";

const statusLabels = {
  conditional: "Conditional candidate",
  excluded: "Historically unavailable",
  quarantined: "Evidence under review",
  comparison_only: "Comparison product",
};

function formatPrice(fils) {
  return fils === null ? "Price unknown" : `AED ${(fils / 100).toFixed(2)}`;
}

function readable(value) {
  return value?.replaceAll("_", " ") ?? "Unknown";
}

export default function CatalogueExplorer() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");

  const products = catalogue.products;

  const categories = [
    ...new Set(products.map((product) => product.category)),
  ].sort();

  const filteredProducts = products.filter((product) => {
    const text = [product.name, product.sellerName, product.locality]
      .join(" ")
      .toLowerCase();

    const matchesSearch = text.includes(search.trim().toLowerCase());

    const matchesCategory = category === "all" || product.category === category;

    const matchesStatus = status === "all" || product.reviewStatus === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const stats = [
    {
      label: "Product records",
      value: catalogue.summary.total,
    },
    {
      label: "Conditional",
      value: catalogue.summary.conditionalCandidates,
    },
    {
      label: "Excluded",
      value: catalogue.summary.excluded,
    },
    {
      label: "Under review",
      value: catalogue.summary.quarantined,
    },
    {
      label: "Comparison products",
      value: catalogue.summary.comparisonOnly,
    },
  ];

  return (
    <div className="catalogue-explorer">
      <div className="catalogue-notice">
        <strong>Discover regional purchasing opportunities</strong>

        <p>
          Explore documented food products, regional businesses and purchasing
          channels. Prices are recorded observations, not live quotations.
        </p>

        <p>
          Three products have been manually cart-tested. Stock, final delivery
          costs and independent producer eligibility remain subject to
          confirmation.
        </p>
        <small>
          Source: {catalogue.snapshotId} · Prepared {catalogue.preparedDate}
        </small>
      </div>

      <div className="catalogue-stats">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>

      <div className="catalogue-filters">
        <label>
          Search products
          <input
            type="search"
            placeholder="Product, seller or location"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <label>
          Category
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="all">All categories</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {readable(item)}
              </option>
            ))}
          </select>
        </label>

        <label>
          Evidence status
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
          >
            <option value="all">All statuses</option>
            <option value="conditional">Conditional</option>
            <option value="excluded">Excluded</option>
            <option value="quarantined">Under review</option>
            <option value="comparison_only">Comparison products</option>
          </select>
        </label>
      </div>

      <p className="results-count" role="status">
        Showing {filteredProducts.length} of {products.length} records
      </p>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <article className="product-card" key={product.productId}>
            <div className="product-category">
              {product.category} · {product.locality}
            </div>

            <span className={`product-status ${product.reviewStatus}`}>
              {statusLabels[product.reviewStatus]}
            </span>

            <h3>{product.name}</h3>

            <p className="seller-name">{product.sellerName}</p>

            <p className="product-price">{formatPrice(product.priceFils)}</p>

            <small>Research reviewed: {product.recheckDate}</small>
            {product.cartTested && (
              <p className="cart-tested-label">Previously cart-tested</p>
            )}

            <dl className="product-facts">
              <dt>Pack size</dt>
              <dd>
                {product.packSizeGrams === null
                  ? "Unknown"
                  : `${product.packSizeGrams} g`}
              </dd>

              <dt>Origin evidence</dt>
              <dd>{readable(product.originClaim.strength)}</dd>

              <dt>Evidence scope</dt>
              <dd>{readable(product.originClaim.scope)}</dd>

              <dt>Producer eligibility</dt>
              <dd>{readable(product.producerEligibility)}</dd>

              <dt>Stock quantity</dt>
              <dd>{product.stockQuantity ?? "Unknown"}</dd>

              <dt>Delivery fee</dt>
              <dd>
                {product.deliveryFeeFils === null
                  ? "Unknown"
                  : formatPrice(product.deliveryFeeFils)}
              </dd>
            </dl>

            <details className="product-evidence">
              <summary>View evidence and limitations</summary>

              <p>{product.originClaim.text}</p>

              <ul>
                {product.limitations.map((limitation, index) => (
                  <li key={index}>{limitation}</li>
                ))}
              </ul>

              <a
                href={product.originClaim.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View origin evidence
              </a>
            </details>

            <a
              className="button secondary product-link"
              href={product.purchaseUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View original listing
            </a>
          </article>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="placeholder">
          <h3>No matching products</h3>
          <p>Try changing your search or filters.</p>

          <button
            className="button secondary"
            onClick={() => {
              setSearch("");
              setCategory("all");
              setStatus("all");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
