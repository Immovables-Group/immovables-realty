# Phase 2: design system and motion language

## Colour

| Token | Hex | Use |
| --- | --- | --- |
| `brand-blue` | `#0C3B82` | Royal blue: cashback section, primary links |
| `brand-navy` | `#071A3D` | Deep navy: buttons, headings on light |
| `brand-ink` | `#040F26` | Darkest navy: hero, capital raise, journeys |
| `brand-orange` | `#F47A20` | Primary CTA, accents on light |
| `brand-gold` | `#C9A45C` | Subtle accents, eyebrows, italic highlights on dark |
| `brand-ivory` | `#F7F4EE` | Warm light background for opportunities and discovery |

The page alternates dark and light in this order: ink (01–02) → ivory (03) → royal blue (04) → ivory (05) → white (06) → ink (07). The opportunities section fades from ink to ivory as it arrives, so the investment story and the property story feel continuous.

## Typography

- Display: Cormorant Garamond 500/600 (`font-display`, `.ir-display`), lining numerals for figures.
- Headings and labels: Montserrat. Body: Poppins.
- All three are now self-hosted through `@fontsource` (no render-blocking Google Fonts request, no layout shift). Allura still loads from Google Fonts for the navbar fallback logo.

## Components and utilities

`src/components/experience/` holds one component per experience plus shared pieces: `Eyebrow` (section index), `KineticHeadline` (masked word reveal), `EstateInvestmentSummary` (estate pages). Utilities in `globals.css`: `.ir-container`, `.ir-eyebrow`, `.ir-btn-*`, `.ir-field`, `.ir-grid-bg` (architectural grid detail).

## Motion language (GSAP 3 + ScrollTrigger)

| Pattern | Where | Notes |
| --- | --- | --- |
| Cinematic zoom + parallax | Hero image, floating estate card | Scale 1.18 → 1.04 on load, scrubbed drift on scroll |
| Kinetic typography | Every section headline | Words rise from a mask, `expo.out`, staggered |
| Capital raise storytelling | Use-of-funds bar, target figure | Segments draw in sequence; target counts up once |
| Immersive horizontal showcase | Experience 03 | The only pinned section; desktop only |
| Interactive cashback | Calculator | Purchase and cashback figures tween to new values |
| Section transitions | Experience 03 background | Ink → ivory scrubbed colour change |

Rules: one pinned section only; every timeline is created inside `gsap.matchMedia` and reverted on unmount (`useSectionMotion` in `src/lib/gsap.ts`); initial hidden states apply only when a head script confirms JS is running and `prefers-reduced-motion` is not set. With reduced motion, all content renders in its final state and the showcase becomes a horizontal scroller.
