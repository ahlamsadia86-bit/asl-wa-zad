# UX-004 — Simplified shopping and business reconnection

Status: implementation candidate; full local build, browser acceptance, production deployment and user re-testing pending.

## Reason for change

Customer feedback previously identified navigation complexity. Al Dhafra Honey's business-channel feedback said its listing was fine but the page was complicated. This is listing feedback, not confirmation of product origin, availability, producer eligibility, a partnership or sales. The release aims to improve task completion, not to increase the number of features.

## Design decisions

- Separate shopping, basket planning, saved businesses, business-specific pages and a fictional simulation.
- Preserve existing shared URLs, QR assets, seller listing URLs, storage key, research catalogue, normalization logic and optimizer.
- Use plain-language purchasing summaries, a clear seller-listing action, immediate save and separate share/QR controls.
- Present filters, pack weights, fulfilment settings, evidence and optimizer diagnostics on demand. Keep recorded-price and unconfirmed-cost warnings next to purchasing decisions.
- Keep the original evidence-before-assumptions section available through its own route. Show research records there without promoting withheld records into the shop.
- Keep real and simulated basket inputs independent. Do not expose an eligibility-only option in real shopping while none are confirmed. The simulation can still explore the full five-category catalogue, including the original dates scenarios.
- Responsive design with native buttons, labels, disclosure widgets and dialog; visible control focus, keyboard navigation, status messages and reduced-motion support. Product art is generic category illustration, not seller product photography.

## References

- W3C, Web Content Accessibility Guidelines 2.2: https://www.w3.org/TR/WCAG22/
- GOV.UK Design System, Details: https://design-system.service.gov.uk/components/details/
- React, Preserving and Resetting State: https://react.dev/learn/preserving-and-resetting-state

These informed the design; this does not constitute formal WCAG compliance or certification.

## Evidence to collect

Run the full existing automated test suite plus the ten new shopping-view tests. Build with the existing Vite pipeline. Verify the main journeys on narrow and wide browser viewports, keyboard and real mobile hardware where available. Repeat against a branch preview and only merge after passing. Confirm production independently before sending the updated link to the business or the three volunteer participants. Record task completion without coaching, time to complete if observed, clarity, confusion points and changes made, using anonymized roles and consent. Do not publish contact details, screenshots of private messages or participant recordings without permission.

Previously recorded technical passes apply to their respective releases, not automatically to UX-004.
