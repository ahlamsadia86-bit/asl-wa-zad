# UX-008 — customer language and aligned cards

18 December 2026. Candidate only; not deployed.

## Changes and rationale
- Align bottom prices, primary links, business actions and detail controls across each product row; dialogs remain out of the card layout. A missing recorded price remains explicitly unconfirmed. Actual product names remain in source notes; two variant names have shorter display names, with selection and price limitations explicit in the product details.
- Use human-readable price-check date, pack size, availability and origin summary, with plain next steps. Important variant, origin-conflict and purchase-charge limitations remain visible in summary or plain customer notes. Exact source wording, evidence scope and eligibility remain in a secondary expandable research section. No verified origin, seller location, stock, delivery cost, pricing or local-beneficiary status is invented. The retailer's Al Dhafra location remains unconfirmed.
- Compact basket selection rows show quantity inline rather than expanding squares and creating blank gaps. Clarify simulation premium is within the total budget, retain fictional labeling. The simulation and real merchandise optimizer do not change.
- English and Arabic UI copy follows plain language guidance from UAE Design System (https://designsystem.gov.ae/guidelines/content) and W3C cognitive accessibility guidance (https://www.w3.org/WAI/WCAG2/supplemental/patterns/o3p01-clear-words/). These are design references, not accessibility certification or government endorsement.

## Verification
Run local tests, build, and browser acceptance. Check aligned cards, no price per unknown listing, specific warnings for variant options, preservation of original source notes, modal focus, save/share, Arabic RTL, selected quantity controls and correct simulation calculations at mobile and desktop widths. Existing documentation and app data remain intact.
