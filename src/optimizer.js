// First bounded core. Inputs are reviewed/normalized records, not raw scraped data.
// All money is nonnegative integer fils. No network, no inferred stock or origin.
const int = (x, max = 100_000_000) =>
  Number.isSafeInteger(x) && x >= 0 && x <= max;
const strength = { seller_declared: 1, producer_declared: 2, independent: 3 };
const types = [
  "grown",
  "harvested",
  "processed",
  "packed",
  "sold_only",
  "unknown",
];
const states = [
  "confirmed_available",
  "purchase_control_observed",
  "sold_out",
  "preorder",
  "unknown",
  "needs_recheck",
];
const ident = (x) => typeof x === "string" && x.length > 0 && x.length <= 100;
const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const urlOK = (s) => {
  try {
    return ["https:", "http:"].includes(new URL(s).protocol);
  } catch {
    return false;
  }
};
function requireThat(condition, message) {
  if (!condition) throw new TypeError(message);
}
export function validateRequest(r) {
  requireThat(
    r && int(r.budgetFils) && int(r.maximumLocalPremiumFils ?? 0),
    "Invalid budget or premium (integer fils required)",
  );
  requireThat(
    Array.isArray(r.requirements) &&
      r.requirements.length > 0 &&
      r.requirements.length <= 6,
    "Invalid requirements",
  );
  const seen = new Set();
  let q = 0;
  for (const v of r.requirements) {
    requireThat(
      ident(v.category) &&
        !seen.has(v.category) &&
        int(v.quantity, 20) &&
        v.quantity > 0 &&
        int(v.minimumPackSizeGrams ?? 0),
      "Invalid or duplicate category requirement",
    );
    seen.add(v.category);
    q += v.quantity;
  }
  requireThat(q <= 20, "Please choose no more than 20 items per basket");
  requireThat(r.pricingScope === undefined || r.pricingScope === "merchandise",
    "Invalid pricing scope");
  if (r.pricingScope === "merchandise") {
    requireThat(r.fulfilment === undefined, "Merchandise-only estimates cannot include fulfilment");
  } else {
    requireThat(
      ident(r.fulfilment?.destinationZone) &&
        ["delivery", "pickup"].includes(r.fulfilment?.method),
      "Invalid fulfilment",
    );
  }
  const o = r.originRequirement;
  if (o) {
    requireThat(
      ident(o.region) &&
        Array.isArray(o.acceptedOriginTypes) &&
        o.acceptedOriginTypes.length > 0 &&
        o.acceptedOriginTypes.every(
          (x) => types.includes(x) && x !== "unknown",
        ) &&
        Object.hasOwn(strength, o.minimumEvidenceStrength),
      "Invalid origin requirement",
    );
  }
  requireThat(
    r.requireEligibleProducer === undefined ||
      typeof r.requireEligibleProducer === "boolean",
    "Invalid producer preference",
  );
  requireThat(
    !r.allowSubstitution,
    "Cross-category substitution is not supported in v0.1",
  );
  return q;
}
function validateCandidates(products, rules) {
  requireThat(
    Array.isArray(products) && products.length <= 30,
    "At most 30 candidate products supported",
  );
  requireThat(Array.isArray(rules), "Delivery rules must be an array");
  const ids = new Set();
  for (const p of products) {
    requireThat(
      ident(p.productId) &&
        !ids.has(p.productId) &&
        ident(p.sellerId) &&
        ident(p.category),
      "Invalid/duplicate candidate ID",
    );
    ids.add(p.productId);
    requireThat(p.priceFils === null || int(p.priceFils), "Invalid price");
    requireThat(
      p.stockQuantity === null || int(p.stockQuantity),
      "Invalid stock",
    );
    requireThat(
      p.packSizeGrams === null || (int(p.packSizeGrams) && p.packSizeGrams > 0),
      "Invalid pack size",
    );
    requireThat(states.includes(p.availability), "Invalid availability");
    requireThat(
      ["eligible", "pending", "not_eligible"].includes(
        p.beneficiaryEligibility,
      ),
      "Invalid beneficiary eligibility",
    );
    requireThat(
      p.producerId === null || ident(p.producerId),
      "Invalid producer ID",
    );
    requireThat(
      typeof p.attributionSupported === "boolean" &&
        typeof p.evidenceCurrent === "boolean",
      "Missing reviewed evidence flags",
    );
    requireThat(
      p.origin &&
        types.includes(p.origin.type) &&
        [
          "seller_declared",
          "producer_declared",
          "independent",
          "insufficient",
          "conflicting",
        ].includes(p.origin.strength) &&
        (p.origin.region === null || ident(p.origin.region)) &&
        typeof p.origin.applicable === "boolean",
      "Invalid origin assessment",
    );
    requireThat(
      Array.isArray(p.evidenceIds) &&
        p.evidenceIds.every(ident) &&
        urlOK(p.purchaseUrl),
      "Invalid evidence references or purchase URL",
    );
    requireThat(
      p.beneficiaryEligibility !== "eligible" ||
        (p.producerId !== null &&
          p.attributionSupported &&
          p.evidenceIds.length > 0),
      "Eligible producer needs supported attribution",
    );
  }
  const keys = new Set();
  for (const r of rules) {
    const key = JSON.stringify([
      r.sellerId,
      r.destinationZone,
      r.fulfilmentMethod,
    ]);
    requireThat(
      ident(r.sellerId) &&
        ident(r.destinationZone) &&
        ["delivery", "pickup"].includes(r.fulfilmentMethod) &&
        !keys.has(key),
      "Invalid or duplicate delivery rule",
    );
    keys.add(key);
    requireThat(
      ["flat", "free", "unknown"].includes(r.feeType) &&
        ["none", "known", "unknown"].includes(r.thresholdStatus) &&
        typeof r.evidenceCurrent === "boolean",
      "Invalid delivery fee type",
    );
    requireThat(
      r.baseFeeFils === null || int(r.baseFeeFils),
      "Invalid delivery fee",
    );
    requireThat(
      r.minimumOrderFils === null || int(r.minimumOrderFils),
      "Invalid minimum order",
    );
    requireThat(
      r.freeDeliveryThresholdFils === null || int(r.freeDeliveryThresholdFils),
      "Invalid free delivery threshold",
    );
    requireThat(
      r.feeType !== "flat" || r.baseFeeFils !== null,
      "Flat fee needs known amount",
    );
    requireThat(
      r.thresholdStatus !== "known" || r.freeDeliveryThresholdFils !== null,
      "Known threshold needs amount",
    );
  }
}
export function eligibleLocal(p) {
  return (
    p.beneficiaryEligibility === "eligible" &&
    p.attributionSupported &&
    p.producerId !== null &&
    p.evidenceCurrent &&
    p.evidenceIds.length > 0
  );
}
function inspect(p, req, r) {
  const problems = [];
  const conditional = [];
  if (p.availability === "sold_out" || p.stockQuantity === 0)
    problems.push("sold_out");
  if (p.availability === "preorder") problems.push("preorder_not_supported");
  if (p.priceFils === null) problems.push("missing_price"); // cannot price even a conditional basket
  if (!p.evidenceIds.length) problems.push("missing_evidence");
  if (!p.evidenceCurrent) conditional.push("evidence_needs_recheck");
  if (p.availability !== "confirmed_available" || p.stockQuantity === null)
    conditional.push("stock_unconfirmed");
  if (req.minimumPackSizeGrams > 0) {
    if (p.packSizeGrams === null) conditional.push("pack_size_unknown");
    else if (p.packSizeGrams < req.minimumPackSizeGrams)
      problems.push("pack_too_small");
  }
  const o = r.originRequirement;
  if (o) {
    if (p.origin.strength === "conflicting") problems.push("origin_conflict");
    else if (
      !p.origin.applicable ||
      !Object.hasOwn(strength, p.origin.strength) ||
      p.origin.region === null ||
      p.origin.type === "unknown"
    )
      conditional.push("origin_unconfirmed");
    else if (
      p.origin.region !== o.region ||
      !o.acceptedOriginTypes.includes(p.origin.type) ||
      strength[p.origin.strength] < strength[o.minimumEvidenceStrength]
    )
      problems.push("origin_requirement_failed");
  }
  if (r.requireEligibleProducer && !eligibleLocal(p)) {
    if (p.beneficiaryEligibility === "not_eligible")
      problems.push("producer_not_eligible");
    else conditional.push("producer_eligibility_unconfirmed");
  }
  return { problems, conditional };
}
export function calculateCost(lines, rules, fulfilment) {
  const totals = new Map();
  let subtotalFils = 0;
  for (const l of lines) {
    const v = l.priceFils * l.quantity;
    subtotalFils += v;
    totals.set(l.sellerId, (totals.get(l.sellerId) || 0) + v);
  }
  let knownDeliveryFils = 0,
    invalid = false;
  const uncertainties = [],
    sellerCosts = [];
  for (const [sellerId, subtotal] of totals) {
    const rule = rules.find(
      (x) =>
        x.sellerId === sellerId &&
        x.destinationZone === fulfilment.destinationZone &&
        x.fulfilmentMethod === fulfilment.method,
    );
    let delivery = null;
    if (!rule || !rule.evidenceCurrent) {
      uncertainties.push(`${sellerId}:delivery_rule_unconfirmed`);
    } else {
      if (rule.minimumOrderFils === null)
        uncertainties.push(`${sellerId}:minimum_order_unknown`);
      else if (subtotal < rule.minimumOrderFils) invalid = true;
      if (
        rule.feeType === "free" ||
        (rule.thresholdStatus === "known" &&
          subtotal >= rule.freeDeliveryThresholdFils)
      )
        delivery = 0;
      else if (rule.feeType === "flat" && rule.thresholdStatus !== "unknown")
        delivery = rule.baseFeeFils;
      else uncertainties.push(`${sellerId}:delivery_fee_unknown`);
    }
    if (delivery !== null) knownDeliveryFils += delivery;
    sellerCosts.push({
      sellerId,
      subtotalFils: subtotal,
      deliveryFils: delivery,
    });
  }
  return {
    subtotalFils,
    knownDeliveryFils,
    totalFils: uncertainties.length ? null : subtotalFils + knownDeliveryFils,
    lowerBoundFils: subtotalFils + knownDeliveryFils,
    invalid,
    uncertainties,
    sellerCosts,
  };
}
// Estimates never invent a destination, delivery rule or final payable total.
function calculateMerchandiseEstimate(lines) {
  const totals = new Map();
  let subtotalFils = 0;
  for (const line of lines) {
    const price = line.priceFils * line.quantity;
    subtotalFils += price;
    totals.set(line.sellerId, (totals.get(line.sellerId) ?? 0) + price);
  }
  return {
    subtotalFils, knownDeliveryFils: null, totalFils: null,
    lowerBoundFils: subtotalFils, invalid: false,
    uncertainties: ["purchase_total_not_estimated"],
    sellerCosts: [...totals].map(([sellerId, subtotal]) => ({
      sellerId, subtotalFils: subtotal, deliveryFils: null,
    })),
  };
}
const costOrder = (a, b) => a.totalFils - b.totalFils || cmpStr(a.key, b.key);
const localOrder = (a, b) =>
  b.eligibleLocalUnits - a.eligibleLocalUnits || costOrder(a, b);
