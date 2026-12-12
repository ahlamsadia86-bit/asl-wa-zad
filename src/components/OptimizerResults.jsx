import Icon from "./ui/Icon.jsx";
import catalogue from "../data/catalogue.review.public.json";

const productDetails = Object.fromEntries(
  catalogue.products.map((product) => [product.productId, product]),
);
function money(fils) {
  return fils === null || fils === undefined
    ? "Unknown"
    : `AED ${(fils / 100).toFixed(2)}`;
}

function readable(value) {
  return value.replaceAll("_", " ").replaceAll(":", " — ");
}

function explainCondition(value, names = {}) {
  const [id, ...parts] = String(value).split(":");

  const reason = parts.join(":");

  const subject = names[id] ?? productDetails[id]?.name ?? id;

  const messages = {
    delivery_rule_unconfirmed:
      "Confirm delivery or pickup arrangements and charges",

    delivery_fee_unknown: "Confirm the delivery charge",

    minimum_order_unknown: "Check whether a minimum order is required",

    evidence_needs_recheck: "Check the latest product information",

    stock_unconfirmed: "Confirm current availability",

    pack_size_unknown: "Confirm the product weight",

    origin_unconfirmed: "Confirm where the product comes from",

    producer_eligibility_unconfirmed:
      "Independent producer status is not confirmed",
  };

  if (!reason) {
    return readable(value);
  }

  return `${subject} — ${messages[reason] ?? readable(reason)}`;
}

