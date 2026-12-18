import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { submittedShoppingResults } from "../src/data/shoppingView.js";
import { translate } from "../src/data/locale.js";

const listings = JSON.parse(readFileSync(new URL("../src/data/catalogue.review.public.json",import.meta.url),"utf8")).products;
test("sorting reverses only recorded prices without modifying records or changing the selected category", () => {
  const query = {category:"Dates",search:"",budget:""};
  const snapshot = JSON.stringify(listings);
  const low = submittedShoppingResults(listings,query,"price");
  const high = submittedShoppingResults(listings,query,"price-desc");
  assert.equal(JSON.stringify(listings),snapshot);
  assert.deepEqual(high.map(p=>p.productId).sort(),low.map(p=>p.productId).sort());
  const lowAmounts=low.filter(p=>Number.isSafeInteger(p.priceFils)).map(p=>p.priceFils);
  const highAmounts=high.filter(p=>Number.isSafeInteger(p.priceFils)).map(p=>p.priceFils);
  assert.deepEqual(highAmounts,[...lowAmounts].reverse());
  assert.deepEqual(low,submittedShoppingResults(listings,query));
});
test("unpriced products remain last in both directions", () => {
  const priced = listings.find(p=>p.reviewStatus==="conditional" && Number.isSafeInteger(p.priceFils));
  const testRecords=[{...priced,productId:"test-unpriced",priceFils:null},{...priced,productId:"test-priced",priceFils:100}];
  const query = {search:priced.name};
  for (const sort of ["price","price-desc"]) {
    const results=submittedShoppingResults(testRecords,query,sort);
    assert.equal(results.length,2);
    assert.equal(results[0].productId,"test-priced");
    assert.equal(results[1].productId,"test-unpriced");
  }
});
test("sorting never reveals products before a meaningful filter or bypasses the maximum price", () => {
  assert.equal(submittedShoppingResults(listings,null,"price-desc"),null);
  assert.throws(()=>submittedShoppingResults(listings,{search:"",category:"All",budget:""},"price-desc"));
  const results=submittedShoppingResults(listings,{category:"Bakery & sweets",budget:"50"},"price-desc");
  assert(results.length>0 && results.every(p=>p.priceFils <= 5000));
});
test("new catalogue controls have Arabic translations and accessible product name substitution", () => {
  for(const key of ["Product details","Origin and evidence","Recorded price","Sort by","Price: high to low","Maximum price per item (AED, optional)"]) {
    assert.notEqual(translate("ar",key),key);
    assert.equal(translate("en",key),key);
  }
  assert(translate("ar","Product details for {name}",{name:"Dates"}).includes("Dates"));
});
