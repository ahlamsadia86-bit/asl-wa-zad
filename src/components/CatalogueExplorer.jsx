import { useLanguage } from "../context/Language.jsx";
import { localCurrency } from "../data/locale.js";
import { customerProduct, recordedDate } from "../data/productPresentation.js";
import { evidenceLabels } from "../data/evidencePresentation.js";
import { useEffect, useId, useRef, useState } from "react";
import Icon from "./ui/Icon.jsx";
import SellerLocation from "./SellerLocation.jsx";
import { businessKey, businessDirectory } from "../data/reconnect.js";
import { getShoppingCategory } from "../data/budgetAssistant.js";
import { submittedShoppingResults, visibleCategories, localBusinessHref, savedBusinessKeys } from "../data/shoppingView.js";

const categoryIcons = { Dates: "dates", Honey: "honey", "Bakery & sweets": "sweets", Coffee: "coffee", Other: "basket" };

const initialFilters = () => ({ search: "", category: "All", budget: "" });

function packSizeText(product, info, locale, t) {
  return info.packKnown ? `${product.packSizeGrams} ${locale === "ar" ? "غ" : "g"}` : t("Ask seller");
}

function ProductPrice({ product, info }) {
  const { t, locale } = useLanguage();
  return <div className="product-price-block">
    <p className="price-label">{t(info.priceKnown ? "Recorded price" : "Price not confirmed")}</p>
    <p className="product-price">{info.priceKnown ? localCurrency(product.priceFils,locale) : t("Ask seller")}</p>
  </div>;
}

function EvidenceValue({ tone = "recorded", children }) {
  return <span className={`evidence-value evidence-value--${tone}`}>{children}</span>;
}

function ProductDetails({ product, active = true }) {
  const { t, locale } = useLanguage();
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const notesRef = useRef(null);
  const titleId = useId();
  const info = customerProduct(product);
  const evidence = evidenceLabels(product);

  useEffect(() => {
    if (!active && dialogRef.current?.open) dialogRef.current.close();
  }, [active]);

  return <>
    <button type="button" className="product-detail-trigger" ref={triggerRef} aria-haspopup="dialog"
      aria-label={t("Product details for {name}",{name:product.name})}
      onClick={() => { if (notesRef.current) notesRef.current.open = false; dialogRef.current?.showModal(); }}>
      {t("Product details")} <Icon name="chevron" size={16} />
    </button>
    <dialog ref={dialogRef} className="share-dialog product-dialog" aria-labelledby={titleId}
      onClose={() => { if (active) triggerRef.current?.focus(); }}>
      <div className="dialog-header">
        <h2 id={titleId} className="product-dialog-name" lang="en" dir="auto">{info.name}</h2>
        <button type="button" className="button secondary" autoFocus onClick={() => dialogRef.current?.close()}>{t("Close")}</button>
      </div>
      <p className="muted"><bdi lang="en">{product.sellerName}</bdi></p>
      <ProductPrice product={product} info={info} />
      <div className="evidence-notice">
        <strong>{t("Not a confirmed price")}</strong>
        <p>{t("Check the current price and availability with the seller before buying.")}</p>
      </div>
      <dl className="facts customer-facts">
        <dt>{t("Listing checked")}</dt>
        <dd><EvidenceValue tone={recordedDate(product.recheckDate,locale) ? "recorded" : "check"}>{recordedDate(product.recheckDate,locale) ?? t("Not confirmed")}</EvidenceValue></dd>
        <dt>{t("Pack size")}</dt>
        <dd><EvidenceValue tone={info.packKnown ? "recorded" : "check"}>{packSizeText(product, info, locale, t)}</EvidenceValue></dd>
        <dt>{t("Availability")}</dt>
        <dd><EvidenceValue tone="check">{t("Ask seller")}</EvidenceValue></dd>
      </dl>
      <div className="origin-summary evidence-notice">
        <h3>{t("Where is it from?")}</h3>
        <p>{t(info.originDetail)}</p>
      </div>
      {info.note && <p className="purchase-help">{t(info.note)}</p>}
      <p className="verification-line"><EvidenceValue tone="check">{t("Local producer not verified")}</EvidenceValue> <span>{t("Ask the seller for the final amount.")}</span></p>
      <SellerLink product={product} />
      <details className="source-detail" ref={notesRef}>
        <summary>{t("Source and verification notes")}</summary>
        <p className="muted">{t("Research notes are provided for transparency.")}</p>
        <dl className="facts">
          <dt>{t("Original listing")}</dt><dd lang="en" dir="auto">{product.name}</dd>
          <dt>{t("Record ID")}</dt><dd><bdi>{product.productId}</bdi></dd>
          <dt>{t("Origin information")}</dt><dd><EvidenceValue tone={product.originClaim?.strength === "independent" ? "recorded" : "check"}>{t(evidence.strength)}</EvidenceValue></dd>
          <dt>{t("What the source describes")}</dt><dd>{t(evidence.scope)}</dd>
          <dt>{t("Independent local producer status")}</dt><dd><EvidenceValue tone="check">{t(evidence.eligibility)}</EvidenceValue></dd>
          <dt>{t("Available stock")}</dt><dd><EvidenceValue tone="check">{product.stockQuantity == null ? t("Ask seller") : t("Observed previously; current stock is unknown.")}</EvidenceValue></dd>
          {product.cartTested && <><dt>{t("Previous cart check")}</dt><dd><EvidenceValue>{t("Observed previously; current stock is unknown.")}</EvidenceValue></dd></>}
        </dl>
        {product.originClaim?.text && <p lang="en" dir="ltr">{product.originClaim.text}</p>}
        {locale === "ar" && <p>{t("Source information is in its original language.")}</p>}
        {Boolean(product.limitations?.length) && <ul lang="en" dir="ltr">{product.limitations.map((item, i) => <li key={i}>{item}</li>)}</ul>}
        {product.originClaim?.sourceUrl && <a href={product.originClaim.sourceUrl} target="_blank" rel="noopener noreferrer">{t("View original information source (new tab)")}</a>}
      </details>
    </dialog>
  </>;
}

