# UX-014 — Full-screen brand entrance

The user requested a full-screen, modern branded opening animation instead of
a small header-mark effect. The entrance uses the existing palm-and-basket mark,
deep green background, and bilingual brand wordmark. It plays once upon initial
React rendering, with a brief 380 ms logo rise and an 850 ms total exit.
The storefront is mounted immediately underneath; the entrance is decorative
and visually obscures the page briefly, but does not gate rendering or use a
fake loading timer. It has no focusable elements and pointer-events: none.
If a user focuses a control, it immediately hides.

Reduced-motion users receive no entrance. No external animation package is
required: native CSS transform / opacity animations are used to minimize changes
before submission. This is a targeted accessibility design, not a certification.
Sources: https://www.w3.org/WAI/WCAG22/Techniques/css/C39 and
https://web.dev/articles/animations-and-performance/

No catalogue, optimizer, card layout, localization or map data changes.
Test: reload the page; confirm the intro fades out once, keyboard focus can
dismiss it, reduced-motion mode skips it, English and Arabic look correct,
and navigation does not replay it. Run npm test and npm run build.
