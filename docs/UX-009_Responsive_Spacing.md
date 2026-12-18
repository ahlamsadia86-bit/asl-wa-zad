# UX-009 — responsive spacing and compact seller pages

18 December 2026 — candidate for local acceptance; no deployment performed.

## Scope
- Catalogue: move pack size to a consistent line beneath origin and report missing pack sizes honestly. Reduce unnecessary icon height and vertical spaces. Preserve price/action alignment across rows; long text may naturally wrap.
- Business page: replace sparse wide rows with responsive compact two-column product tiles and single column on narrow screens. Use the same customer presentation for variant names, unconfirmed price and pack size; keep seller-level save/share, source details and external purchase links.
- Basket and fictional simulation: use a two-column desktop form with product list on one side and budget/preferences/action on the other; single-column mobile reflow. Preserve reading order, input semantics, search and optimization logic.
- No changes to real catalogue records, evidence, optimizer, local storage, delivery estimates or simulated impacts.
- References: UAE Design System layout and spacing (https://designsystem.gov.ae/guidelines/layout-and-spacing) and W3C reflow (https://www.w3.org/WAI/WCAG22/Understanding/reflow). Guidance, not a certification.

## Local acceptance
Run npm test, npm run build, npm run dev. At desktop, tablet and 320–390px mobile widths, verify compact aligned Date cards, explicit unknown pack sizes, business listings, both basket modes, Arabic RTL, keyboard focus, modal close, search/sort, save/share/QR, budget errors, calculation results, and absence of horizontal scrolling. Compare existing known scenarios before/after. Do not alter catalogue facts or remove useful disclosure.