function ProductArt({ product }) {
  const category = getShoppingCategory(product);
  return <div className={`category-art category-${categoryIcons[category] ?? "basket"}`} aria-hidden="true">
    <Icon name={categoryIcons[category] ?? "basket"} size={36} />
  </div>;
}

function BusinessActions({ name, business, saved, onSave, onShare, compact = false }) {
  const { t } = useLanguage();
  const isSaved = saved.includes(business);
  return <div className={compact ? "action-row business-actions card-actions" : "action-row business-actions"}>
    <button type="button" className="button secondary" aria-label={isSaved ? t("Remove {name} from saved businesses",{name}) : t("Save {name}",{name})} aria-pressed={isSaved} onClick={() => onSave(business)}>
      <Icon name="heart" size={compact ? 17 : 20} />{compact ? (isSaved ? t("Seller saved") : t("Save seller")) : (isSaved ? t("Saved business") : t("Save business"))}
    </button>
    <button type="button" className="button secondary" onClick={event => onShare(business, event.currentTarget)} aria-label={t("Share {name} or view QR code",{name})}>{t("Share / QR")}</button>
  </div>;
}

function SellerLink({ product }) {
  const { t } = useLanguage();
  return <a className="button primary seller-link" href={product.purchaseUrl} target="_blank" rel="noopener noreferrer"
    aria-label={t("View on seller site: {name} (new tab)",{name:product.name})}>
    {t("View on seller site")} <Icon name="external" size={16} />
  </a>;
}

