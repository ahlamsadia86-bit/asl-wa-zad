import { useLanguage } from "../context/Language.jsx";
import PurchaseConfidence from "./PurchaseConfidence.jsx";
import Icon from "./ui/Icon.jsx";
import catalogue from "../data/catalogue.review.public.json";
import { localCurrency } from "../data/locale.js";

const detailsById = Object.fromEntries(catalogue.products.map(product => [product.productId, product]));
const readable = value => String(value).replaceAll("_", " ").replaceAll(":", " — ");

function PlanCard({ title, plan, names, simulation, budgetFils, conditional }) {
  const { t, locale } = useLanguage();
  const money = value => value == null ? t("Not confirmed") : localCurrency(value,locale);
  if (!plan) return null;
  const minimum = conditional ? plan.subtotalFils : plan.totalFils;
  const remaining = budgetFils - minimum;
  return <article className="plan-card">
    {title && <h3>{title}</h3>}
    <div className="budget-line"><span>{t("Product budget")}</span><strong>{money(budgetFils)}</strong></div>
    <ul className="plan-lines">
      {plan.lines.map(line => {
        const product = detailsById[line.productId];
        return <li key={line.productId}>
          <div>
            <strong><bdi lang="en">{names[line.productId] ?? product?.name ?? line.productId}</bdi> × {line.quantity}</strong>
            {!simulation && product && <small><bdi lang="en">{product.sellerName}</bdi>{product.packSizeGrams ? ` · ${product.packSizeGrams} ${locale === "ar" ? "غ" : "g"}` : ""}</small>}
            {!simulation && line.purchaseUrl && <a href={line.purchaseUrl} target="_blank" rel="noopener noreferrer" aria-label={t("View seller listing for {name} (new tab)",{name:product?.name ?? names[line.productId]})}>{t("View seller listing")} <Icon name="external" size={14} /></a>}
          </div>
          <strong>{money(line.priceFils * line.quantity)}</strong>
        </li>;
      })}
    </ul>
    <div className="cost-summary">
      <div className="budget-line"><strong>{conditional && !simulation ? t("Estimated item cost") : conditional ? t("Recorded item subtotal") : t("Item subtotal")}</strong><strong className="sum-amount">{money(plan.subtotalFils)}</strong></div>
      {conditional ? <>
        {!simulation ? <div className="evidence-notice">
          <strong>{t("Not the final amount you will pay")}</strong>
          <p>{t("Ask each seller to confirm the actual price, availability and any additional charges before buying.")}</p>
        </div> : <p className="cost-warning">{t("Product-price estimate only. Current prices, availability and final payable amount are not confirmed.")}</p>}
        <p>{remaining >= 0 ? t("{amount} remaining in product budget",{amount:money(remaining)}) : t("{amount} above your product budget",{amount:money(-remaining)})}.</p>
      </> : <>
        <div className="budget-line"><strong>{simulation ? t("Product cost (fictional)") : t("Calculated total")}</strong><strong>{money(plan.totalFils)}</strong></div>
        <div className="budget-line"><span>{t("Product budget remaining")}</span><strong>{money(remaining)}</strong></div>
        <div className="budget-line"><span>{simulation ? t("Items from fictional eligible producers") : t("Items from eligible producers")}</span><strong>{t("{count} of {total}",{count:plan.eligibleLocalUnits,total:plan.requiredUnits})}</strong></div>
        <div className="budget-line"><span>{t("Local purchasing share")}</span><strong>{plan.eligibleCoveragePercent.toFixed(1)}%</strong></div>
      </>}
    </div>
    {conditional && !simulation && <p className="muted">{t("Local producer eligibility is not confirmed for these listings.")}</p>}
    {conditional && !simulation && <PurchaseConfidence plan={plan} productDetails={detailsById} names={names} />}
    {conditional && <details className="technical-details">
      <summary>{t("Purchasing details to verify")}</summary>
      <p>{t("Recorded product cost: {amount}.",{amount:money(plan.lowerBoundFils)})}</p>
      <ul>{plan.uncertainties.map(item => {
        const [id, ...reason] = String(item).split(":");
        return <li key={item} lang="en" dir="ltr">{names[id] ?? detailsById[id]?.name ?? readable(id)}{reason.length ? ` · ${readable(reason.join(":"))}` : ""}</li>;
      })}</ul>
    </details>}
  </article>;
}

