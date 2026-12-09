function money(fils) {
  return fils === null || fils === undefined
    ? "Unknown"
    : `AED ${(fils / 100).toFixed(2)}`;
}

function readable(value) {
  return value.replaceAll("_", " ").replaceAll(":", " — ");
}

function PlanCard({ title, plan, names, simulation, conditional = false }) {
  if (!plan) return null;

  return (
    <article className="optimizer-plan">
      <h3>{title}</h3>

      <p className="plan-price">
        {conditional ? "From " : ""}
        {money(conditional ? plan.lowerBoundFils : plan.totalFils)}
      </p>
      <p className="plan-caption">
        {conditional
          ? "Known-cost lower bound — final total unconfirmed"
          : "Calculated total"}
      </p>

      <ul className="plan-lines">
        {plan.lines.map((line) => (
          <li key={line.productId}>
            <span>
              {names[line.productId] ?? line.productId}
              {" × "}
              {line.quantity}
              {!simulation && (
                <a
                  className="plan-source-link"
                  href={line.purchaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View seller listing
                </a>
              )}
            </span>

            <strong>{money(line.priceFils * line.quantity)}</strong>
          </li>
        ))}
      </ul>

      <dl className="product-facts">
        <dt>Merchandise subtotal</dt>
        <dd>{money(plan.subtotalFils)}</dd>

        <dt>Fulfilment charges</dt>
        <dd>
          {plan.sellerCosts.some((seller) => seller.deliveryFils === null)
            ? plan.knownDeliveryFils > 0
              ? `${money(plan.knownDeliveryFils)} + unknown charges`
              : "Unconfirmed"
            : money(plan.knownDeliveryFils)}
        </dd>

        {conditional && (
          <>
            <dt>Final purchasing cost</dt>
            <dd>Unconfirmed</dd>
          </>
        )}

        {!conditional && (
          <>
            <dt>Eligible local units</dt>
            <dd>
              {plan.eligibleLocalUnits}/{plan.requiredUnits}
            </dd>

            <dt>Local coverage</dt>
            <dd>{plan.eligibleCoveragePercent.toFixed(1)}%</dd>
          </>
        )}
      </dl>

      {conditional && (
        <div className="optimizer-warning">
          <strong>Conditions requiring confirmation</strong>

          <ul>
            {plan.uncertainties.map((item) => (
              <li key={item}>{readable(item)}</li>
            ))}
          </ul>

          <p>
            Unknown charges are not assumed to be free. Budget compliance and
            local impact are not confirmed.
          </p>
        </div>
      )}

      {simulation && <small>Illustrative synthetic products only.</small>}
    </article>
  );
}

export default function OptimizerResults({ result, names, simulation }) {
  if (!result) return null;

  return (
    <section className="optimizer-results" aria-live="polite">
      <h2>Purchasing results</h2>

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
            />

            <PlanCard
              title="Plan B — Support local"
              plan={result.localSupportPlan}
              names={names}
              simulation={simulation}
            />
          </div>

          {result.metrics && (
            <div className="optimizer-metrics">
              <h3>What difference could your choice make?</h3>

              <dl className="product-facts">
                <dt>Additional cost</dt>
                <dd>{money(result.metrics.additionalCostFils)}</dd>

                <dt>Local coverage improvement</dt>
                <dd>
                  {result.metrics.coverageImprovementPp.toFixed(1)}
                  {" percentage points"}
                </dd>

                <dt>Potential eligible producer spending</dt>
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
              A possible basket was identified, but the available evidence is
              insufficient to establish a fully feasible purchasing plan.
            </p>
          </div>

          {result.conditionalPlans.map((plan) => (
            <PlanCard
              key={plan.key}
              title="Conditional purchasing candidate"
              plan={plan}
              names={names}
              simulation={simulation}
              conditional
            />
          ))}
        </>
      )}

      {result.status === "no_match" && (
        <div className="optimizer-warning">
          <h3>No supported purchasing plan found</h3>

          <p>
            No matching plan was established within the selected catalogue and
            your requirements. This is not a market-wide conclusion.
          </p>
        </div>
      )}

      {result.status === "search_incomplete" && (
        <div className="optimizer-warning">
          <h3>Search limit reached</h3>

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
        <summary>Technical explanation</summary>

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
    </section>
  );
}
