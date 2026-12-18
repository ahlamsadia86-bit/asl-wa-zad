# UX-006 — UAE-oriented shopping experience

Candidate, 18 December 2026. Not yet deployed or validated by external participants.

## Purpose

Respond to business and participant feedback about clarity and complexity. Keep the search-first experience focused on choosing a category, searching a name or setting an item-price limit. Show listings only after a meaningful filter is submitted. Clearing or changing a filter hides the previous results. Direct business links remain a deliberate exception.

## Quality decisions

- A stable bilingual brand and static original symbol replace promotional artwork and motion. Simple navigation, one primary seller action per product, and business-level saving and sharing eliminate repeated actions.
- English and Arabic controls use document language and direction, logical layout properties, visible keyboard focus, labelled form inputs, clear validation, native share dialog, reduced-motion support and responsive grids.
- Arabic and Persian numerals are accepted in money and quantity input. Common Arabic category and place search aliases supplement, not replace, the underlying reviewed records. Original seller/product names, external pages, claims and evidence may remain English. No language preference is sent to a server by this application.
- Display recorded UAE dirham item prices only. No real delivery method, destination or delivery fee choices. No final payable estimate, checkout, payment or unsupported claim of confirmed local producers. The internal fictional simulation retains the established zero-fee fixture and is explicitly labelled fictional; it excludes additional purchase costs.
- Preserve the business directory, existing QR destinations, conditional/excluded decisions, evidence and saved-business format.

## References and scope

Use the UAE Design System (https://designsystem.gov.ae/) and W3C WCAG 2.2 (https://www.w3.org/TR/WCAG22/) as design references: bilingual access, RTL, contrast, keyboard accessibility, responsive reflow and readable forms. Government digital-service design guidance is a benchmark here, not an assertion of government affiliation, official approval, legal compliance or full WCAG conformance. The catalogue remains focused on Al Dhafra; other regions require separately reviewed data.

## Validation

Run the complete automated suite and production build in the registered developer's local checkout. Check Arabic and English at 320 px, tablet and desktop widths, keyboard-only navigation, screen-reader labels, 200% zoom, saved language/business persistence, original seller URLs and QR deep links. Confirm the results are hidden on load and after clearing, that AED 139 remains a conditional item subtotal for one cookie and 500 g Sidr honey, and that simulation remains explicitly illustrative. Native Arabic review, complete accessibility audit, final deployment and actual customer/business retesting remain pending.
