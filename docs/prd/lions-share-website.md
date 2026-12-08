# PRD: Lion's Share website

Status: active, 2026-12-08. Owner: c0d3ster.
Inputs: [Website design canvas](https://claude.ai/artifact/LwwSmCLdt2zENeM78MJ7XD) (public), [Lion's Share Cost Per Batch](https://claude.ai/artifact/9e8xMjiiuDuimWyGwrUNib) (private; prices and discounts are restated below), formula doc (`lions-share-supplements.md` in the Lion's Share Claude project).

## Design reference

The [design canvas](https://claude.ai/artifact/LwwSmCLdt2zENeM78MJ7XD) is public and is the source of truth for layout, copy and styling. It has three artboards:

| Artboard | Route | Notes |
| --- | --- | --- |
| `Main.dc.html` | `/` | Hero, the four blends, waitlist, story, footer with disclaimer |
| `Research.dc.html` | `/research` | Sourcing standards, then one section per blend with dose, studied range, what the research measured and linked studies |
| `Drive.dc.html` | `/drive` | Blend page layout; Recover, Cognition and Guardian reuse it |

Brand tokens from the canvas:

| Token | Value |
| --- | --- |
| Ivory (background) | `#F6F1E8` |
| Ink (text) | `#1C1814` |
| Orange (accent) | `#C25A10` |
| Dark orange (links, tags) | `#8F400B` |
| Serif (headings) | Fraunces |
| Sans (body) | Inter |
| Mono (doses, labels) | JetBrains Mono |

The logo mark is in the Lion's Share Claude project as `brand/lions-share-logo-mark-final.svg`.

## Summary

lions-share-supplements.com launches as a brand and research site with a waitlist, because the jar labels already point to /research. Selling online waits on two gates this PRD tracks: how the blends get made under 21 CFR 111, and the real cost per jar that choice produces. Once both clear, the site becomes a store with bundles and subscriptions.

## Problem

The labels print lions-share-supplements.com/research and nothing is there yet. The brand's pitch is doses anyone can check, so that page has to exist before a jar reaches anyone. Selling is a separate problem: the blends are hand-mixed today, and supplement cGMP applies at any size, so checkout can't go live until manufacturing is settled.

## Goals

1. /research is live with every blend's doses, studied ranges and citations before labels ship.
2. The waitlist collects emails with the 10% launch offer, so launch day starts with buyers.
3. A manufacturing path (self-manufacture or co-packer) is chosen, with a real per-jar cost.
4. The store sells singles, gold and silver pairs, all four, and subscriptions on the planned discount ladder.

## Non-goals

- Selling in Phase 1. No cart, prices or checkout until the Phase 2 gate passes.
- Reviews or testimonials before real customers exist.
- Naming suppliers or retail ingredient sources anywhere on the site.
- Forge, the stimulant-free pre-workout, which stays deprioritized.

## Users

- **Label readers** who typed or scanned the /research URL and want to check the doses.
- **Waitlist signups**, the first buyers at launch.
- **c0d3ster**, who edits content, mixes batches and fulfills orders.

## Design: Phase 1, brand site

### Pages

Home, Research, one page per blend (Drive, Recover, Cognition, Guardian), Story, FAQ, Contact, Privacy and Terms. The supplement disclaimer sits in every footer. Home, Research and Drive are mocked up on the [design canvas](https://claude.ai/artifact/LwwSmCLdt2zENeM78MJ7XD); the other blend pages reuse the Drive layout.

### Research hub

`/research` is printed on the labels, so it and `/research/<blend>` are permanent URLs. The hub opens with the sourcing and dosing standards. Each blend lists every active with its amount per scoop, the studied range, what the research measured, and links to the papers. Where a dose sits under the studied amount, the row carries a "Supporting" tag with the studied amount and the reason it's included. Field experts (Huberman Lab episodes) appear as a separate "Expert perspective" link under the table, never as a citation.

### Waitlist

An email form on Home and every blend page offers 10% off the first order at launch. Each signup stores the email, consent time and the page it came from, so launch emails can lead with the blend someone looked at. Email goes through Resend.

### Stack

Built on `c0d3ster/nextjs-graphql-template` (Next.js App Router, TypeScript strict, Tailwind), bootstrapped with `database,auth,email,payments` so the store phases need no re-scaffold. Blend content lives in typed data files mirroring the formula doc, so prices and SKUs attach to the same records in Phase 3. The domain is already owned.

## Design: Phase 2, ready to sell

The gate to Phase 3 is a chosen manufacturing path and a real cost per jar. Nothing is sold before both exist.

### Manufacturing

21 CFR 111 applies to anyone who makes, packages, labels or holds a supplement for sale, at any volume. Two paths get compared on cost per jar:

| Path | What it takes | Cost drivers |
| --- | --- | --- |
| Self-manufacture | Written procedures, a master manufacturing record per blend, a batch record per run, identity testing of each dietary ingredient, finished-product specs, FDA facility registration | Testing per lot, insurance, time per batch |
| Contract manufacturer | Formulas handed over as specs; the co-packer holds the cGMP system | Per-unit price, minimum order quantity |

The current scale-and-premix method is close to a master manufacturing record already.

### Labels, claims and cover

Each jar's Supplement Facts panel matches its blend page. Claims stay structure/function ("supports"), with the standard disclaimer on jar and site. Product liability insurance and one regulatory consult happen before the first sale.

### Pricing

Retail per 30-day jar is $60 for Drive and Recover and $100 for Cognition and Guardian. Pairs take 10% off, all four 15%, a subscription another 5%, and the waitlist gets 10% off the first order. Margins by tier are in [Lion's Share Cost Per Batch](https://claude.ai/artifact/9e8xMjiiuDuimWyGwrUNib). Final prices are rechecked against the Phase 2 per-jar cost before Phase 3.

## Design: Phase 3, online store

### Catalog

Seven products: the four single jars, the gold pair (Drive + Recover), the silver pair (Cognition + Guardian) and all four. Each is sold once or as a monthly subscription. Prices and discounts come from Phase 2. The waitlist code applies to the first order only and stacks with bundle and subscription discounts, so the lowest first-order price is 30% off all four on a subscription.

### Checkout and payments

Stripe Checkout for one-time orders and Stripe Billing for subscriptions, inside the Next.js site. Stripe's prohibited list covers [nutraceuticals that are not safe or make harmful claims](https://stripe.com/en-cn/legal/restricted-businesses), so the structure/function claim rule doubles as a payments requirement. Account approval is confirmed before checkout is built. Subscribers can skip, pause or cancel online in no more steps than it took to sign up.

### Fulfillment and traceability

Orders ship in the glass jar with the tamper seal, packed by hand or by the co-packer depending on Phase 2. Every jar carries a lot number that ties back to its batch record, so a complaint or recall can be traced to one batch.

### Tax and shipping

Sales tax is collected where the business has nexus, starting with Virginia, through Stripe Tax. Shipping is US-only at launch with flat rates per order size.

## Design: Phase 4, growth

Reviews come only from verified buyers. Subscribers get a refill reminder before each renewal. Wholesale quotes from Nootropics Depot and the jar supplier move costs toward the 100x column, which is what the bundle and subscription discounts were priced for.

## Milestones

Stacks: `site: M1 -> M2 -> M3 -> M4`, `sell: M5 -> M6 -> M7`, `store: M8 -> M9 -> M10 -> M11`, `growth: M12 -> M13`

### M1: Site scaffold and shared layout

Status: todo
Nav, footer with disclaimer, fonts and colors from the design canvas, deployed to the domain.
Acceptance: lions-share-supplements.com serves the layout over HTTPS and works at phone width.
Depends on: none
Open decision: none

### M2: Research hub

Status: todo
`/research` and `/research/<blend>` built from the blend data files, matching `Research.dc.html`.
Acceptance: every active on each label appears with its dose, studied range and linked citations; Supporting rows show the studied amount; the URL printed on the labels resolves.
Depends on: M1
Open decision: none

### M3: Home and blend pages

Status: todo
Home and the four blend pages from the same data files, matching `Main.dc.html` and `Drive.dc.html`.
Acceptance: every dose on the site matches the formula doc.
Depends on: M1
Open decision: none

### M4: Waitlist

Status: todo
Email form, storage, confirmation email through Resend, launch code reserved per signup.
Acceptance: a signup stores email, consent time and source page, and the confirmation email arrives.
Depends on: M3
Open decision: none

### M5: Manufacturing research spike

Status: todo
A research spike comparing self-manufacture and co-packers on cost per jar, setup cost and minimum orders.
Acceptance: a written comparison with per-jar cost for each blend at 100 and 500 jars.
Depends on: none
Open decision: self-manufacture or co-packer (deferred, decided by this spike)

### M6: Compliance in place

Status: todo
Master and batch records, identity testing, FDA registration, product liability insurance, one regulatory consult.
Acceptance: the first batch under the chosen path has a complete batch record and a lot number on every jar.
Depends on: M5
Open decision: none

### M7: Final pricing

Status: todo
Retail and bundle prices rechecked against the real per-jar cost.
Acceptance: the cost doc shows the real cost and the margin for every tier.
Depends on: M6
Open decision: none

### M8: Catalog and products

Status: todo
Seven products, each one-time and subscription, priced from M7.
Acceptance: every product exists in Stripe test mode at the price shown on its page.
Depends on: M7, M3
Open decision: none

### M9: Checkout

Status: todo
Cart, Stripe Checkout, launch code, Stripe Tax.
Acceptance: a test order for each product completes with the right discount and tax.
Depends on: M8
Open decision: none

### M10: Subscriptions and account

Status: todo
Stripe Billing with a customer portal for skip, pause and cancel.
Acceptance: a test subscriber cancels online in no more steps than signing up took.
Depends on: M9
Open decision: none

### M11: Store launch

Status: todo
Live mode, shipping and returns pages, launch email to the waitlist.
Acceptance: the first real order ships with a lot number and its batch record on file.
Depends on: M10, M6
Open decision: none

### M12: Verified reviews

Status: todo
Reviews limited to customers with a completed order.
Acceptance: only a buyer of a blend can review it.
Depends on: M11
Open decision: none

### M13: Wholesale costs

Status: todo
Wholesale quotes for extracts and jars replace the 100x estimates.
Acceptance: the cost doc's 100x column holds real quotes.
Depends on: M11
Open decision: none

## Open questions

1. Self-manufacture or a co-packer (deferred). Decided by the M5 research spike; owner c0d3ster.
