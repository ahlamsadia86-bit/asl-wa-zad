import CopyText from "./CopyText.jsx";
import { sellerEnquiry } from "../data/reconnect.js";
export default function PurchaseConfidence({ plan, productDetails, names }) {
  const groups = new Map();
  for (const line of plan.lines) {
    const p = productDetails[line.productId]; if (!p?.sellerName) continue;
    const list = groups.get(p.sellerName) ?? []; list.push({name:names[line.productId] ?? p.name,quantity:line.quantity,weight:p.packSizeGrams}); groups.set(p.sellerName,list);
  }
  return <div className="optimizer-warning final-confidence">
    <strong>Before you purchase — final cost is not confirmed</strong>
    <p>The recorded subtotal is for products only. Unknown charges can make the actual total higher than your budget.</p>
    <ul><li>Confirm current prices and stock.</li><li>Confirm pack sizes and product origin.</li><li>Confirm delivery or pickup, fees and minimum order.</li><li>Ask for the final total before paying.</li></ul>
    <p>Independent local-producer eligibility is not confirmed by this checklist.</p>
    {[...groups].map(([seller, lines]) => <details key={seller} className="final-enquiry"><summary>Prepare enquiry for {seller}</summary><CopyText text={sellerEnquiry(seller, lines)} label="Copy seller enquiry" multiline /><small>Send it yourself through the seller’s official contact channel. Nothing is sent automatically.</small></details>)}
  </div>;
}