function PlanCard({
  title,
  plan,
  names,
  simulation,
  budgetFils,
  conditional = false,
}) {
  if (!plan) return null;

  const hasBudget = Number.isSafeInteger(budgetFils) && budgetFils >= 0;

  const remainingFils = budgetFils - plan.subtotalFils;

  const budgetPercentage =
    hasBudget && budgetFils > 0
      ? Math.min(100, (plan.subtotalFils / budgetFils) * 100)
      : 0;

  const unknownCharges = plan.sellerCosts.some(
    (seller) => seller.deliveryFils === null,
  );

  return (
    <article className="optimizer-plan">
      <h3 className="basket-result-heading">
        <Icon name="basket" size={23} />
        {title}
      </h3>

      <p className="plan-caption">
        {conditional
          ? "Confirmation needed before purchasing."
          : "Calculated basket total"}
      </p>

      <ul className="plan-lines">
        {plan.lines.map((line) => {
          const product = productDetails[line.productId];

          return (
            <li key={line.productId}>
              <span>
                <strong>
                  {names[line.productId] ?? product?.name ?? line.productId}
                  {" × "}
                  {line.quantity}
                </strong>

                {!simulation && product && (
                  <small className="basket-seller">
                    {product.sellerName}
                    {product.packSizeGrams
                      ? ` · ${product.packSizeGrams}g`
                      : ""}
                  </small>
                )}

                {!simulation && line.purchaseUrl && (
                  <a
                    className="plan-source-link"
                    href={line.purchaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View seller listing
                    <Icon name="external" size={15} />
                  </a>
                )}
              </span>

              <strong>{money(line.priceFils * line.quantity)}</strong>
            </li>
          );
        })}
      </ul>

      <div className="basket-budget-summary">
        {hasBudget && (
          <div className="basket-budget-row">
            <span>Your total budget</span>
            <strong>{money(budgetFils)}</strong>
          </div>
        )}

        <p className="plan-caption">
          {conditional ? "Recorded product subtotal" : "Product subtotal"}
        </p>

        <p className="plan-price">{money(plan.subtotalFils)}</p>

        {hasBudget && (
          <>
            <div className="basket-budget-track" aria-hidden="true">
              <div
                style={{
                  width: `${budgetPercentage}%`,
                }}
              />
            </div>

            <div className="basket-budget-row">
              <span>
                {remainingFils >= 0
                  ? "Remaining before additional charges"
                  : "Product budget exceeded by"}
              </span>

              <strong>{money(Math.abs(remainingFils))}</strong>
            </div>
          </>
        )}
      </div>

      <dl className="product-facts">
        <dt>Delivery or pickup charges</dt>

        <dd>
          {unknownCharges
            ? plan.knownDeliveryFils > 0
              ? `${money(plan.knownDeliveryFils)} + unconfirmed charges`
              : "Not confirmed"
            : money(plan.knownDeliveryFils)}
        </dd>

        {conditional && plan.lowerBoundFils !== plan.subtotalFils && (
          <>
            <dt>Minimum recorded cost</dt>
            <dd>{money(plan.lowerBoundFils)}</dd>
          </>
        )}

        <dt>Final purchasing cost</dt>
        <dd>{conditional ? "Not confirmed" : money(plan.totalFils)}</dd>

        {!conditional && (
          <>
            <dt>Items supporting eligible local producers</dt>
            <dd>
              {plan.eligibleLocalUnits} of {plan.requiredUnits}
            </dd>

            <dt>Local purchasing share</dt>
            <dd>{plan.eligibleCoveragePercent.toFixed(1)}%</dd>
          </>
        )}
      </dl>

      {conditional && (
        <>
          <div className="optimizer-warning basket-notice">
            <Icon name="info" size={21} />

            <div>
              <strong>Before purchasing</strong>

              <p>
                Please confirm current prices, stock and delivery or pickup
                charges with the sellers.
              </p>

              <p>
                Final affordability and eligible local-producer support are not
                confirmed.
              </p>
            </div>
          </div>

          <details className="optimizer-diagnostics">
            <summary>What should I check before ordering?</summary>
            <p>Minimum recorded cost: {money(plan.lowerBoundFils)}</p>

            <ul>
              {plan.uncertainties.map((item) => (
                <li key={item}>{explainCondition(item, names)}</li>
              ))}
            </ul>

            <p>Unknown charges are not assumed to be free.</p>
          </details>
        </>
      )}

      {simulation && (
        <small>
          Illustrative products, prices and eligibility assumptions only.
        </small>
      )}
    </article>
  );
}

export default function OptimizerResults({
  result,
  names,
  simulation,
  budgetFils,
}) {
  if (!result) return null;

  return (
    <section className="optimizer-results" aria-live="polite">
      <h2> Your shopping results</h2>

      {simulation && (
        <p className="optimizer-warning">
          Simulation results — not real offers, sales or measured community
          impact.
        </p>
      )}

      {result.status === "feasible" && result.searchComplete && (
        <>
          <div className="plan-grid">
            <PlanCard
              title="Plan A — Best price"
              plan={result.leastCostPlan}
              names={names}
              simulation={simulation}
              budgetFils={budgetFils}
            />

            <PlanCard
              title="Plan B — Support local"
              plan={result.localSupportPlan}
              names={names}
              simulation={simulation}
              budgetFils={budgetFils}
            />
          </div>

          {result.metrics && (
            <div className="optimizer-metrics">
              <h3>What difference could your choice make?</h3>

              <dl className="product-facts">
                <dt>Additional cost</dt>
                <dd>{money(result.metrics.additionalCostFils)}</dd>

                <dt> Increase in local purchasing share</dt>
                <dd>
                  {result.metrics.coverageImprovementPp.toFixed(1)}
                  {" percentage points"}
                </dd>

                <dt>Potential spending with eligible local producers</dt>
                <dd>{money(result.metrics.potentialLocalSpendingFils)}</dd>
              </dl>

              <p>
                Potential spending is not actual revenue, profit or a completed
                purchase.
              </p>
            </div>
          )}
        </>
      )}

      {result.status === "conditional" && (
        <>
          <div className="optimizer-warning">
            <strong>Further verification required</strong>

            <p>
              We found a possible shopping combination. Please check the
              purchasing conditions below before placing an order.
            </p>
          </div>

          {result.conditionalPlans.map((plan) => (
            <PlanCard
              key={plan.key}
              title="	Your suggested basket"
              plan={plan}
              names={names}
              simulation={simulation}
              budgetFils={budgetFils}
              conditional
            />
          ))}
        </>
      )}

      {result.status === "no_match" && (
        <div className="optimizer-warning">
          <h3>No matching basket found</h3>

          <p>
            No matching plan was established within the selected catalogue and
            your requirements. This is not a market-wide conclusion.
          </p>
        </div>
      )}

      {result.status === "search_incomplete" && (
        <div className="optimizer-warning">
          <h3> Your basket needs fewer items</h3>

          <p>
            The search could not establish an optimal result. Try reducing your
            requested quantities.
          </p>
        </div>
      )}

      {result.limitations.map((item) => (
        <p className="plan-caption" key={item}>
          {item}
        </p>
      ))}

      <details className="optimizer-diagnostics">
        <summary>How did we find your basket?</summary>

        <div className="calculation-steps">
          <div className="calculation-step">
            <Icon name="search" size={24} />
            <div>
              <strong>1. Find suitable products</strong>
              <p>We look for products that match your shopping requirements.</p>
            </div>
          </div>

          <div className="calculation-step">
            <Icon name="wallet" size={24} />
            <div>
              <strong>2. Compare costs</strong>
              <p>
                We compare combinations using recorded prices and any known
                additional charges.
              </p>
            </div>
          </div>

          <div className="calculation-step">
            <Icon name="heart" size={24} />
            <div>
              <strong>3. Consider local support</strong>
              <p>
                Where independent producer status is confirmed, we look for ways
                to support local producers within your spending limits.
              </p>
            </div>
          </div>
        </div>

        <p>Missing information is never treated as confirmed.</p>

        <details className="technical-details">
          <summary>Technical details for researchers</summary>

          <p>Catalogue: {result.catalogueVersion}</p>

          <p>Search completed: {result.searchComplete ? "Yes" : "No"}</p>

          <p>Search nodes: {result.diagnostics.nodes}</p>

          <p>Complete baskets examined: {result.diagnostics.leaves}</p>

          <p>Branches pruned: {result.diagnostics.pruned}</p>

          <h4>Excluded candidates</h4>

          {result.excluded.length === 0 ? (
            <p>No additional candidates excluded during this search.</p>
          ) : (
            <ul>
              {result.excluded.map((item) => (
                <li key={item.productId}>
                  {names[item.productId] ?? item.productId}
                  {": "}
                  {item.reasons.map(readable).join(", ")}
                </li>
              ))}
            </ul>
          )}
        </details>
      </details>
    </section>
  );
}
