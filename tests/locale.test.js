import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { translate, normalizeDigits, normalizeLocale, localeDirection, localCurrency } from "../src/data/locale.js";
import { amountInFils, submittedShoppingResults, basketRequest } from "../src/data/shoppingView.js";
const products = JSON.parse(readFileSync(new URL("../src/data/catalogue.review.public.json", import.meta.url), "utf8")).products;

test("unsupported languages fall back to English and Arabic uses RTL", () => {
  assert.equal(normalizeLocale("fr"),"en");
  assert.equal(localeDirection("en"),"ltr");
  assert.equal(localeDirection(normalizeLocale("ar")),"rtl");
});
test("translated navigation and dynamic count labels remain stable", () => {
  assert.equal(translate("en","Saved ({count})",{count:2}),"Saved (2)");
  assert.equal(translate("ar","Saved ({count})",{count:2}),"المحفوظات (2)");
  assert.equal(translate("ar","Untranslated source"),"Untranslated source");
});
test("Arabic and Persian numeral input accepts exact AED amounts without changing currency", () => {
  assert.equal(normalizeDigits("١٥٠٫٠١"),"150.01");
  assert.equal(amountInFils("۱۵۰٫۰۱"),15001);
  assert.throws(() => amountInFils("١٫٠٠١"));
  assert.equal(localCurrency(15001,"en"),"AED 150.01");
});
test("Arabic category and place searches return reviewed records only", () => {
  const honey = submittedShoppingResults(products,{search:"عسل",category:"All",budget:"١٥٠"});
  assert(honey.length > 0 && honey.every(p => /honey/.test(p.category) && p.reviewStatus === "conditional" && p.priceFils <= 15000));
  const liwa = submittedShoppingResults(products,{search:"ليوا",category:"All",budget:""});
  assert(liwa.length > 0 && liwa.every(p => p.locality.includes("Liwa")));
});
test("Arabic numeric basket input is exact and real mode still excludes fulfilment", () => {
  const values = {items:{cookie:{quantity:"٢",weight:"٠"}},budget:"١٥٠٫٠١"};
  const request = basketRequest(values,false);
  assert.equal(request.budgetFils,15001);
  assert.equal(request.requirements[0].quantity,2);
  assert.equal(request.pricingScope,"merchandise");
  assert.equal(request.fulfilment,undefined);
  assert.throws(() => basketRequest({...values,items:{cookie:{quantity:"1e1",weight:"0"}}},false));
});
test("initial state and clearing filters never disclose results in either language", () => {
  assert.equal(submittedShoppingResults(products,null),null);
  assert.throws(() => submittedShoppingResults(products,{search:"",category:"All",budget:""}));
});