export default function OptimizerResults({ result, names, simulation, budgetFils, onEdit }) {
  const { t, locale } = useLanguage();
  const money = value => value == null ? t("Not confirmed") : localCurrency(value,locale);
  if (!result) return null;
  return <>
    {result.status === "feasible" && result.searchComplete && <div className="plan-grid">
      <PlanCard title={t("Best price")} plan={result.leastCostPlan} names={names} simulation={simulation} budgetFils={budgetFils} />
      <PlanCard title={t("Support local")} plan={result.localSupportPlan} names={names} simulation={simulation} budgetFils={budgetFils} />
      {result.metrics && <article className="plan-card comparison-summary">
        <h3>{t("What changes?")}</h3>
        <dl className="facts"><dt>{t("Additional cost")}</dt><dd>{money(result.metrics.additionalCostFils)}</dd>
          <dt>{t("Increase in local share")}</dt><dd>{t("{value} percentage points",{value:result.metrics.coverageImprovementPp.toFixed(1)})}</dd>
          <dt>{simulation ? t("Potential local spending (fictional)") : t("Potential local spending")}</dt><dd>{money(result.metrics.potentialLocalSpendingFils)}</dd></dl>
      </article>}
    </div>}
    {result.status === "conditional" && result.conditionalPlans.map(plan =>
      <PlanCard key={plan.key} plan={plan} names={names} simulation={simulation} budgetFils={budgetFils} conditional />
    )}
    {result.status === "no_match" && <div className="warning">
      <h3>{t("No basket matches these choices")}</h3>
      <p>{t("Try fewer items, a different pack size or a different budget. This applies to our reviewed catalogue only.")}</p>
      <button type="button" className="button secondary" onClick={onEdit}>{t("Change my choices")}</button>
    </div>}
    {result.status === "search_incomplete" && <div className="warning"><h3>{t("Try a smaller basket")}</h3><p>{t("The search did not finish, so we cannot confirm an optimal result.")}</p><button type="button" className="button secondary" onClick={onEdit}>{t("Edit my choices")}</button></div>}
    <details className="technical-details">
      <summary>{t("How we found your basket")}</summary>
      <p>{t("We compare combinations of products using your quantities, pack-size choices and budget.")}</p>
      <dl className="facts">
        <dt>{t("Complete basket combinations checked")}</dt><dd>{result.diagnostics.leaves}</dd>
        <dt>{t("Search paths ruled out early")}</dt><dd>{result.diagnostics.pruned}</dd>
      </dl>
      <p>{t("We skip search paths that cannot satisfy the budget or stock constraints.")}</p>
      <p><strong>{t(result.searchComplete ? "The calculation completed for the selected catalogue and requirements." : "The calculation did not complete. An optimal result cannot be confirmed.")}</strong></p>
      <p>{t(simulation ? "Simulation uses fictional prices, stock and producer information. It does not represent actual offers or measured impact." : "Real estimates use recorded product prices only. Ask sellers to confirm current prices, availability and the final amount.")}</p>
      {locale === "ar" && result.limitations.length > 0 && <p>{t("Source information is in its original language.")}</p>}
      {result.limitations.length > 0 && <ul lang="en" dir="ltr">{result.limitations.map(item => <li key={item}>{item}</li>)}</ul>}
      <details>
        <summary>{t("Technical details")}</summary>
        <p>{t("Method: branch-and-bound search.")}</p>
        <p>{t("Dataset: {version}",{version:result.catalogueVersion})}</p>
      </details>
      {result.excluded.length > 0 && <details><summary>{t("Excluded candidates")}</summary><ul>{result.excluded.map(item => <li key={item.productId} lang="en" dir="ltr">{names[item.productId] ?? item.productId} · {item.reasons.map(readable).join(", ")}</li>)}</ul></details>}
    </details>
  </>;
}
