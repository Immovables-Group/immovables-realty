import Link from "next/link";
import { ArrowRight, Calendar, Check, FileCheck2, MessageCircle } from "lucide-react";
import { CASHBACK, ESTATES, formatNaira, whatsappLink } from "@/data/verified";
import type { Estate } from "@/sanity/lib/sanity-data";

/**
 * Structured investment summary for a dedicated estate page.
 * Prices come from the Sanity price list when present, otherwise from the
 * company's published 2026 price flyer (src/data/verified.ts).
 */
export default function EstateInvestmentSummary({ slug, estate }: { slug: string; estate?: Estate | null }) {
  const v = ESTATES.find((e) => e.slug === slug);
  if (!v) return null;
  const cmsRows = estate?.priceList?.filter((p) => p.plotSize && p.price) ?? [];
  const rows = cmsRows.length
    ? cmsRows.map((p) => ({ label: `${p.plotSize} sqm`, price: p.price }))
    : v.prices.map((p) => ({ label: `${p.sqm} sqm`, price: formatNaira(p.naira) }));
  const caption = cmsRows.length ? "Current price list" : `${v.priceYear} price list`;
  const qualifies = v.prices.some((p) => p.naira >= CASHBACK.minimumPurchaseNaira);

  return (
    <section aria-labelledby={`${slug}-summary`} className="relative overflow-hidden bg-brand-ink py-16 text-white md:py-20">
      <div className="ir-grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="ir-container relative grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="ir-eyebrow text-brand-gold">Investment summary</p>
          <h2 id={`${slug}-summary`} className="ir-display mt-5 text-4xl md:text-5xl">
            {v.name}
          </h2>
          <p className="mt-4 text-white/70">{v.tagline}</p>
          <dl className="mt-8 grid grid-cols-2 gap-5 text-sm">
            <div>
              <dt className="text-white/50">Location</dt>
              <dd className="mt-1">{v.location}</dd>
            </div>
            <div>
              <dt className="text-white/50">Status</dt>
              <dd className="mt-1">{v.status}</dd>
            </div>
            <div>
              <dt className="text-white/50">Property type</dt>
              <dd className="mt-1">{v.propertyType}</dd>
            </div>
            <div>
              <dt className="text-white/50">Structure</dt>
              <dd className="mt-1">{v.structure}</dd>
            </div>
          </dl>
          <p className="mt-8 flex items-start gap-2 text-sm text-white/75">
            <FileCheck2 size={16} className="mt-0.5 shrink-0 text-brand-gold" />
            {v.documents.join(" · ")}
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
          <div className="rounded-2xl bg-white p-6 text-brand-navy">
            <p className="text-xs uppercase tracking-[0.16em] text-gray-500">{caption}</p>
            <ul className="mt-3 divide-y divide-brand-navy/10">
              {rows.map((r) => (
                <li key={r.label} className="flex items-baseline justify-between py-3">
                  <span className="text-sm text-gray-600">{r.label}</span>
                  <span className="font-display text-2xl tabular-nums">{r.price}</span>
                </li>
              ))}
            </ul>
            <a href={v.flyer} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-xs text-brand-blue underline underline-offset-4">
              View the official price flyer
            </a>
          </div>
          <div className="flex flex-col rounded-2xl border border-white/15 p-6">
            <p className="text-xs uppercase tracking-[0.16em] text-brand-gold">Payment</p>
            <ul className="mt-3 space-y-2 text-sm text-white/85">
              {v.payment.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <Check size={15} className="mt-0.5 shrink-0 text-brand-orange" /> {p}
                </li>
              ))}
            </ul>
            {qualifies && (
              <p className="mt-5 border-t border-white/10 pt-4 text-sm text-white/70">
                Plots from {formatNaira(CASHBACK.minimumPurchaseNaira)} qualify for the{" "}
                <Link href="/#cashback" className="text-brand-gold underline underline-offset-4">
                  5% Premium Cashback
                </Link>
                , subject to the programme terms.
              </p>
            )}
          </div>
          <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
            <a
              href={whatsappLink(`Hello Immovables Realty, I'd like details on ${v.name} (${caption}).`)}
              target="_blank"
              rel="noopener noreferrer"
              className="ir-btn-primary"
            >
              <MessageCircle size={16} /> Enquire about {v.shortName}
            </a>
            <Link href="/schedule-inspection" className="ir-btn-ghost">
              <Calendar size={16} /> Schedule an inspection
            </Link>
            <Link href="/#start-invest" className="ir-btn-ghost">
              Investor enquiry <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
