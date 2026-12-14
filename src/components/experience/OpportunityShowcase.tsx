"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, FileCheck2, MapPin, MessageCircle } from "lucide-react";
import Eyebrow from "./Eyebrow";
import KineticHeadline from "./KineticHeadline";
import { gsap, ScrollTrigger, useSectionMotion } from "@/lib/gsap";
import { ESTATES, formatNaira, whatsappLink, type VerifiedEstate } from "@/data/verified";
import type { Estate } from "@/sanity/lib/sanity-data";
import { trackEvent } from "@/lib/analytics";

interface Props {
  /** Live estates from Sanity. Used for CMS price lists and copy when present. */
  estates?: Estate[];
}

type PriceRow = { label: string; price: string };

function priceRows(v: VerifiedEstate, cms?: Estate): { rows: PriceRow[]; caption: string } {
  if (cms?.priceList && cms.priceList.length > 0) {
    return {
      rows: cms.priceList.map((p) => ({ label: `${p.plotSize} sqm`, price: p.price })),
      caption: "Current price list",
    };
  }
  return {
    rows: v.prices.map((p) => ({ label: `${p.sqm} sqm`, price: formatNaira(p.naira) })),
    caption: `${v.priceYear} price list`,
  };
}

function EstatePanel({ v, cms, index }: { v: VerifiedEstate; cms?: Estate; index: number }) {
  const { rows, caption } = priceRows(v, cms);
  const accentText = v.accent === "gold" ? "text-[#9A7430]" : "text-brand-blue";
  const enquiry = `Hello Immovables Realty, I'd like details on ${v.name} (${caption}) and an inspection date.`;

  return (
    <article
      data-panel
      aria-labelledby={`estate-${v.slug}`}
      className="relative flex shrink-0 snap-start flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-40px_rgba(7,26,61,0.45)] lg:h-[min(80vh,720px)] lg:w-[min(84vw,1120px)]"
    >
      <div className="relative h-56 shrink-0 overflow-hidden sm:h-72 lg:h-[36%]">
        <div data-panel-media className="absolute inset-[-4%]">
          <Image src={v.image} alt={v.imageAlt} fill sizes="(min-width:1024px) 84vw, 100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/75 via-brand-ink/10 to-transparent" />
        <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 text-white sm:left-9 sm:right-9">
          <div>
            <p className="font-montserrat text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">{v.status}</p>
            <h3 id={`estate-${v.slug}`} className="mt-2 font-display text-3xl leading-tight sm:text-[2.6rem]">
              {cms?.name || v.name}
            </h3>
          </div>
          <a
            href={v.flyer}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 rounded-full border border-white/40 px-4 py-2 text-xs backdrop-blur transition hover:bg-white/15 sm:inline-block"
          >
            Official price flyer
          </a>
        </div>
      </div>

      <div className="grid flex-1 gap-8 p-6 sm:p-9 lg:grid-cols-2 lg:gap-10 lg:overflow-y-auto">
        <div className="flex flex-col">
          <p className="flex items-center gap-2 text-sm text-gray-500">
            <MapPin size={14} /> {v.location}
          </p>
          <p className="mt-3 text-base leading-relaxed text-gray-600">{v.description}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-gray-400">Property type</dt>
              <dd className="mt-1 text-brand-navy">{v.propertyType}</dd>
            </div>
            <div>
              <dt className="text-gray-400">Structure</dt>
              <dd className="mt-1 text-brand-navy">{v.structure}</dd>
            </div>
          </dl>
          <p className="mt-6 flex items-start gap-2 text-sm text-gray-600">
            <FileCheck2 size={15} className="mt-0.5 shrink-0 text-brand-blue" />
            <span>
              <span className="font-medium text-brand-navy">Documentation: </span>
              {v.documents.join(" · ")}
            </span>
          </p>
          <div className="mt-auto flex flex-col gap-3 pt-7 sm:flex-row">
            <Link href={v.href} className="ir-btn bg-brand-navy text-white hover:bg-brand-blue focus-visible:ring-brand-blue">
              Explore the estate <ArrowRight size={16} />
            </Link>
            <a
              href={whatsappLink(enquiry)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("property_enquiry", { property: v.slug, source: "opportunity_showcase" })}
              className="ir-btn-outline"
            >
              <MessageCircle size={16} /> Enquire
            </a>
          </div>
        </div>

        <div>
          <div className="rounded-2xl bg-brand-ivory p-5">
            <p className={`text-xs uppercase tracking-[0.16em] ${accentText}`}>{caption}</p>
            <ul className="mt-3 divide-y divide-brand-navy/10">
              {rows.map((r) => (
                <li key={r.label} className="flex items-baseline justify-between py-2.5">
                  <span className="text-sm text-gray-600">{r.label}</span>
                  <span className="font-display text-2xl tabular-nums text-brand-navy">{r.price}</span>
                </li>
              ))}
            </ul>
          </div>
          <ul className="mt-5 grid gap-1.5 text-sm text-gray-600 sm:grid-cols-2">
            {v.payment.map((p) => (
              <li key={p} className="flex items-start gap-2">
                <Check size={15} className="mt-0.5 shrink-0 text-brand-orange" /> {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

/** EXPERIENCE 03 — Prime investment opportunities (immersive horizontal showcase) */
export default function OpportunityShowcase({ estates }: Props) {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useSectionMotion(ref, ({ mm, root }) => {
    // Desktop with motion: pin once and travel horizontally through the estates.
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const track = trackRef.current;
      if (!track) return;
      root.dataset.pinned = "true";
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root.querySelector("[data-pin]"),
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      root.querySelectorAll("[data-panel]").forEach((panel) => {
        const media = panel.querySelector("[data-panel-media]");
        gsap.fromTo(
          media,
          { xPercent: -3 },
          {
            xPercent: 3,
            ease: "none",
            scrollTrigger: { trigger: panel, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
          }
        );
      });
      // Section transition: navy fades into ivory as the showcase arrives.
      gsap.fromTo(
        root,
        { backgroundColor: "#040F26" },
        { backgroundColor: "#F7F4EE", ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "top 30%", scrub: true } }
      );
      ScrollTrigger.refresh();
      return () => {
        delete root.dataset.pinned;
      };
    });
  });


  return (
    <section
      ref={ref}
      id="opportunities"
      aria-labelledby="opps-title"
      className="relative scroll-mt-24 overflow-hidden bg-brand-ivory"
    >
      <div data-pin className="ir-no-scrollbar relative py-20 lg:flex lg:snap-x lg:items-center lg:overflow-x-auto lg:py-16 [[data-pinned]_&]:lg:h-screen [[data-pinned]_&]:lg:overflow-visible [[data-pinned]_&]:lg:py-0">
        <div
          ref={trackRef}
          className="flex flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:gap-10 lg:pl-[max(3rem,calc((100vw-1320px)/2+3rem))] lg:pr-[10vw] lg:will-change-transform"
        >
          {/* Intro panel */}
          <div className="shrink-0 lg:w-[min(34vw,440px)]">
            <Eyebrow index="03" label="Opportunities" tone="light" />
            <KineticHeadline
              id="opps-title"
              text="Prime Investment Opportunities."
              accent={["Investment"]}
              accentClassName="italic text-brand-orange"
              className="ir-display mt-6 text-5xl text-brand-navy lg:text-[4.4rem]"
            />
            <p className="mt-6 max-w-md text-base leading-relaxed text-gray-600">
              Two residential estates in Abeokuta with published 2026 prices, instalment plans and documented
              title. Each has its own project page with the full details.
            </p>
            <p className="mt-8 hidden items-center gap-3 text-xs uppercase tracking-[0.2em] text-gray-400 lg:flex">
              <span className="h-px w-10 bg-gray-300" /> Scroll to explore
            </p>
          </div>

          {ESTATES.map((v, i) => (
            <EstatePanel key={v.slug} v={v} cms={(estates || []).find((e) => v.cmsSlugs.includes(e.id))} index={i} />
          ))}

          {/* Closing panel connects to the wider capital raise */}
          <aside className="flex shrink-0 flex-col justify-between rounded-[28px] bg-brand-navy p-9 text-white lg:h-[min(80vh,720px)] lg:w-[min(34vw,420px)]">
            <div>
              <p className="font-montserrat text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">
                Beyond the estates
              </p>
              <p className="mt-4 font-display text-3xl leading-snug">
                The mountain resort and Immovables Farm are part of the US$3M capital raise.
              </p>
            </div>
            <div className="mt-10 flex flex-col gap-3">
              <a href="#invest" className="ir-btn-primary">
                Review the capital raise <ArrowRight size={16} />
              </a>
              <Link href="/properties" className="ir-btn-ghost">
                All listed properties
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
