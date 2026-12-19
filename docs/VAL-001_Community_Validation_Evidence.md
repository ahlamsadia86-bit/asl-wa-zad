# VAL-001 — Community validation evidence

**Project:** Asl wa Zad (أصل وزاد)
**Track:** Tatweer Hackathon Edition 2 — Community
**Evidence snapshot:** 19 December 2026, UAE time
**Working application:** [Asl wa Zad](https://asl-wa-zad.vercel.app/)

This record connects the initial participant testing, qualitative feedback from a regional food business, and the final simplified usability test. It distinguishes completed evidence from planned work and does not claim that different testing instruments provide a controlled before/after experiment.

## 1. Initial user testing (UT-001)

Five initial form responses were received. Four were genuine external testers; the developer's pilot response was excluded. Participants tried product discovery, filtering, basket planning, seller website access, and the fictional comparison.

| Outcome | Observed self-reported result |
|---|---:|
| External participants | 4 |
| Found the bakery independently | 3/4 |
| Completed the product filtering task independently | 2/4 |
| Completed filtering with help | 1/4 |
| Could not complete filtering | 1/4 |
| Generated the requested merchandise basket independently | 3/4 |
| Opened the seller website | 3/4 |
| Completed the fictional comparison independently | 1/4 |
| Completed the fictional comparison with help | 3/4 |
| Discovered a business they did not previously know | 2/4 (one unsure, one no) |
| Would consider using the website again | 3 yes, 1 maybe |
| Mean ease of use | 3.25/5 (n=4) |
| Mean price/purchasing clarity | 4.00/5 (n=4) |
| Mean basket usefulness | 4.25/5 (n=4) |

Three testers independently produced the intended AED 139 recorded merchandise subtotal and recognized that the final purchasing conditions were not established. One generated a different basket and mistook the subtotal for a confirmed purchasing cost.

**What we learned:** The participants valued the budget-planning feature, but the interface needed clearer guidance, navigation and purchasing explanations. Some participants struggled to locate or complete the simulation. These were self-reported tests on an earlier version, not the final production build.

A separate earlier focused follow-up with a returning tester is already documented in the [project README](../README.md#focused-follow-up-validation). It is not a new unique participant and is not pooled into the initial or final simplified round.

## 2. Local business feedback

One business responded to the developer's outreach. The business indicated that its listing was acceptable but considered the page complicated and difficult to use.

**What the response establishes:** A seller reviewed the listing and gave qualitative feedback about the page. It supports the identified usability problem and the decision to simplify the shopping journey.

**What it does not establish:** It does not demonstrate a signed partnership, permission to reproduce third-party assets, independent product-origin verification, verified stock, actual customer purchases, or business willingness to collaborate. The direct private message and identifying information are not included in this public record. No partnership bonus is claimed.

## 3. Feedback-to-improvement traceability

| Evidence | Revision implemented | Verification / remaining limitation |
|---|---|---|
| Navigation and discovery required assistance | Search-first catalogue; only show results after the user requests them; clearer navigation and filters | [UX-004](UX-004_Simplified_Shopping.md), [UX-005](UX-005_Search_First_and_Merchandise_Estimates.md). Final testing reported 3/3 independent product discovery; see section 4. |
| Business reported a complicated page; participant requested clearer design | Cleaner catalogue cards, consistent layout, responsive spacing, plain-language details and simplified actions | [UX-007](UX-007_Visual_Catalogue_Polish.md), [UX-008](UX-008_Plain_Language_and_Layout.md), [UX-009](UX-009_Responsive_Spacing.md) |
| Some users confused the merchandise subtotal with final payable cost | Recorded product-price estimates only, no unconfirmed delivery charges, clear seller confirmation caveat | [UX-005](UX-005_Search_First_and_Merchandise_Estimates.md) |
| Simulation was difficult to locate and interpret | Separate fictional simulation with clear labels and comparison results | [README](../README.md), [UX-015](UX-015_Final_Evidence_Clarity.md) |
| Need to reconnect with a seller after a visit | Save business, share link and QR code; show location links only where supported by available evidence | [UX-010](UX-010_Location_Dialog_and_Code_Review.md), [UX-012](UX-012_Location_Only_Final.md) |
| Need to explain source uncertainty without technical jargon | Plain-language source information and transparent calculation notes, linked to dated research records | [UX-015](UX-015_Final_Evidence_Clarity.md), [research register](FE-003_Final_Research_Evidence_Register.md) |

The revisions are implemented changes, not a claim of measured improvement. The final-round responses provide additional self-reported usability evidence; they are not a controlled comparison.

## 4. Final simplified usability testing (UT-005)

**Collection:** 19 December 2026 — three consenting adult responses eligible for public anonymous statistics, each with a distinct anonymous code. Two reported testing the website before; one reported being a first-time tester.
**Instrument:** [Simplified testing protocol](UT-005_Simplified_Usability_Test_Protocol.md). Participants were directed to the production URL; their exact browser revision was not recorded. Self-reported, not independently observed.

| Task | Independent | With help | Could not do | Not tried |
|---|---:|---:|---:|---:|
| Find products | 3 | 0 | 0 | 0 |
| Check a product and open seller website | 2 | 1 | 0 | 0 |
| Find a saved business again | 3 | 0 | 0 | 0 |
| Share/reopen a business link (QR optional) | 1 | 1 | 0 | 1 |
| Plan a real basket | 3 | 0 | 0 | 0 |
| Try the fictional simulation | 2 | 1 | 0 | 0 |
| **Total task responses (not people)** | **14** | **3** | **0** | **1** |

| Rating (mean of three responses) | Score / 5 |
|---|---:|
| Ease of use | 4.33 |
| Price clarity | 4.67 |
| Clarity of origin information | 4.33 |
| Basket usefulness | 4.67 |
| Ease of finding saved business | 4.67 |

- Three of three reported discovering a business they did not previously know.
- Two said they would use the application again; one said maybe.
- Two provided the expected recorded basket estimate of AED 139; the third left the optional amount blank.
- **Remaining comprehension issue:** All three selected "Yes" when asked whether the real basket shows exactly how much they will pay. The correct response is "No": current prices, stock and final purchasing charges are unconfirmed. Thus positive price-clarity ratings do not establish correct understanding.
- Qualitative feedback: one participant reported some difficulty interacting with the mobile interface, despite otherwise positive feedback.

**Action taken from findings:** strengthen the customer-facing distinction between a recorded estimate and a final amount, use text-labelled informational and caution styling for source/availability status, and improve mobile readability of verification details. The proposed presentation correction is separate from the tested version; no post-correction participant results are claimed. Share/reopen and simulation still merit further testing.

The four initial and three final responses are seven test-round entries, not seven unique people. The earlier focused follow-up and intervening longer questionnaire are retained separately and not pooled. Do not claim an improvement effect from comparing these small, differently worded instruments.

## 5. Judging rubric alignment

| Criterion | Evidence in this record |
|---|---|
| Evidence from real users (20 points) | Actual four external initial testers, one qualitative seller response, specific findings and resulting revisions; three final UT-005 responses with task outcomes, ratings, and remaining issues |
| Working MVP (30 points) | Actual participant reports of finding products, generating recorded-price baskets and reaching seller sites; live demonstration and automated tests are separate technical evidence |
| Problem and fit (20 points) | Practical discovery, budget-awareness and seller-reconnection challenges in the regional food context |
| Feasibility and impact (15 points) | Early reported usefulness and future-use intentions; not proof of transactions or measured economic impact |
| Optional partnership | No confirmed partnership claimed |

## 6. Evidence handling and limitations

- [Anonymized aggregate data](evidence/VAL-001_Anonymized_Aggregates.csv) records the initial results and business-response count. It also records the final-round response counts, tasks, ratings and comprehension outcome.
- Initial evidence is reported at aggregate level only, in keeping with the earlier anonymized README. The private form responses and screen recordings are not included in this public repository.
- Final testing is voluntary, adult-only and anonymous. Public-use permission is recorded in the new questionnaire. Raw responses, test codes, timestamps, personal details, contact information and private business messages are not published.
- The sample is small and nonrepresentative. Testers self-reported their actions; no independently observed conversion, transactions, measured sales uplift or verified producer eligibility is established.
- Separate actual participant counts from targets and distinct participants from repeat responses. Report any later results with the collection date, production build where known, exact denominators and limitations.
