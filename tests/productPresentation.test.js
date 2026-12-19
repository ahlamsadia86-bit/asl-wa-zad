import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { customerProduct, recordedDate } from "../src/data/productPresentation.js";
import { translate } from "../src/data/locale.js";
const products = JSON.parse(readFileSync(new URL("../src/data/catalogue.review.public.json",import.meta.url),"utf8")).products.filter(p=>p.reviewStatus === "conditional");
test("customer summaries preserve every original product and disclose uncertainty",()=>{
  const original=JSON.stringify(products);
  assert.equal(products.length,14);
  for(const p of products) {
    const info=customerProduct(p);
    assert(info.name && info.originLabel && info.originDetail);
    assert.match(info.originDetail,/not confirmed|not independently confirmed|has not been confirmed/);
    for(const key of [info.originLabel,info.originDetail,info.note].filter(Boolean)) assert.notEqual(translate("ar",key),key);
  }
  assert.equal(JSON.stringify(products),original);
});
test("the business location and unverified product origin are never conflated",()=>{
  const bakery=customerProduct(products.find(p=>p.productId==="FE002-N02"));
  assert.match(bakery.originLabel,/seller location/);
  assert.match(bakery.originDetail,/origin of this product is not confirmed/);
  const retailer=customerProduct(products.find(p=>p.productId==="FE002-N10"));
  assert.equal(retailer.priceKnown,false);
  assert.match(retailer.originDetail,/farm and seller's Al Dhafra location are not confirmed/);
  assert.match(retailer.note,/exact size and price/);
});
test("variant names remain identifiable and variant pricing limitations remain explicit",()=>{
  const p=products.find(p=>p.productId==="FE002-N01");
  const info=customerProduct(p);
  assert.equal(info.name,"Mezaira Box");
  assert.equal(p.name,"Mezaira Box (variant selection)");
  assert.match(info.note,/price of your chosen date variety/);
});
test("unknown amounts and pack sizes do not become zero or confirmed values",()=>{
  const p=customerProduct({productId:"unknown",name:"Example",locality:null,priceFils:null,packSizeGrams:null,stockQuantity:null});
  assert.equal(p.priceKnown,false);
  assert.equal(p.packKnown,false);
  assert.equal(p.stockKnown,false);
  assert.equal(p.originLabel,"Location unconfirmed");
});
test("recorded dates are readable and preserve source date without timezone shifts",()=>{
  assert.equal(recordedDate("2026-12-07","en"),"7 Dec 2026");
  assert.equal(recordedDate("2026-02-31","en"),null);
  assert.equal(recordedDate(null,"en"),null);
  assert(recordedDate("2026-12-07","ar"));
});
