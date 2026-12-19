# UX-007 — Catalogue presentation refinement

Candidate, 18 December 2026. Addresses screenshots provided by the developer: excess space when a detail panel expands, cards with weak product hierarchy, wrapping currency prefix, uneven bilingual branding and noninteractive sorting text.

## Changes

- Responsive four-column desktop catalogue (three, two and one columns at smaller widths). Compact vertical category illustrations, seller identity, recorded price, original seller action and business-level save/share controls. Category illustrations are not photographs of specific sellers' products.
- Independent native product details dialog; expansion no longer changes the product grid row or neighboring prices. Price date, pack size, availability, limitations and source evidence remain available. Separate expandable provenance section in the dialog.
- Nonwrapping AED/Arabic currency prefix, aligned bilingual brand, visible label for sorting, ascending and descending price ordering with unpriced listings last. Sorting preserves the submitted search and its price limit.
- Original search-first gating, reviewed catalogue, evidence, optimizer, authentic merchandise-only estimate, fictional simulation, saved business data, QR links and language preference are preserved.
- Save/share controls are available on product cards because the developer preferred the earlier vertical card layout. They still save/share the business, not an individual product; repeated cards for the same business share one state.

## Guidance

UAE Design System layout, spacing, cards and accessibility guidelines (https://designsystem.gov.ae/guidelines/layout-and-spacing and https://designsystem.gov.ae/guidelines/accessibility) inform the design. This is not an official UAE government website, endorsement, legal assessment or accessibility certification.

## Acceptance pending in the actual browser

Verify initial hidden catalogue, category search, sort both ways, no price movement when a product dialog opens, close with Escape and focus return, seller link, shared saved state across products from one seller, share/QR, Arabic RTL, mobile and desktop at 320/390/768/1280 pixels and 200% zoom. Run full local npm test and npm run build; no deployment or new participant claims until verified.
