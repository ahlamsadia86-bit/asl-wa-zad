import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { businessDirectory, businessPath, businessLink } from "../src/data/reconnect.js";
import { localBusinessHref } from "../src/data/shoppingView.js";
import { sellerLocation } from "../src/data/sellerLocations.js";
import { translate } from "../src/data/locale.js";

const products = JSON.parse(readFileSync(new URL("../src/data/catalogue.review.public.json", import.meta.url), "utf8")).products;
const directory = businessDirectory(products);

test("all five listed sellers have a public source; only matched listings have map destinations", () => {
  const locations = Object.keys(directory).map(key => sellerLocation(key));
  assert.equal(locations.length, 5);
  for (const location of locations) {
    assert.ok(location);
    assert.equal(new URL(location.sourceUrl).protocol, "https:");
    assert.notEqual(translate("ar", location.label), location.label);
    assert.equal(location.exactListing, Boolean(location.href));
    if (!location.href) continue;
    const url = new URL(location.href);
    assert.equal(url.origin, "https://www.google.com");
    assert.equal(url.pathname, "/maps/search/");
    assert.equal(url.searchParams.get("api"), "1");
    assert.match(url.searchParams.get("query"), /United Arab Emirates$/);
    assert.match(url.searchParams.get("query_place_id"), /^ChIJ/);
  }
  const links = locations.flatMap(location => location.href ? [location.href] : []);
  assert.equal(links.length, 4);
  assert.equal(new Set(links).size, 4);
});

test("Kharayf retains the seller-reported Liwa location but never sends users to an ambiguous or closed map listing", () => {
  const location = sellerLocation("kharayf");
  assert.match(location.label, /reported by seller/);
  assert.equal(location.href, null);
  assert.equal(location.exactListing, false);
  assert.equal(location.sourceUrl, "https://kharayf.com/pages/contact");
  assert.notEqual(translate("ar", "Confirm location"), "Confirm location");
  assert.notEqual(translate("ar", "Confirm location with seller (new tab)"), "Confirm location with seller (new tab)");
});

test("A Dose of Happiness targets the matched Arabic listing, not a broad English-name search", () => {
  const location = sellerLocation("a-dose-of-happiness");
  assert.equal(location.exactListing, true);
  const url = new URL(location.href);
  assert.equal(url.searchParams.get("query_place_id"), "ChIJyciI4Zk5Xj4RDzfZSzrfKdQ");
  assert.match(url.searchParams.get("query"), /جرعة سعادة/);
});

test("Bani Yas seller is not represented as a Liwa shop and original product evidence remains intact", () => {
  const location = sellerLocation("a-dose-of-happiness");
  assert.match(location.label, /outside Al Dhafra/);
  assert.match(new URL(location.href).searchParams.get("query"), /Bani Yas East 3/);
  const historical = products.find(product => product.productId === "FE002-N10");
  assert.equal(historical.locality, "Liwa (listing claim)");
  assert.equal(historical.confirmedLocalCredit, false);
  assert.equal(historical.producerEligibility, "pending");
});

test("unknown or prototype keys never produce map links", () => {
  for (const key of [undefined, "", "unknown", "__proto__", "constructor", "https://example.com"]) {
    assert.equal(sellerLocation(key), null);
  }
});

test("shared and internal business links still use the exact same persisted QR URL contract", () => {
  for (const key of Object.keys(directory)) {
    const path = businessPath(key, directory);
    const url = new URL(businessLink(key, directory));
    assert.equal(localBusinessHref(key, directory), path);
    assert.equal(url.pathname + url.search + url.hash, path);
  }
});
