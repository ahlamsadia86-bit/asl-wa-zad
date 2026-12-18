# UX-005 — Search-first shopping and honest product-price estimates

Candidate release; production deployment and participant validation pending.

## Design decisions
- Static, original palm-and-basket logo (date palm represents heritage; basket represents provision), in the header and browser favicon. Removed the animated hero from the interface.
- Search form always visible; no consumer catalogue cards on first visit or after clearing filters. Search by product/business, category, or per-item price limit, then select Show products. A meaningful criterion is required.
- Compact responsive cards show recorded product price, original seller listing, business link and expandable evidence. Save/share/QR actions live at business level (also accessible via Saved).
- Real basket uses explicit merchandise-only pricing scope. No fulfilment method, destination, delivery fee estimate, or final payable total. The algorithm retains original availability, evidence, quantity and weight constraints; every merchandise estimate remains conditional even when stock is confirmed. Unknown charges are not zero.
- Fictional comparison remains isolated, with original numerical examples and no actual offer claims. Simulation models item costs alone, with unchanged fictional zero-charge rules.
- Existing shared business URLs, QR files, local storage key, source catalogue and evidence text retained.

The design uses visible labels, one primary search action, 44px control targets, accessible names, keyboard focus, responsive reflow and native disclosure and dialog elements. Informed by WCAG 2.2 and GOV.UK Design System guidance; no formal conformance certification.

References: https://www.w3.org/TR/WCAG22/ ; https://design-system.service.gov.uk/components/button/ ; https://design-system.service.gov.uk/components/text-input/

## Verification required
Full npm test/build, responsive browser acceptance and independent user/business revalidation before release. Do not treat prior technical or participant evidence as testing of UX-005.
