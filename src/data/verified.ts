/**
 * Verified business content for the premium homepage experience.
 *
 * Every value here is copied from content that already existed on the site
 * (component copy) or from the company's own published flyers in
 * /public/images. The `source` fields record where each fact came from.
 *
 * Anything the company has NOT yet confirmed is set to `null` and rendered as
 * "confirmed on request" in the UI. Do not replace a `null` with an estimate:
 * fill it only with figures approved by Immovables Realty.
 */

export const CONTACT = {
  phoneDisplay: "+234 813 283 3083",
  phoneHref: "tel:+2348132833083",
  whatsapp: "2348132833083",
  email: "info@immovablesrealty.com",
  office: "12, Obasanjo Way off Akin Olugbade, Ita Eko, Abeokuta, Ogun State",
  rcNumber: "RC: 7466982",
  hours: "Mon–Sat, 9AM–6PM",
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

/* ------------------------------------------------------------------ */
/* Experience 02 — US$3,000,000 capital raise                          */
/* source: src/components/InvestmentOpportunity.tsx, HomePage.tsx      */
/* ------------------------------------------------------------------ */

export const CAPITAL_RAISE = {
  targetUsd: 3_000_000,
  targetLabel: "US$3,000,000",
  summary:
    "A landmark development combining a mountain resort, residential housing and integrated agriculture in Ogun State — transforming real estate, tourism and local food supply.",
  pillars: [
    {
      key: "resort",
      title: "Mountain Resort & Residential",
      body: "Luxury eco-resort with mountain views and serviced units.",
      tag: "Mixed-use development",
    },
    {
      key: "estates",
      title: "Estate Expansion",
      body: "Prime Haven Grove and Wura Garden estates in Abeokuta.",
      tag: "Strategic land banking",
    },
    {
      key: "farm",
      title: "Immovables Farm",
      body: "Integrated agriculture with farm-to-table operations.",
      tag: "Sustainable food supply",
    },
  ],
  useOfFunds: [
    { label: "Resort & land acquisition", usd: 2_000_000 },
    { label: "Farm setup & operations", usd: 500_000 },
    { label: "Construction seed", usd: 300_000 },
    { label: "Legal & contingency", usd: 200_000 },
  ],
  thesis: [
    {
      title: "The Abeokuta advantage",
      body: "A fast-rising residential and industrial hub in South-West Nigeria, close to Lagos, with growing housing and hospitality demand.",
    },
    {
      title: "Real assets with legal certainty",
      body: "Registered survey and deed of assignment on estate land. Investor funds held through SPV structures backed by physical assets.",
    },
    {
      title: "Cross-sector revenue streams",
      body: "Off-plan unit sales, resort and hospitality income, long-term residential leasing and agricultural supply contracts.",
    },
    {
      title: "Build-and-earn strategy",
      body: "Phased construction to reduce capital risk, with early sales funding the next phases.",
    },
  ],
  structures: [
    {
      name: "Option A — Equity + profit share",
      points: [
        "Preferred equity in special purpose vehicles (SPVs)",
        "Returns paid after a stabilisation period",
        "Profit splits after investor capital recovery",
      ],
    },
    {
      name: "Option B — Revenue share",
      points: [
        "Fixed percentage of distributable cash flows",
        "Returns begin after a stabilisation period",
        "Option to convert to equity later",
      ],
    },
  ],
  structureNote: "Final structure is negotiated individually based on investor type.",
  eligibility: [
    "Diaspora investors seeking secure land-backed investment",
    "Real estate and hospitality investors",
    "Institutions and family offices",
    "Agriculture and impact investors",
    "Corporate partners needing staff housing",
  ],
  protections: [
    "SPV ownership structure",
    "Full land verification available after NDA",
    "Quarterly reporting",
    "Annual audited financials",
    "Investor oversight rights on major decisions",
  ],
  exits: [
    "Off-plan property sales",
    "Rental and hospitality yields",
    "Asset sale to institutional buyers",
    "Long-term REIT consolidation",
    "Full or partial investor buy-back options",
  ],
  documents: [
    {
      title: "Investor Information Memorandum",
      note: "Sent on request after a briefing call",
      href: null as string | null,
    },
    {
      title: "Private Partner & Board Participation Prospectus",
      note: "PDF, available in Downloads",
      href: "/downloads",
    },
  ],
  /**
   * PENDING — not published by the company. Keep `null` until Immovables
   * Realty supplies verified figures. The UI never shows a progress bar
   * while this is null.
   */
  raisedUsd: null as number | null,
  /** PENDING — milestone schedule with dates. */
  milestones: null as { label: string; date: string; status: "done" | "current" | "next" }[] | null,
  /** PENDING — approved risk disclosure wording. */
  riskDisclosure: null as string | null,
};

/* ------------------------------------------------------------------ */
/* Experience 03 — estates                                             */
/* source: public/images/primepriceupdate2026.jpeg,                     */
/*         public/images/wurapriceupdate2026.jpeg                       */
/* ------------------------------------------------------------------ */

export interface VerifiedEstate {
  slug: string;
  /** Slugs this estate may have in Sanity. */
  cmsSlugs: string[];
  href: string;
  name: string;
  shortName: string;
  location: string;
  status: string;
  propertyType: string;
  structure: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  flyer: string;
  priceYear: string;
  prices: { sqm: number; naira: number }[];
  payment: string[];
  documents: string[];
  features: string[];
  accent: "blue" | "gold";
}

export const ESTATES: VerifiedEstate[] = [
  {
    slug: "prime-haven-estate",
    cmsSlugs: ["prime-haven-estate", "prime-haven-grove-estate"],
    href: "/prime-haven-estate",
    name: "Prime Haven Grove Estate",
    shortName: "Prime Haven Grove",
    location: "Abeokuta, Ogun State",
    status: "Plots on sale · 2026 price list",
    propertyType: "Residential estate plots",
    structure: "Outright or instalment land purchase",
    tagline: "Premium living with real rewards, or own prime land.",
    description:
      "Privacy, comfort and steady appreciation in a serene Abeokuta location designed for refined living.",
    image: "/images/experience/prime-gate.jpg",
    imageAlt: "Architectural render of the Prime Haven Grove Estate gatehouse",
    flyer: "/images/primepriceupdate2026.jpeg",
    priceYear: "2026",
    prices: [
      { sqm: 300, naira: 4_055_000 },
      { sqm: 600, naira: 5_755_000 },
      { sqm: 900, naira: 9_455_000 },
    ],
    payment: [
      "Pay 40% upfront",
      "Spread the balance over 6–12 months",
      "7–12% interest applies to instalments",
      "No hidden charges",
    ],
    documents: ["Deed of Assignment", "Government-approved survey", "Receipt + 200 blocks"],
    features: ["Good road network", "Water supply", "Street lights", "Recreational areas", "Secure & serene environment"],
    accent: "blue",
  },
  {
    slug: "wura-garden-estate",
    cmsSlugs: ["wura-garden-estate"],
    href: "/wura-garden-estate",
    name: "Wura Garden Estate",
    shortName: "Wura Garden",
    location: "Abeokuta, Ogun State",
    status: "Plots on sale · 2026 price list",
    propertyType: "Residential estate plots",
    structure: "Outright or instalment land purchase",
    tagline: "Where affordability meets real growth.",
    description:
      "A secure and well-planned estate in Abeokuta, suited to both living and long-term investment.",
    image: "/images/experience/wura-home.jpg",
    imageAlt: "Architectural render of a home at Wura Garden Estate",
    flyer: "/images/wurapriceupdate2026.jpeg",
    priceYear: "2026",
    prices: [
      { sqm: 300, naira: 3_655_000 },
      { sqm: 600, naira: 4_455_000 },
      { sqm: 900, naira: 7_755_000 },
    ],
    payment: ["Pay 40% upfront", "Spread the balance over 6–12 months", "No hidden charges"],
    documents: ["Deed of Assignment", "Approved survey", "Receipt + 200 blocks"],
    features: ["Good road access & drainage", "Water", "Street lights", "Ample playground", "Recreational areas"],
    accent: "gold",
  },
];

/* ------------------------------------------------------------------ */
/* Experience 04 — 5% Premium Cashback                                 */
/* source: public/images/5percent.jpeg, 5percent2.jpeg, HomePage.tsx   */
/* ------------------------------------------------------------------ */

export const CASHBACK = {
  rate: 0.05,
  minimumPurchaseNaira: 3_000_000,
  eligibility: [
    "Open to both new and existing customers",
    "You buy a property worth ₦3,000,000 or more",
    "Or you refer a buyer who buys a property worth ₦3,000,000 or more",
  ],
  qualifyingProperties:
    "Properties sold by Immovables Realty priced at ₦3,000,000 and above, including plots at Prime Haven Grove and Wura Garden.",
  redemption: [
    "Instant cash",
    "Discount on your next purchase",
    "Accumulate towards more land",
  ],
  noLimit: "No limit — each qualifying purchase or referral earns cashback.",
  /** PENDING — whether 5% applies to the full price or amount paid. */
  calculationBasis: null as string | null,
  /** PENDING — payment conditions (e.g. full payment, documentation). */
  paymentConditions: null as string | null,
  /** PENDING — when cashback is paid. */
  paymentTiming: null as string | null,
  /** PENDING — link to written programme terms. */
  termsHref: null as string | null,
};

export const PENDING_LABEL = "Confirmed by our team on request";

export function formatNaira(n: number) {
  return `₦${Math.round(n).toLocaleString("en-NG")}`;
}

export function formatUsd(n: number) {
  return `US$${n.toLocaleString("en-US")}`;
}