function ProductCard({ product, directory, saved, onSave, onShare, active }) {
  const { t, locale } = useLanguage();
  const key = businessKey(product.sellerName);
  const info = customerProduct(product);
  return <article className="product-card">
    <ProductArt product={product} />
    <div className="product-card-top">
      <p className="product-category">{t(getShoppingCategory(product))}</p>
      <h3 lang="en" dir="auto">{info.name}</h3>
    </div>
    <div className="product-seller">
      <a className="business-name" href={localBusinessHref(key, directory)} aria-label={t("View business: {name}",{name:product.sellerName})}><bdi lang="en">{product.sellerName}</bdi> <Icon name="chevron" size={15}/></a>
      <SellerLocation business={key} />
      <p className="pack-size muted">{t("Pack size")}: {packSizeText(product, info, locale, t)}</p>
    </div>
    <ProductPrice product={product} info={info} />
    <SellerLink product={product} />
    <BusinessActions compact name={product.sellerName} business={key} saved={saved} onSave={onSave} onShare={onShare} />
    <ProductDetails product={product} active={active} />
  </article>;
}

export default function CatalogueExplorer({ products, active, saved, onSave, onShare }) {
  const { t, locale } = useLanguage();
  const [filters, setFilters] = useState(initialFilters);
  const [submitted, setSubmitted] = useState(null);
  const [error, setError] = useState("");
  const [focusResults, setFocusResults] = useState(false);
  const [sort, setSort] = useState("price");
  const formHeading = useRef(null);
  const resultsHeading = useRef(null);
  const directory = businessDirectory(products);
  const categories = visibleCategories(products.filter(p => p.reviewStatus === "conditional"));

  let matches = null;
  // Changing controls invalidates the previous results rather than mixing old and new filters.
  if (submitted) matches = submittedShoppingResults(products, submitted, sort);

  useEffect(() => {
    if (focusResults && active && matches !== null) {
      resultsHeading.current?.focus({preventScroll:true});
      resultsHeading.current?.scrollIntoView({block:"nearest"});
      setFocusResults(false);
    }
  }, [focusResults, active, matches]);

  function update(field, value) {
    setFilters(previous => ({ ...previous, [field]: value }));
    setSubmitted(null);
    setError("");
    setFocusResults(false);
  }

  function submit(event) {
    event.preventDefault();
    try {
      submittedShoppingResults(products, filters);
      setSubmitted({ ...filters });
      setError("");
      setFocusResults(true);
    } catch (err) {
      setSubmitted(null);
      setError(err.message);
    }
  }

  function clear() {
    setFilters(initialFilters());
    setSubmitted(null);
    setError("");
    setFocusResults(false);
    formHeading.current?.focus();
  }

  const dirty = filters.search || filters.category !== "All" || filters.budget;
  return <section className="catalogue-explorer" aria-labelledby="catalogue-heading">
    <form className="search-panel" onSubmit={submit} noValidate>
      <div className="search-panel-heading">
        <h2 id="catalogue-heading" ref={formHeading} tabIndex={-1}>{t("Find products")}</h2>
        <p className="muted">{t("Search by name, select a category or set your price limit.")}</p>
      </div>
      <div className="search-controls">
        <label className="search-field">
          {t("Product or business name")}
          <span className="input-with-icon">
            <Icon name="search" size={20}/>
            <input type="search" dir="auto" placeholder={t("e.g. honey or Liwa")} value={filters.search} onChange={e => update("search",e.target.value)} />
          </span>
        </label>
        <label>
          {t("Maximum price per item (AED, optional)")}
          <span className="input-with-icon price-input">
            <span className="currency-prefix" aria-hidden="true">{t("AED")}</span>
            <input type="text" dir="ltr" inputMode="decimal" placeholder={t("Any price")} value={filters.budget}
              aria-describedby={error ? "search-error" : undefined} onChange={e => update("budget",e.target.value)} />
          </span>
        </label>
      </div>
      <fieldset className="category-field">
        <legend>{t("Category")}</legend>
        <div className="category-chips">
          {["All", ...categories].map(item => <button type="button" className="chip" aria-pressed={filters.category === item} key={item} onClick={() => update("category",item)}>
            {item === "All" ? t("All categories") : t(item)}
          </button>)}
        </div>
      </fieldset>
      {error && <p className="warning" role="alert" id="search-error">{t(error)}</p>}
      <div className="search-actions">
        <button type="submit" className="button primary"><Icon name="search" size={19}/> {t("Show products")}</button>
        {dirty && <button type="button" className="button quiet" onClick={clear}>{t("Clear filters")}</button>}
      </div>
    </form>

    {matches !== null && <div className="search-results" aria-labelledby="results-heading">
      <div className="results-bar">
        <h2 id="results-heading" ref={resultsHeading} tabIndex={-1}>{t(matches.length === 1 ? "{count} product found" : "{count} products found",{count:matches.length})}</h2>
        {matches.length > 0 && <label className="sort-control">
          <span>{t("Sort by")}</span>
          <select value={sort} onChange={event => setSort(event.target.value)}>
            <option value="price">{t("Price: low to high")}</option>
            <option value="price-desc">{t("Price: high to low")}</option>
          </select>
        </label>}
      </div>
      {matches.length > 0 ? <>
        <p className="listing-note">{t("Recorded prices only. Confirm the current price, stock and final purchasing conditions with the seller.")}</p>
        {locale === "ar" && <p className="muted">{t("Seller and product names are shown as recorded in the source.")}</p>}
        <div className="product-grid">
          {matches.map(product => <ProductCard key={product.productId} product={product} directory={directory} saved={saved} onSave={onSave} onShare={onShare} active={active} />)}
        </div>
      </> : <div className="empty-state"><h3>{t("No matching products")}</h3><p>{t("Try a different name, category or price limit.")}</p><button type="button" className="button secondary" onClick={clear}>{t("Clear filters")}</button></div>}
    </div>}
  </section>;
}

