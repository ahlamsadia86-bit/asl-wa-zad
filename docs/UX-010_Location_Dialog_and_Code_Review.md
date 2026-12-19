# UX-010 — seller locations, dialog reliability and maintainability review
18 December 2026 | Candidate pending local build, visual acceptance and publication.

## Changes

- Both native product-details and share-dialog headers use a shrinkable/wrapping heading
  and a non-shrinking, non-wrapping Close button, with at least 44px minimum height/width.
  Native Escape handling, focus restoration and bilingual text are retained.
- A shared React SellerLocation component reuses the existing location SVG icon.
  Catalogue cards, seller pages and saved-business cards link to Google Maps.
  A seller's published location is separate from the origin of particular products.
  Seller pages show the source and advise confirming address and visitor access.
- A small sellerLocations module holds only public seller address facts and source links.
  It builds a Google Maps HTTPS search URL with a place ID only for matching public
  listings. No maps SDK, geolocation permission, API key or new dependency.
- Consolidate product price and pack-size presentation across the main catalogue and
  business pages. Remove unused language bindings. Format the previously compressed
  reconnect helpers and use one canonical path for internal and public business URLs.
  Existing QR paths and browser storage keys remain unchanged.
- No modification of raw catalogue data, normalized optimizer inputs, pricing logic,
  origin claims, producer eligibility, simulation or delivery assumptions.

## Location review

Sources accessed on 18 December 2026. Published contact addresses are not verified
customer pickup points or product origin.

| Business | Seller-published address | Public source | Map handling |
|---|---|---|---|
| Al Mughairah Bakery | Al Mirfa, Abu Dhabi, UAE | https://www.almughairahbakery.com/product/belgian-cookie/ | Place ID ChIJ0eraEQCjXT4RBAScaLKIHsY; matching location and phone in public map index |
| Al Dhafra Honey | Bayah Farms, Al Sila, Abu Dhabi, UAE | https://aldhafrahoney.ae/contact-us/ | Place ID ChIJAR8_BXW5Qz4RsP97LIGts_4; matching address and phone |
| Kharayf | Mezaira, Liwa, Abu Dhabi, UAE | https://kharayf.com/ | Seller address search, no reliably matched Liwa pin. Website also lists Dubai boutique; do not imply Liwa public retail access. |
| Liwa Dates Factory | Muzairah, behind Al Dhafra Cooperative Society, next to the new police station | https://liwadates.com/contact-us/ | Place ID ChIJ7Z91mg3fZj4Rvq9jHyPWoss; factory, not guaranteed retail shop |
| A Dose of Happiness | 33 Al Rasheeq Street, Bani Yas East 3, Abu Dhabi, UAE | https://jarehsaeaduh.ae/en/contact-us/ | Address search; explicitly outside Al Dhafra. Liwa product-listing claim remains unconfirmed as product-level origin; no producer credit. |

## Source review and findings

Review scope: the available exact UX-009 source fixture (23 authored JS/JSX source
modules before this update; 25 after); its CSS, public research catalogue, generated browser catalogue, and
automated tests. This does not establish the contents of unrelated files or
uncommitted edits on the developer's Windows computer.

| Area | Review finding | Action |
|---|---|---|
| App, entrypoint, language context | Small composition root; locale persisted without credentials; context translates interface. | Keep. |
| Home page | Central navigation, local save/share and independent in-session form state. Native URL and history preserved. Component combines multiple concerns but splitting before deadline carries regression risk. | Keep existing behavior. Later extract navigation and saved-business hooks if complexity grows. |
| CatalogueExplorer | Search, cards, dialogs, seller and saved pages share a file; repeated pack and price formatting previously risked drift. | Reuse shared display helper/component and new SellerLocation component. Future split by feature only with browser regression tests. |
| BasketOptimizer and OptimizerResults | Separate input, results and pure request/solver boundaries; simulated and authentic costs separated. Inputs validated and uncertainty disclosed. | Remove unused binding; keep algorithm and state. |
| BusinessReconnect, CopyText, Footer, Header, UI icons | Native dialog, clipboard fallback, localized controls and source links. Unused locale variables previously added noise. | Fix dialog sizing, remove unused local bindings. Keep existing React SVG icon. |
| reconnect.js / shoppingView.js | Shared-link and internal-link paths were repeated; compressed helpers hard to scan. | One canonical path, formatted helpers, preserve exports and QR contract. |
| catalogue and normalization | Research data and browser-generated data are separate; normalization intentionally withholds unknown or unsupported values. | Keep intact. Generated file is not a separate truth source. |
| optimizer.js | Pure, validated, bounded search; integer-fils arithmetic; explicit uncertainty, stock and local-credit rules. Complexity is relevant to requirements rather than avoidable UI complexity. | Do not rewrite before submission. Preserve regression scenarios. |
| global.css | Multiple versioned overrides; not all duplications are redundant because responsive cascade is intentional. | Change shared header rule directly and add scoped map link styles. Full stylesheet consolidation deferred until visual snapshot regression can be run at multiple widths. |
| Dormant exports/components | HeroIllustration.jsx not imported by the current entry graph; shoppingView.formatAED not used by active UI; older icon names and translation keys remain. | Do not delete without checking full repository/importers and testing; candidate audit flags safe future cleanup. |

React guidance: https://react.dev/learn/choosing-the-state-structure (avoid redundant
derived state), https://react.dev/learn/reusing-logic-with-custom-hooks (extract shared
logic where useful).
Dialog accessibility: https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
Google Maps URLs: https://developers.google.com/maps/architecture/maps-url

## Verification and limitations

- All 25 JS/JSX authored source modules parsed and static scope inspection found
  no unused local bindings (except the conventional React import intentionally ignored).
  This is not an ESLint, security, accessibility or comprehensive performance certification.
- Five automated location and URL-contract tests added. Prepared fixture: 82/82 tests passed.
- Check local npm test, npm run build and npm run dev. Browser/device tests not run here.
- Test both dialogs at 320px and 390px, English and Arabic, Escape and focus return.
- Open each map link, verify recognizable business or stated map-search address.
  The three matched map listing IDs are not a guarantee of future Google map accuracy.
- Test real catalogue search/filter/sort, price details, buyer links, save/share/QR, basket,
  simulation and no-match. Confirm no extra destination or delivery features were introduced.
- Check privacy: map loads only when explicitly clicked; no location permission requested.