export function optimizeBasket(
  request,
  products,
  rules,
  { maxNodes = 300_000, catalogueVersion = "unversioned", prune = true } = {},
) {
  const requiredUnits = validateRequest(request);
  validateCandidates(products, rules);
  requireThat(int(maxNodes, 10_000_000) && maxNodes > 0, "Invalid search cap");
  const groups = request.requirements.map((req) => ({ req, candidates: [] }));
  const excluded = [];
  for (const p of [...products].sort((a, b) =>
    cmpStr(a.productId, b.productId),
  )) {
    const g = groups.find((x) => x.req.category === p.category);
    if (!g) continue;
    const check = inspect(p, g.req, request);
    if (check.problems.length)
      excluded.push({ productId: p.productId, reasons: check.problems });
    else g.candidates.push({ ...p, conditionalReasons: check.conditional });
  }
  const lines = [];
  let nodes = 0,
    leaves = 0,
    pruned = 0,
    searchComplete = true;
  const bestByCoverage = new Map();
  let bestConditional = null;
  const rejected = { budget: 0, minimumOrder: 0 };
  function evaluate() {
    leaves++;
    const cost = request.pricingScope === "merchandise"
      ? calculateMerchandiseEstimate(lines)
      : calculateCost(lines, rules, request.fulfilment);
    if (cost.invalid) {
      rejected.minimumOrder++;
      return;
    }
    if (cost.lowerBoundFils > request.budgetFils) {
      rejected.budget++;
      return;
    }
    const uncertainties = [
      ...new Set([
        ...cost.uncertainties,
        ...lines.flatMap((l) =>
          l.conditionalReasons.map((r) => `${l.productId}:${r}`),
        ),
      ]),
    ];
    const local = lines.filter(eligibleLocal);
    const units = local.reduce((s, l) => s + l.quantity, 0);
    const plan = {
      ...cost,
      lines: lines.map((l) => ({
        productId: l.productId,
        producerId: l.producerId,
        sellerId: l.sellerId,
        quantity: l.quantity,
        priceFils: l.priceFils,
        evidenceIds: l.evidenceIds,
        purchaseUrl: l.purchaseUrl,
        eligibleLocal: eligibleLocal(l),
        reasons: l.conditionalReasons,
      })),
      eligibleLocalUnits: units,
      requiredUnits,
      eligibleCoveragePercent: (100 * units) / requiredUnits,
      potentialLocalSpendingFils: local.reduce(
        (s, l) => s + l.quantity * l.priceFils,
        0,
      ),
      eligibleProducerCount: new Set(local.map((l) => l.producerId)).size,
      uncertainties,
      key: JSON.stringify(lines.map((l) => [l.productId, l.quantity])),
    };
    if (uncertainties.length) {
      if (
        !bestConditional ||
        plan.lowerBoundFils < bestConditional.lowerBoundFils ||
        (plan.lowerBoundFils === bestConditional.lowerBoundFils &&
          cmpStr(plan.key, bestConditional.key) < 0)
      )
        bestConditional = plan;
      return;
    }
    if (plan.totalFils > request.budgetFils) {
      rejected.budget++;
      return;
    }
    if (
      !bestByCoverage.has(units) ||
      costOrder(plan, bestByCoverage.get(units)) < 0
    )
      bestByCoverage.set(units, plan);
  }
  // Search combinations by product quantities, with safe merchandise-only lower bound.
  // Do NOT prune on current delivery fee: future items can trigger free shipping.
  function walk(gi, pi, left, subtotal) {
    if (nodes >= maxNodes) {
      searchComplete = false;
      return;
    }
    nodes++;
    if (prune && subtotal > request.budgetFils) {
      pruned++;
      return;
    }
    const g = groups[gi];
    if (left === 0) {
      if (gi === groups.length - 1) evaluate();
      else walk(gi + 1, 0, groups[gi + 1].req.quantity, subtotal);
      return;
    }
    if (pi === g.candidates.length) return;
    const last = lines.at(-1);
    if (prune) {
      const rest = g.candidates.slice(pi);
      const capacity = rest.reduce(
        (s, p) =>
          s +
          Math.min(
            left,
            Math.max(
              0,
              (p.stockQuantity ??
                left + (last?.productId === p.productId ? last.quantity : 0)) -
                (last?.productId === p.productId ? last.quantity : 0),
            ),
          ),
        0,
      );
      if (capacity < left) {
        pruned++;
        return;
      }
      // All future fees are nonnegative, so product-only estimate is admissible.
      const min = Math.min(...rest.map((p) => p.priceFils));
      if (subtotal + left * min > request.budgetFils) {
        pruned++;
        return;
      }
    }
    // Nondecreasing product indices enumerate each multiset exactly once.
    for (let i = pi; i < g.candidates.length; i++) {
      if (!searchComplete) return;
      const p = g.candidates[i],
        same = last?.productId === p.productId;
      const already = same ? last.quantity : 0;
      if (p.stockQuantity !== null && already >= p.stockQuantity) continue;
      if (same) last.quantity++;
      else lines.push({ ...p, quantity: 1 });
      walk(gi, i, left - 1, subtotal + p.priceFils);
      if (same) last.quantity--;
      else lines.pop();
    }
  }
  walk(0, 0, groups[0].req.quantity, 0);
  const plans = [...bestByCoverage.values()];
  const leastCostPlan = plans.sort(costOrder)[0] ?? null;
  // Incomplete search: cannot establish the true least cost or premium cap.
  const localSupportPlan =
    leastCostPlan && searchComplete
      ? plans
          .filter(
            (p) =>
              p.totalFils <=
              Math.min(
                request.budgetFils,
                leastCostPlan.totalFils +
                  (request.maximumLocalPremiumFils ?? 0),
              ),
          )
          .sort(localOrder)[0]
      : null;
  const status = !searchComplete
    ? "search_incomplete"
    : leastCostPlan
      ? "feasible"
      : bestConditional
        ? "conditional"
        : "no_match";
  const limitations = [];
  if (request.pricingScope === "merchandise") limitations.push("Recorded product prices only. The final payable total has not been estimated.");
  if (!searchComplete)
    limitations.push(
      "Search limit reached; no global optimum or no-match guarantee.",
    );
  if (excluded.some((e) => e.reasons.includes("missing_price")))
    limitations.push(
      "Unpriced offers excluded from priced search; further inquiry may identify alternatives.",
    );
  if (status === "no_match")
    limitations.push(
      "No supported priced match within the reviewed catalogue and input constraints, not a market-wide conclusion.",
    );
  return {
    status,
    catalogueVersion,
    searchComplete,
    leastCostPlan,
    localSupportPlan,
    conditionalPlans: bestConditional ? [bestConditional] : [],
    metrics: localSupportPlan
      ? {
          requiredUnits,
          eligibleLocalUnits: localSupportPlan.eligibleLocalUnits,
          eligibleCoveragePercent: localSupportPlan.eligibleCoveragePercent,
          coverageImprovementPp:
            localSupportPlan.eligibleCoveragePercent -
            leastCostPlan.eligibleCoveragePercent,
          additionalCostFils:
            localSupportPlan.totalFils - leastCostPlan.totalFils,
          potentialLocalSpendingFils:
            localSupportPlan.potentialLocalSpendingFils,
        }
      : null,
    excluded,
    limitations,
    diagnostics: { nodes, leaves, pruned, rejected },
  };
}
