import { optimizeBasket } from "./src/optimizer.js";
import { exampleProducts, request, rule } from "./tests/fixtures.js";
const x = optimizeBasket(request(), exampleProducts, [rule()], {
  catalogueVersion: "synthetic-demo-0.1",
});
console.log("SYNTHETIC DEMO — no real offers or measured economic impact");
console.log(
  JSON.stringify(
    {
      status: x.status,
      searchComplete: x.searchComplete,
      leastCostPlan: x.leastCostPlan,
      localSupportPlan: x.localSupportPlan,
      metrics: x.metrics,
      diagnostics: x.diagnostics,
    },
    null,
    2,
  ),
);
