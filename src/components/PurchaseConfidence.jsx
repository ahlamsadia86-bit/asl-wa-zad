import { useLanguage } from "../context/Language.jsx";
import CopyText from "./CopyText.jsx";
import { sellerEnquiry } from "../data/reconnect.js";

export default function PurchaseConfidence({ plan, productDetails, names }) {
  const { t, locale } = useLanguage();
  const groups = new Map();
  for (const line of plan.lines) {
    const product = productDetails[line.productId];
    if (!product?.sellerName) continue;
    const items = groups.get(product.sellerName) ?? [];
    items.push({ name: names[line.productId] ?? product.name, quantity: line.quantity, weight: product.packSizeGrams });
    groups.set(product.sellerName, items);
  }
  return <div className="purchase-next">
    <h3>{t("Check with the seller")}</h3>
    <p>{t("Confirm current prices, availability, origin and the final payable amount before ordering.")}</p>
    {[...groups].map(([seller, lines]) => <details key={seller} className="enquiry">
      <summary>{t("Prepare enquiry for {name}",{name:seller})}</summary>
      <CopyText text={sellerEnquiry(seller, lines)} label={t("Copy seller enquiry")} multiline />
      {locale === "ar" && <small>{t("Source information is in its original language.")}</small>}
      <small>{t("You decide whether to send this enquiry. Nothing is sent automatically.")}</small>
    </details>)}
  </div>;
}
