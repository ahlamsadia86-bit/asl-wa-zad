import { useLanguage } from "../context/Language.jsx";
import { useEffect, useRef, useState } from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import CatalogueExplorer, { BusinessView, SavedView } from "../components/CatalogueExplorer.jsx";
import BasketOptimizer from "../components/BasketOptimizer.jsx";
import BusinessReconnect from "../components/BusinessReconnect.jsx";
import catalogue from "../data/catalogue.review.public.json";
import { STORAGE_KEY, businessDirectory, readSaved, toggleSaved } from "../data/reconnect.js";
import { shoppingView } from "../data/shoppingView.js";

const products = catalogue.products;
const directory = businessDirectory(products);
const currentView = () => shoppingView(window.location.search, window.location.hash, directory);

export default function Home() {
  const { t, locale } = useLanguage();
  const [view, setView] = useState(currentView);
  const [saved, setSaved] = useState(() => {
    try { return readSaved(localStorage.getItem(STORAGE_KEY), directory); }
    catch { return []; }
  });
  const [notice, setNotice] = useState("");
  const [share, setShare] = useState("");
  const [lastShareTrigger, setLastShareTrigger] = useState(null);
  const shareDialog = useRef(null);
  const main = useRef(null);
  const previousView = useRef(null);

  useEffect(() => { setNotice(""); }, [locale]);

  useEffect(() => {
    function updateView() {
      setView(currentView());
      setShare("");
    }
    // Keep in-session search and basket drafts when following internal business links.
    // The real href still works for copied links, new tabs and direct visits.
    function internalNavigation(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!link || link.target || link.hasAttribute("download")) return;
      const target = new URL(link.href, window.location.href);
      if (target.origin !== window.location.origin || target.pathname !== "/" ||
        !["#home", "#catalogue", "#optimizer", "#saved", "#simulation", "#evidence"].includes(target.hash)) return;
      event.preventDefault();
      const destination = target.pathname + target.search + target.hash;
      if (destination !== window.location.pathname + window.location.search + window.location.hash) {
        window.history.pushState(null, "", destination);
        updateView();
      }
    }
    function syncSaved(event) {
      if (event.key === STORAGE_KEY || event.key === null) setSaved(readSaved(event.newValue, directory));
    }
    document.addEventListener("click", internalNavigation);
    window.addEventListener("hashchange", updateView);
    window.addEventListener("popstate", updateView);
    window.addEventListener("storage", syncSaved);
    return () => {
      document.removeEventListener("click", internalNavigation);
      window.removeEventListener("hashchange", updateView);
      window.removeEventListener("popstate", updateView);
      window.removeEventListener("storage", syncSaved);
    };
  }, []);

  useEffect(() => {
    const key = view.page + ":" + view.business;
    if (previousView.current === key) return;
    const navigated = previousView.current !== null;
    const heading = main.current?.querySelector("section:not([hidden]) h1");
    // Wait for the browser's native fragment navigation before positioning the view.
    const frame = requestAnimationFrame(() => {
      previousView.current = key;
      window.scrollTo(0, 0);
      if (navigated) heading?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [view]);

  useEffect(() => {
    const dialog = shareDialog.current;
    if (share && dialog && !dialog.open) dialog.showModal();
    if (!share && dialog?.open) dialog.close();
  }, [share]);

  function changeSaved(key) {
    const next = toggleSaved(saved, key, directory);
    setSaved(next);
    const message = next.includes(key) ? t("Saved {name} on this device.",{name:directory[key]}) : t("Removed {name} from saved businesses.",{name:directory[key]});
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setNotice(message);
    } catch {
      setNotice(t("Browser storage is unavailable. Changes apply to this visit only."));
    }
  }

  function openShare(key, trigger) {
    if (!Object.hasOwn(directory, key)) return;
    setLastShareTrigger(trigger);
    setShare(key);
  }

  function closeShare() {
    setShare("");
    lastShareTrigger?.focus();
  }

  const browsing = view.page === "home" || view.page === "catalogue";

  return (
    <>
      <a href="#main-content" className="skip-link" onClick={event => {
        event.preventDefault();
        main.current?.focus();
      }}>{t("Skip to content")}</a>
      <Header page={view.page} savedCount={saved.length} />
      <main id="main-content" ref={main} tabIndex={-1} className="container main-content">
        <p className="save-notice" role="status">{notice}</p>
        <section hidden={!browsing} aria-label={t("Shop")}>
          <div className="shop-intro">
            <h1 tabIndex={-1}>{t("Discover food from Al Dhafra")}</h1>
            <p>{t("Find regional food businesses, compare recorded product prices and reconnect with sellers after your visit.")}</p>
          </div>
          <CatalogueExplorer products={products} active={browsing} saved={saved} onSave={changeSaved} onShare={openShare} />
          <aside className="basket-prompt">
            <div>
              <h2>{t("Buying several items?")}</h2>
              <p>{t("Find a combination of products that fits your item budget.")}</p>
            </div>
            <a href="#optimizer" className="button secondary">{t("Plan a basket")}</a>
          </aside>
        </section>

        {view.page === "business" && <section><BusinessView products={products} business={view.business} directory={directory} saved={saved} onSave={changeSaved} onShare={openShare} /></section>}
        {view.page === "saved" && <section><SavedView products={products} directory={directory} saved={saved} onSave={changeSaved} onShare={openShare} /></section>}

        {/* Both forms remain mounted when the user changes pages. Their drafts are independent. */}
        <section hidden={view.page !== "optimizer"}>
          <h1 tabIndex={-1}>{t("Plan a basket")}</h1>
          <p className="intro">{t("Choose products, quantities and your item budget to compare recorded product costs.")}</p>
          <BasketOptimizer mode="authentic" active={view.page === "optimizer"} />
          <p className="demo-link"><a href="#simulation">{t("Fictional simulation")}</a></p>
        </section>
        <section hidden={view.page !== "simulation"}>
          <a className="back-link" href="#optimizer"><span className="directional-arrow" aria-hidden="true">←</span> {t("Back to shopping")}</a>
          <h1 tabIndex={-1}>{t("Shopping simulation")}</h1>
          <p className="simulation-notice">{t("Practice example only. Compare fictional product prices and local support. Extra purchase costs are excluded. No real offers, sales or measured impact.")}</p>
          <BasketOptimizer mode="simulation" active={view.page === "simulation"} />
        </section>
        <section hidden={view.page !== "evidence"} className="evidence-panel">
          <span className="eyebrow">{t("TRANSPARENCY FIRST")}</span>
          <h1 tabIndex={-1}>{t("Evidence before assumptions.")}</h1>
          <p>{t("We distinguish documented product information from unconfirmed origin, availability, delivery conditions and producer eligibility.")}</p>
          <p>{t("Our aim is to support informed purchasing decisions without overstating community impact.")}</p>
          <p><strong>{t("Independent student hackathon project.")}</strong> {t("Asl wa Zad is not affiliated with or endorsed by listed businesses unless explicitly stated. Recorded information may change. Confirm prices, stock, delivery and final purchasing conditions directly with the seller.")}</p>
          <details>
            <summary>{t("Catalogue research summary")}</summary>
            <p>{t("26 research records. 14 conditional listings can be browsed, including one without a usable price. 13 conditional priced candidates can be used in basket planning. No producer eligibility or delivery rules are currently confirmed.")}</p>
            <a href="https://github.com/ahlamsadia86-bit/asl-wa-zad" target="_blank" rel="noopener noreferrer">{t("Review the source evidence in GitHub")}</a>
          </details>
          <details>
            <summary>{t("All research records")}</summary>
            {locale === "ar" && <p>{t("Source information is in its original language.")}</p>}
            <ul className="research-records">
              {products.map(product => <li key={product.productId}>
                <strong lang="en" dir="auto">{product.name}</strong> · <bdi lang="en">{product.sellerName}</bdi> · {t(product.reviewStatus.replaceAll("_", " "))}.{" "}
                <a href={product.purchaseUrl} target="_blank" rel="noopener noreferrer">{t("Source (new tab)")}</a>
              </li>)}
            </ul>
          </details>
        </section>
        {view.page !== "evidence" && <p className="evidence-link"><a href="/#evidence">{t("Evidence before assumptions.")}</a> <span>{t("About our listings and how we check them.")}</span></p>}
      </main>
      <Footer />
      <BusinessReconnect dialogRef={shareDialog} business={share} directory={directory} onClose={closeShare} />
    </>
  );
}
