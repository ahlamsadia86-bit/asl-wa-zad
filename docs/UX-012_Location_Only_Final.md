# UX-012 — Final location-only correction

The developer explicitly selected the UX-010 horizontal product-card layout in
both languages and its existing responsive breakpoints. This release preserves
that layout exactly (including the entire UX-010 CatalogueExplorer component
and all CSS preceding the seller-location styles). It supersedes only the
card-layout portion of UX-011. If UX-011 was not installed, skip directly here
from UX-010.

Retained map corrections from UX-011:
- Kharayf: seller-reported Liwa locality, official contact-page link instead of
  an unreliable map result marked permanently closed. This does not establish
  that the business itself is closed.
- A Dose of Happiness: matched Arabic business listing and explicit Bani Yas
  location outside Al Dhafra; exact Google Maps Place ID.
- Existing three other matched map pins stay unchanged. Only use a map link if
  a matched Place ID exists; verify destination and visitor access manually.

No changes to the optimizer, catalogue evidence, QR contract, dependencies,
saved businesses or other page layouts.

Verification: 83 automated tests in the prepared fixture. The final production
build and visual acceptance remain to be performed on the developer's device.
