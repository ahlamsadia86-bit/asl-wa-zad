// Seller-published addresses reviewed on 18 December 2026.
// These are locations, NOT proof of product origin, producer eligibility or public access.
// Place IDs are included only when the public map listing matches the seller/address.
const locations = {
  "al-mughairah-bakery": {
    label: "Al Mirfa",
    query: "Al Mughairah Bakery, Al Mirfa, Abu Dhabi, United Arab Emirates",
    placeId: "ChIJ0eraEQCjXT4RBAScaLKIHsY",
    sourceUrl: "https://www.almughairahbakery.com/product/belgian-cookie/",
  },
  "al-dhafra-honey": {
    label: "Al Sila · farm",
    query: "Al Dhafra Honey, Bayah Farms, Al Sila, Abu Dhabi, United Arab Emirates",
    placeId: "ChIJAR8_BXW5Qz4RsP97LIGts_4",
    sourceUrl: "https://aldhafrahoney.ae/contact-us/",
  },
  "kharayf": {
    label: "Mezaira, Liwa · reported by seller",
    // The user found a closed listing; the seller still publishes its Liwa farm location.
    // Do not direct visitors to an unconfirmed pin or imply public access.
    sourceUrl: "https://kharayf.com/pages/contact",
  },
  "liwa-dates-factory": {
    label: "Mezaira · factory",
    query: "Liwa Dates Factory, behind Al Dhafra Cooperative Society, Mezaira, Abu Dhabi, United Arab Emirates",
    placeId: "ChIJ7Z91mg3fZj4Rvq9jHyPWoss",
    sourceUrl: "https://liwadates.com/contact-us/",
  },
  "a-dose-of-happiness": {
    label: "Bani Yas · outside Al Dhafra",
    query: "جرعة سعادة, 33 شارع الرشيق, Bani Yas East 3, Abu Dhabi, United Arab Emirates",
    placeId: "ChIJyciI4Zk5Xj4RDzfZSzrfKdQ",
    sourceUrl: "https://jarehsaeaduh.ae/en/contact-us/",
  },
};

export function sellerLocation(key) {
  if (!Object.hasOwn(locations, key)) return null;
  const { label, query, placeId, sourceUrl } = locations[key];
  if (!placeId) return { label, href: null, sourceUrl, exactListing: false };
  const url = new URL("https://www.google.com/maps/search/");
  url.searchParams.set("api", "1");
  url.searchParams.set("query", query);
  url.searchParams.set("query_place_id", placeId);
  return { label, href: url.href, sourceUrl, exactListing: true };
}
