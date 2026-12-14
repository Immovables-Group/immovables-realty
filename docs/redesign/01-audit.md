# Phase 1 audit: Immovables Realty website

Audit date: 14 December 2026. Branch audited: `claude/immovables-realty-website-01D2EPw82rnhELomr9ifac61` at `39a5ae0`.
No code was changed during this phase.

## 1. Stack and architecture

| Area | What exists |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 3 |
| Motion | Framer Motion 12 (used in almost every component). GSAP is not installed. |
| CMS | Sanity (project `ih6y25kt`, dataset `production`), embedded Studio at `/studio`. Every fetch falls back to hard-coded data in `src/data/*` and `sanity/lib/sanity-data.ts`. Homepage revalidates every 60 s. |
| Fonts | Montserrat, Poppins, Allura from Google Fonts `<link>` (render-blocking, not `next/font`) |
| Analytics | GA4 via `GoogleAnalytics.tsx`, active only when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set. No custom events. |
| Email | `@emailjs/browser` is installed and documented in `EMAILJS_SETUP.md`, but **no component calls it**. |
| Lead capture | Every form (Contact, Schedule Inspection) builds a WhatsApp message and opens `wa.me/2348132833083`. Investment and Downloads CTAs also go to WhatsApp. |
| CRM | None found in code. |
| SEO | Root metadata + per-page metadata, JSON-LD (`StructuredData.tsx`), `robots.txt`, web manifest. |

## 2. Routes (all retained, URLs unchanged)

| Route | Content | Data source |
| --- | --- | --- |
| `/` | Homepage (see section 3) | Sanity estates, testimonials, properties + fallbacks |
| `/about`, `/why-us` | Company story, stats, values | Hard-coded |
| `/properties` | Listing with search, type/status/price filters | Sanity + `src/data/properties.ts` |
| `/properties/[id]` | Property detail with gallery, map, WhatsApp | Sanity slug, fallback by numeric id |
| `/prime-haven-estate`, `/wura-garden-estate` | Estate pages (flyer image, overview, plot sizes, features, why invest) | Sanity estate + fallback |
| `/investment-opportunity` | US$3M capital raise: thesis, use of funds, return framework, exits, protections, investor types | Hard-coded |
| `/downloads` | Prospectus and product knowledge PDFs (gated through WhatsApp request) | `public/resources/*.pdf` |
| `/partner` | Realtor partnership + commission structure | Hard-coded + flyer image |
| `/gallery` | Image gallery | Sanity gallery + fallback |
| `/blog`, `/blog/[id]` | 11 articles | Sanity + `src/data/blogPosts.ts` |
| `/contact`, `/schedule-inspection` | Forms (WhatsApp hand-off) | n/a |
| `/flexible-financing`, `/portfolio-management`, `/expert-advisory`, `/market-analytics` | Service pages | Hard-coded |
| `/privacy-policy`, `/terms-of-service`, `/refund-policy`, `/website-disclaimer` | Legal | Hard-coded |
| `/studio` | Sanity Studio | n/a |

## 3. Homepage sections today

| # | Section | Component | Plan |
| --- | --- | --- | --- |
| 1 | Announcement banner (public notice) | `AnnouncementBanner` | Retain |
| 2 | Desktop hero + separate mobile hero | `Hero`, `MobileHero` | Redesign into one responsive cinematic hero (Experience 01) |
| 3 | US$3,000,000 capital raise banner | inline in `HomePage` | Redesign as Experience 02 with verified figures only |
| 4 | Featured estates (Prime Haven Grove, Wura Garden) | `FeaturedEstates` | Redesign as Experience 03 horizontal showcase; detail stays on estate pages |
| 5 | 5% Premium Cashback programme | inline in `HomePage` | Redesign as Experience 04 with calculator |
| 6 | Explore Our Services (4 link cards) | inline | Consolidate into Experience 05 |
| 7 | Featured Properties (desktop grid + mobile cards) | inline + `MobilePropertyCards` | Consolidate into Experience 05 |
| 8 | Investment Insights (heading + button only, no articles) | inline | Redesign as Experience 06 with 3 real article cards |
| 9 | Testimonials + stats | `Testimonials` | Merge into Experience 06, pending verification (section 5) |
| 10 | Footer, WhatsApp button, mobile FAB, mobile bottom nav, pull-to-refresh | various | Retain (pull-to-refresh removed from homepage: it fakes a reload) |
| new | Invest / Buy / Sell pathways | new | Experience 07 |

## 4. Verified content available in the repository

These facts are taken from existing site code or the company's own flyers in `public/images`, and can be shown.

