# UX-011 — Final seller-location and card fixes

18 December 2026 | Candidate pending local build and production acceptance.

## What changed and why

- The developer's map acceptance test identified a Kharayf search result marked
  permanently closed. That is evidence about the map result, not about the whole
  business. Kharayf still gives its Liwa farm locality on its contact page; the
  homepage advertises a Dubai boutique for visits/collection. Keep the Liwa
  locality as seller-reported, but provide the official contact page in place
  of any Google Maps search or pin. Do not direct customers to an unconfirmed
  farm, closed listing or an unrelated emirate.
- The developer's A Dose of Happiness map search returned unrelated results.
  Its official Arabic contact page gives 33 Al Rasheeq Street, Bani Yas East 3,
  Abu Dhabi, UAE and +971 58 916 6047. The public map listing named جرعة سعادة
  matches that address and telephone. Use that listing's Place ID
  ChIJyciI4Zk5Xj4RDzfZSzrfKdQ instead of a broad search. Bani Yas remains
  explicitly outside Al Dhafra; this does not change product-origin evidence.
- Require a matched Place ID for every link to Google Maps; never use a broad
  address-search fallback. The bakery, honey and factory retain their prior
  matched IDs. A location link is not proof of current business hours, visitor
  access or producer eligibility. The seller contact source remains accessible.
- Seller product tiles place the product identity and recorded price in the
  same responsive row when space permits. The identity grows and the price
  aligns to the logical inline end (right in English, left in Arabic). Narrow
  layouts wrap onto a separate row without fixed heights; the page uses one
  card per row up to 800px to avoid cramped tablet tiles.
  Product names remain in the source language, isolated with bdi in Arabic.
  Seller actions and evidence remain unchanged.

## Public sources reviewed on 18 December 2026

- https://kharayf.com/pages/contact (seller-reported Liwa locality and contact)
- https://kharayf.com/ (Dubai boutique)
- https://jarehsaeaduh.ae/contact-us/ (official store address and phone)
- https://developers.google.com/maps/documentation/urls/get-started (Maps URL syntax)
- Public maps listing جرعة سعادة matches the seller's address and phone;
  Google Maps Place IDs may change, so reconfirm periodically.

## Acceptance

- 83 automated tests passed in the available prepared fixture. The local browser
  executable was unavailable, so the UI must be visually verified on the developer
  device. A complete Vite production build is also pending there.
- Verify on desktop and at 320/390 px that the price is positioned compactly,
  the Arabic reading direction remains intact, and text and actions do not clip.
- Kharayf: opens official contact page, never the closed map result.
- A Dose of Happiness: opens the exact matched Arabic listing in Bani Yas.
- Three previously matched map links remain unchanged. Check all four manually.
- Confirm the existing search, save/share/QR, basket, simulation, language,
  evidence and dialog flows remain working.
- No changes to catalogue records, optimizer, eligibility, delivery assumptions,
  QR destinations, or business directory. No extra packages.
- This records a developer acceptance-test finding and fix, not separate new
  customer feedback or partnership proof.
