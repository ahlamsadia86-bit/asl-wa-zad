import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { businessDirectory, businessLink, readSaved, toggleSaved } from "../src/data/reconnect.js";
import { shoppingView, shoppingProducts, submittedShoppingResults, visibleCategories, localBusinessHref, savedBusinessKeys, basketRequest, amountInFils } from "../src/data/shoppingView.js";
import { normalizeReviewedCatalogue } from "../src/data/normalizeReviewedCatalogue.js";
import { optimizeBasket } from "../src/optimizer.js";
import { simulationProducts, simulationDeliveryRules } from "../src/data/simulationCatalogue.js";

const snapshot = JSON.parse(readFileSync(new URL("../src/data/catalogue.review.public.json", import.meta.url), "utf8"));
const products = snapshot.products;
const directory = businessDirectory(products);
const honey = "al-dhafra-honey";
const bill = () => ({
  items: {cookie: {quantity: "1", weight:"0"}, sidr_honey: {quantity:"1", weight:"500"}},
  budget:"150", premium:"30", method:"delivery", destination:"Abu Dhabi", eligibleOnly:true,
});
const dates = () => ({...bill(), items:{dates:{quantity:"4",weight:"200"}}, budget:"200", eligibleOnly:false});

test("every original share and QR destination resolves to its dedicated business view", () => {
  for (const key of Object.keys(directory)) {
    const url = new URL(businessLink(key,directory));
    assert.deepEqual(shoppingView(url.search,url.hash,directory),{page:"business",business:key});
    assert.equal(localBusinessHref(key,directory),url.pathname+url.search+url.hash);
  }
});
test("unknown or prototype business keys do not resolve to a seller", () => {
  for (const key of ["unknown","__proto__","constructor","toString"]) {
    assert.deepEqual(shoppingView("?business="+key,"#catalogue",directory),{page:"catalogue",business:""});
    assert.throws(() => localBusinessHref(key,directory));
  }
});
test("all navigation modes have distinct stable routes", () => {
  for (const page of ["home","catalogue","saved","optimizer","simulation","evidence"]) assert.equal(shoppingView("","#"+page,directory).page,page);
  assert.equal(shoppingView("?business="+honey,"#optimizer",directory).page,"optimizer");
});
test("catalogue returns exactly the conditional records without changing the source", () => {
  const before = JSON.stringify(products);
  const matches = shoppingProducts(products);
  assert.equal(matches.length,14);
  assert(matches.every(p => p.reviewStatus === "conditional"));
  assert.deepEqual(visibleCategories(matches),["Dates","Honey","Bakery & sweets","Coffee"]);
  assert.equal(JSON.stringify(products),before);
});
test("product search finds bakery and price filter only shows suitable priced items", () => {
  assert(shoppingProducts(products,{search:"Al Mughairah"}).length >= 2);
  const matches = shoppingProducts(products,{category:"Bakery & sweets",budget:"50",sort:"price"});
  assert.equal(matches.length,5);
  assert(matches.every(p => p.priceFils <= 5000));
  assert(matches.every((p,i) => i === 0 || matches[i-1].priceFils <= p.priceFils));
  assert.throws(() => shoppingProducts(products,{budget:"oops"}));
});
test("price sorting places unpriced listings last", () => {
  const matches = shoppingProducts(products,{sort:"price"});
  assert.equal(matches.at(-1).priceFils,null);
});
test("saved businesses use the existing storage format", () => {
  const saved = toggleSaved([],honey,directory);
  assert.deepEqual(savedBusinessKeys(products,readSaved(JSON.stringify(saved),directory)),[honey]);
  assert.deepEqual(toggleSaved(saved,honey,directory),[]);
});
test("real shopping ignores simulation premium and eligibility preferences", () => {
  const request = basketRequest(bill(),false);
  assert.equal(request.maximumLocalPremiumFils,0);
  assert.equal(request.requireEligibleProducer,false);
  assert.equal(request.pricingScope,"merchandise");
  assert.equal(request.fulfilment,undefined);
  const normal = normalizeReviewedCatalogue(snapshot);
  const result = optimizeBasket(request,normal.candidates,normal.deliveryRules);
  assert.equal(result.status,"conditional");
  assert.equal(result.conditionalPlans[0].subtotalFils,13900);
  assert.equal(result.conditionalPlans[0].totalFils,null);
  assert.equal(result.conditionalPlans[0].knownDeliveryFils,null);
  assert.equal(result.conditionalPlans[0].eligibleLocalUnits,0);
  assert.equal(optimizeBasket({...request,budgetFils:12000},normal.candidates,normal.deliveryRules).status,"no_match");
});
test("simulation retains both original examples and delivery assumptions", () => {
  for (const [budget,expected] of [["200",17000],["150",14750]]) {
    const request = basketRequest({...dates(),budget,method:"pickup",destination:"Liwa"},true);
    assert.deepEqual(request.fulfilment,{method:"delivery",destinationZone:"Abu Dhabi"});
    const result = optimizeBasket(request,simulationProducts,simulationDeliveryRules);
    assert.equal(result.status,"feasible");
    assert.equal(result.leastCostPlan.totalFils,14000);
    assert.equal(result.localSupportPlan.totalFils,expected);
  }
});
test("basket validates quantities and fractional amounts with no destination required", () => {
  assert.equal(amountInFils("150.01"),15001);
  for (const input of ["-1","1.001","Infinity","","1e2"]) assert.throws(() => amountInFils(input));
  assert.throws(() => basketRequest({...bill(),items:{cookie:{quantity:"21",weight:"0"}}},false));
  assert.throws(() => basketRequest({...bill(),items:{cookie:{quantity:"1.5",weight:"0"}}},false));
  assert.throws(() => basketRequest({...bill(),items:{cookie:{quantity:"",weight:"0"}}},false));
  assert.throws(() => basketRequest({...bill(),items:{}},false));
  assert.equal(basketRequest({...bill(),destination:""},false).fulfilment,undefined);
  assert.equal(basketRequest({...bill(),items:{cookie:{quantity:"1",weight:""}}},false).requirements[0].minimumPackSizeGrams,0);
});

