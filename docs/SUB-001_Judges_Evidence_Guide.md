# SUB-001 — Judge's evidence guide

**Final submission entry point:** see [JUDGES.md](../JUDGES.md). This guide retains the feature walkthrough; [VAL-001](VAL-001_Community_Validation_Evidence.md) contains final anonymized testing results.

**Asl wa Zad | أصل وزاد — Tatweer Edition 2, Community Track**

The problem: visitors may struggle to discover Al Dhafra food businesses, compare recorded prices and reconnect after a visit. Asl wa Zad is an independent prototype, not a marketplace or a verified producer registry.

## Try it in approximately three minutes

1. [Open the application](https://asl-wa-zad.vercel.app/). Search for honey, dates or a business, then select **Show products**. Open the seller's original listing. Try saving a seller and reopening it from Saved.
2. Open a product's details. Check the recorded price, pack size, availability and plain-language origin explanation. Open the source notes for the record ID and source links. [About our sources](https://asl-wa-zad.vercel.app/#evidence) explains what is known and uncertain.
3. Open **Plan a basket**, choose products and quantities and enter a product budget. A real result is a merchandise estimate, not a purchase quote. Confirm current price, stock and all final charges directly with the seller.
4. Open **Simulation**. Use four dates, AED 200 budget, AED 30 maximum extra for local options and 200 g minimum pack size. With the fictional dataset, the best-price plan is AED 140 and the local-support plan is AED 170. The extra AED 30 changes fictional eligible units from 0/4 to 4/4. This is a reproducible illustrative scenario, not actual producer revenue.
5. Expand **How we found your basket**. The numbers vary by requirements: complete combinations checked, paths eliminated by safe budget/stock bounds, and whether search finished. Technical details identify the dataset version and branch-and-bound method. A complete search applies only to the configured data and requirements, not the entire market.

## Evidence mapped to the latest judging rubric

| Criterion | Points | Evidence in this repository |
|---|---:|---|
| Working MVP | 30 | [Live application](https://asl-wa-zad.vercel.app/), [Milestone 3 recording](https://youtu.be/lRVEAGjX5L4), [technical design](ALG-001_Optimization_Design.md), [tests](../tests), [latest CI runs](https://github.com/ahlamsadia86-bit/asl-wa-zad/actions). The final recording and latest production verification should be added after testing. |
| Problem and fit | 20 | [README problem and solution](../README.md#1-the-problem), [26-record research register](FE-003_Final_Research_Evidence_Register.md), [original reviewed dataset](../src/data/catalogue.review.public.json), user feedback summary below. |
| Evidence from real users | 20 | [Earlier anonymized participant results](../README.md#participant-validation-and-iterative-development), [focused follow-up](../README.md#focused-follow-up-validation), feedback-driven changes below. Three UT-005 responses collected: see [VAL-001](VAL-001_Community_Validation_Evidence.md). |
| Novelty | 15 | [Final novelty and competitor differentiation](CA-003_Final_Novelty_and_Differentiation.md), [technical design](ALG-001_Optimization_Design.md). This is an application of established optimization methods, not an invention of the algorithm itself. |
| Feasibility and impact | 15 | [README sustainability](../README.md#11-sustainability) and [limitations](../README.md#12-current-limitations). Proposed benefits are not measured economic outcomes. |
| Optional partnership | Up to 10 | No formal partnership confirmed. Business feedback is not presented as partnership approval. |

## What was learned from real users

The earlier README records four external initial participants (developer pilot excluded) and one returning follow-up. These were not a controlled before/after comparison of the final build.

- 3 of 4 initial participants independently generated the requested authentic basket; 3 of 4 opened the seller site; 2 of 4 reported discovering a new regional business (one unsure, one no).
- Mean reported ease of use was 3.25/5. A participant confused the product subtotal with the final cost, and some tasks needed assistance.
- One returning participant later reported completing follow-up tasks independently, with easier navigation and clearer controls; ease-of-use rating remained 4/5.
- A business account subsequently indicated that the listing was acceptable but the site was complicated. This is qualitative outreach feedback, not a formal partnership or a completed usability study. The private conversation is not published here.

| Finding or uncertainty | Implemented candidate revision | Status of evidence |
|---|---|---|
| Earlier usability difficulties and business feedback about complexity | Search-first catalogue, fewer competing actions, clearer navigation and mobile layouts | 3/3 final testers reported independently finding products and saved businesses; some mobile difficulty remains |
| Confusion about the final payable total | Real basket uses merchandise-only estimates; no unsupported delivery feature | Implementation and regression checks; real charges remain unknown |
| Uncertain product origin and producer status | Plain-language source notes, full research register, explicit simulation separation | Based on dated records; no independent producer eligibility confirmed |
| Uncertain physical business locations | Seller links labelled according to available location evidence; no unsupported directions | Location presentation, not confirmation of visiting access |

Report any later participant responses separately with date, tested revision, actual task outcomes, feedback and resulting changes. Do not count returning participants as new people or report unmeasured improvements.

## Claims and limitations

- 26 researched records; 14 browsable, 13 usable priced basket candidates; 12 not browsable. No confirmed independent local producer eligibility or real final purchase totals.
- Simulation outcomes use fictional products, stock and eligibility, and demonstrate the solver only.
- No actual purchases, verified sales, economic uplift, or formal partnership claimed.
- The pre-submission baseline passed 117 tests and Vercel reported success. See [JUDGES.md](../JUDGES.md) for final submission links; historical recordings and CI remain labelled as earlier evidence.