**Capital raise** (`InvestmentOpportunity.tsx`): US$3,000,000 target. Projects: mountain resort and residential, estate expansion (Prime Haven Grove, Wura Garden), Immovables Farm. Use of funds: Resort & land acquisition $2,000,000; Farm setup & operations $500,000; Construction seed $300,000; Legal & contingency $200,000. Return framework: Option A equity + profit share, Option B revenue share; final structure negotiated per investor. Exit pathways, investor protections and eligible investor types are listed. Documents: Investor Information Memorandum (on request), private partner and board participation prospectus PDF.

**Prime Haven Grove 2026 prices** (`primepriceupdate2026.jpeg`): 300 sqm ₦4,055,000; 600 sqm ₦5,755,000; 900 sqm ₦9,455,000. 40% upfront, balance over 6–12 months, 7–12% interest applies. Documents: Deed of Assignment, Government-approved survey, Receipt + 200 blocks.

**Wura Garden 2026 prices** (`wurapriceupdate2026.jpeg`): 300 sqm ₦3,655,000; 600 sqm ₦4,455,000; 900 sqm ₦7,755,000. 40% upfront, balance over 6–12 months, no hidden charges. Documents: Deed of Assignment, Approved survey, Receipt + 200 blocks.

**5% Premium Cashback** (`5percent.jpeg`, `5percent2.jpeg`, homepage copy): 5% when you buy property worth ₦3M and above; 5% on each referred buyer who buys ₦3M+; redeem as cash, discount on the next purchase, or accumulate towards more land; no limit; open to new and existing customers.

**Property listings**: 12 listings in `src/data/properties.ts` with prices, documents and features (Sanity is the live source).

## 5. Problems found

1. **Unverified statistics conflict across pages.** Properties sold: 500+ (Hero, Why Us) vs 200+ (About). Happy clients: 1000+ (Hero, Why Us) vs 500+ (About, Testimonials, Mobile hero). Years: 10+ vs 15+ (Sanity fallback). Satisfaction 98%. A flyer says "10+ years of experience".
2. **Testimonials look like placeholders.** The six testimonials in code are the same text seeded into Sanity by `scripts/seed-sanity.ts`. Some make performance claims ("appreciated by 15%", "rental income within two months").
3. **Fake urgency on the homepage.** Listing badges "NEW LISTING / HOT DEAL" are assigned by array position, and the badge pulses.
4. **Broken homepage property links when Sanity is live.** Cards link to `/properties/{index+1}` while Sanity detail pages use slugs.
5. **Estate fallback features conflict with the 2026 flyer.** Prime Haven fallback says "Freehold Title" and "40% Deposit + 60% Balance"; the 2026 flyer lists Deed of Assignment, Government-approved survey and 7–12% interest.
6. **Two WhatsApp numbers.** Most CTAs use +234 813 283 3083; the mobile FAB uses +234 802 305 0052.
7. **Two emails.** info@immovablesrealty.com (site) vs immovablesrealty@gmail.com (Sanity fallback settings).
8. **Missing assets referenced by metadata:** `/og-image.jpg`, favicons, `safari-pinned-tab.svg`. Google verification code is a placeholder.
9. **Imagery is almost entirely marketing flyers** with text baked in. There is no clean, text-free architectural photography in the repo, which limits a cinematic hero.
10. Forms only hand off to WhatsApp; nothing is captured if the visitor closes WhatsApp. EmailJS is installed but unused.

## 6. What still needs the company's confirmation

| Needed | Why |
| --- | --- |
| Fundraising progress (amount committed, investors, status) | Brief forbids showing progress unless verified. Shown as "Progress shared with qualified investors on request" until supplied. |
| Capital raise milestones with dates | Timeline shows project phases only, no dates, until supplied. |
| Investment risks and eligibility wording | Placeholder disclosure block links to Website Disclaimer and Terms. |
| Cashback: is 5% calculated on the full price or amount paid; when is it paid; payment conditions; any expiry; written T&Cs | Calculator shows 5% of the qualifying purchase price as "estimated, subject to approved terms". |
| Correct company statistics (sold, clients, years) | Hidden on the new homepage until confirmed. |
| Genuine testimonials | See decision in thread. |
| Which WhatsApp number and email are canonical | Kept as they are. |
| Clean architectural photography or renders without text | Hero uses the cleanest existing renders. |
| CRM in use (if any) and EmailJS keys | Enquiry journeys keep the WhatsApp hand-off and fire GA events. |

## 7. AI assistant evaluation

Feasible later, but not built in this pass. A grounded assistant needs: an approved knowledge base (estate terms, cashback T&Cs, capital raise FAQ), an LLM API key and a server route, a hand-off to a human (WhatsApp) and, ideally, a CRM to log leads. None of these exist yet, and the brief forbids simulating integrations. Recommended next step once the content in section 6 is approved.