export function BusinessView({ products, business, directory, saved, onSave, onShare }) {
  const { t, locale } = useLanguage();
  const listings = products.filter(p => p.reviewStatus === "conditional" && businessKey(p.sellerName) === business);
  const name = directory[business];
  return <div className="business-page">
    <a href="/#catalogue" className="back-link"><span className="directional-arrow" aria-hidden="true">←</span> {t("Find products")}</a>
    <header className="business-heading">
      <div className="business-title">
        <h1 tabIndex={-1} lang="en" dir="auto">{name}</h1>
        <SellerLocation business={business} showSource />
      </div>
      <BusinessActions name={name} business={business} saved={saved} onSave={onSave} onShare={onShare} />
    </header>
    <h2 className="business-list-title">{t("Products")}</h2>
    <p className="listing-note">{t("Recorded prices only. Confirm current price, stock and final conditions with the seller.")}</p>
    <div className="business-products-grid">
      {listings.map(product => {
        const info = customerProduct(product);
        return <article key={product.productId} className="business-product">
          <div className="business-product-top">
            <ProductArt product={product} />
            <div className="business-product-body">
              <h3 lang="en" dir="auto">{info.name}</h3>
              <p className="muted pack-size">{t("Pack size")}: {packSizeText(product, info, locale, t)}</p>
            </div>
          </div>
          <ProductPrice product={product} info={info} />
          <SellerLink product={product} />
          <ProductDetails product={product} />
        </article>;
      })}
    </div>
  </div>;
}

export function SavedView({ products, saved, directory, onSave, onShare }) {
  const { t } = useLanguage();
  const keys = savedBusinessKeys(products, saved);
  return <div className="saved-page">
    <h1 tabIndex={-1}>{t("Saved businesses")}</h1>
    <p className="muted">{t("Saved in this browser. No account required.")}</p>
    {!keys.length && <div className="empty-state"><h2>{t("No saved businesses yet")}</h2><p>{t("Open a business and select Save business to find it again later.")}</p><a href="#catalogue" className="button primary">{t("Find products")}</a></div>}
    <div className="saved-grid">
      {keys.map(key => <article className="saved-card" key={key}>
        <h2 lang="en" dir="auto">{directory[key]}</h2>
        <SellerLocation business={key} />
        <p>{t("{count} listed products",{count:products.filter(p => p.reviewStatus === "conditional" && businessKey(p.sellerName) === key).length})}</p>
        <a href={localBusinessHref(key, directory)} className="button primary">{t("View business")}</a>
        <BusinessActions name={directory[key]} business={key} saved={saved} onSave={onSave} onShare={onShare} />
      </article>)}
    </div>
  </div>;
}