test("no catalogue appears without a meaningful submitted query", () => {
  assert.equal(submittedShoppingResults(products,null),null);
  assert.throws(() => submittedShoppingResults(products,{search:"  ",category:"All",budget:""}),/Choose a category/);
  const honeyResults = submittedShoppingResults(products,{category:"Honey"});
  assert(honeyResults.length > 0 && honeyResults.every(p => p.category === "sidr_honey"));
});
test("submitted filters return matching prices only and clear resets the result", () => {
  const filtered = submittedShoppingResults(products,{category:"Bakery & sweets",budget:"50"});
  assert.equal(filtered.length,5);
  assert(filtered.every(p => p.priceFils <= 5000));
  assert(filtered.every((p,i) => i === 0 || filtered[i-1].priceFils <= p.priceFils));
  assert.deepEqual(submittedShoppingResults(products,{search:"no-such-food"}),[]);
  assert.equal(submittedShoppingResults(products,null),null);
});
test("merchandise estimation never asserts final payment even with confirmed stock and free rules", () => {
  const candidate = {...simulationProducts.find(p => p.category === "dates"),availability:"confirmed_available",stockQuantity:10};
  const request = {...basketRequest({...dates(),items:{dates:{quantity:"1",weight:"0"}}},false),budgetFils:20000};
  const result = optimizeBasket(request,[candidate],simulationDeliveryRules);
  assert.equal(result.status,"conditional");
  assert.equal(result.leastCostPlan,null);
  assert.equal(result.conditionalPlans[0].totalFils,null);
  assert.equal(result.conditionalPlans[0].knownDeliveryFils,null);
  assert.equal(result.conditionalPlans[0].subtotalFils,candidate.priceFils);
  assert(result.conditionalPlans[0].uncertainties.includes("purchase_total_not_estimated"));
  assert.throws(() => optimizeBasket({...request,fulfilment:{method:"delivery",destinationZone:"Abu Dhabi"}},[candidate],[]));
});
