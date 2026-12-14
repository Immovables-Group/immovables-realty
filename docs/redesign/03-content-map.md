# Content map: where homepage content moved

Nothing was deleted from the site's routes. This table covers the homepage only.

| Old homepage section | New location |
| --- | --- |
| Desktop `Hero` and `MobileHero` | Replaced by one responsive Experience 01 (`ExperienceHero`). Positioning line kept verbatim. Old components remain in `src/components` but are no longer used on the homepage. Unverified hero stats (500+ sold, 1000+ clients, 10+ years) are not shown until confirmed. |
| US$3,000,000 capital raise banner | Experience 02 (`CapitalRaise`), now with use of funds, thesis, structures, eligibility, protections, exits, risks and documents taken from `/investment-opportunity`. Full page unchanged at `/investment-opportunity`. |
| Featured estates (`FeaturedEstates`) | Experience 03 (`OpportunityShowcase`) with 2026 prices, payment terms and documents. Each estate page gained an investment summary block. |
| 5% Premium Cashback section and flyer lightbox | Experience 04 (`CashbackExperience`) with calculator. Flyers stay in `/public/images`. "Start earning" CTA now goes to the Buy journey. |
| Explore Our Services (Investment Properties, Why Choose Us, About Us, Get In Touch) | Experience 05 service rail. Why Us and About stay in the main navigation and footer; Get In Touch is Experience 07. |
| Featured Properties grid + `MobilePropertyCards` | Experience 05 (`PropertyDiscovery`): search, category filters, favourites, compare. Links now use each property's real id or Sanity slug (fixes broken `/properties/{index}` links). Position-based "HOT DEAL / NEW LISTING" badges removed. |
| Investment Insights heading + Read Our Blog button | Experience 06 (`MarketIntelligence`) with three featured articles and an "All insights" link. All `/blog/[id]` routes unchanged. |
| Testimonials + stats | Experience 06. Hidden until genuine testimonials are confirmed (`NEXT_PUBLIC_SHOW_TESTIMONIALS=true`). The `Testimonials` component is unchanged for reuse. |
| Footer, WhatsApp button, mobile FAB, mobile bottom nav, announcement banner | Kept. The announcement banner now sits in the page flow instead of covering the navigation. |
| Pull-to-refresh wrapper | Removed from the homepage: it only re-rendered the page after a fake one-second delay. |

## Placeholders to fill (src/data/verified.ts)

- `CAPITAL_RAISE.raisedUsd`, `milestones`, `riskDisclosure`
- `CASHBACK.calculationBasis`, `paymentConditions`, `paymentTiming`, `termsHref`

While these are `null`, the UI says "Confirmed by our team on request" or "Shared with qualified investors" and never shows a progress bar.
