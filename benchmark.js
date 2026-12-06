import { performance } from "node:perf_hooks";
import { optimizeBasket } from "./src/optimizer.js";
import { product, local, rule, request } from "./tests/fixtures.js";
console.log(
  "Synthetic benchmark; Node " +
    process.version +
    "; not mobile/browser performance",
);
const products = Array.from({ length: 20 }, (_, i) =>
  (i % 2 ? local : product)(`bench-${String(i).padStart(2, "0")}`, {
    priceFils: 1500 + 100 * i,
    stockQuantity: 6,
  }),
);
for (const quantity of [4, 6]) {
  const times = [];
  let out;
  for (let i = 0; i < 3; i++) {
    const t = performance.now();
    out = optimizeBasket(
      request({
        budgetFils: 25000,
        requirements: [{ category: "dates", quantity }],
      }),
      products,
      [rule()],
    );
    times.push(Math.round((performance.now() - t) * 100) / 100);
  }
  console.log(
    JSON.stringify({
      quantity,
      candidates: 20,
      timesMs: times,
      status: out.status,
      searchComplete: out.searchComplete,
      nodes: out.diagnostics.nodes,
      leaves: out.diagnostics.leaves,
      pruned: out.diagnostics.pruned,
    }),
  );
}
