"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, FileText, Quote, ScrollText } from "lucide-react";
import Eyebrow from "./Eyebrow";
import KineticHeadline from "./KineticHeadline";
import { MOTION_OK, revealOnScroll, useSectionMotion } from "@/lib/gsap";
import type { BlogPost } from "@/data/blogPosts";
import type { Testimonial } from "@/sanity/lib/sanity-data";
import { CONTACT, ESTATES } from "@/data/verified";

/** Editorial picks for the homepage; falls back to the newest posts if an id is missing. */
const FEATURED_IDS = [
  "freehold-registered-survey-deed-of-assignment",
  "ogun-state-airport-opportunities",
  "top-5-fastest-developing-communities-abeokuta",
];

/**
 * Testimonials come from Sanity (with code fallbacks). The owner chose to keep
 * the existing testimonials; set NEXT_PUBLIC_SHOW_TESTIMONIALS=false to hide them.
 */
const SHOW_TESTIMONIALS = process.env.NEXT_PUBLIC_SHOW_TESTIMONIALS !== "false";

function formatDate(d: string) {
  const date = new Date(d);
  return Number.isNaN(date.getTime()) ? d : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

interface Props {
  posts?: BlogPost[];
  testimonials?: Testimonial[];
}

/** EXPERIENCE 06 — Market intelligence and trust */
export default function MarketIntelligence({ posts = [], testimonials = [] }: Props) {
  const ref = useRef<HTMLElement>(null);
  useSectionMotion(ref, ({ mm, root }) => {
    mm.add(MOTION_OK, () => revealOnScroll(root));
  });

  const picked = FEATURED_IDS.map((id) => posts.find((p) => p.id === id)).filter(Boolean) as BlogPost[];
  const featured = (picked.length === 3 ? picked : [...picked, ...posts.filter((p) => !picked.includes(p))]).slice(0, 3);
  const [lead, ...rest] = featured;

  const evidence = [
    ...ESTATES.map((e) => ({
      icon: FileText,
      title: `${e.shortName} title documents`,
      body: e.documents.join(" · "),
      href: e.href,
    })),
    {
      icon: ScrollText,
      title: "Official price lists",
      body: "Published 2026 price flyers for both estates",
      href: ESTATES[0].flyer,
    },
    {
      icon: BadgeCheck,
      title: "Registered company",
      body: `Immovables Realty · ${CONTACT.rcNumber}`,
      href: "/about",
    },
  ];

  return (
    <section id="insights" ref={ref} aria-labelledby="insights-title" className="relative scroll-mt-24 bg-white py-24 md:py-32">
      <div className="ir-container">
        <div className="flex flex-col gap-8 border-b border-brand-navy/10 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow index="06" label="Market intelligence" tone="light" />
            <KineticHeadline
              id="insights-title"
              text="Informed Decisions. Confident Investments."
              accent={["Confident"]}
              accentClassName="italic text-brand-orange"
              className="ir-display mt-6 max-w-3xl text-4xl text-brand-navy sm:text-5xl lg:text-[4rem]"
            />
          </div>
          <Link href="/blog" className="ir-btn-outline self-start lg:self-auto">
            All insights <ArrowRight size={16} />
          </Link>
        </div>

        {lead && (
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <article className="ir-reveal group relative overflow-hidden rounded-[28px] bg-brand-navy p-8 text-white sm:p-12 lg:col-span-7">
              <div className="ir-grid-bg pointer-events-none absolute inset-0 opacity-60" />
              <div className="relative flex h-full flex-col">
                <p className="text-xs uppercase tracking-[0.2em] text-brand-gold">
                  {lead.category} · {lead.readTime}
                </p>
                <h3 className="mt-6 font-display text-3xl leading-tight sm:text-[2.6rem]">
                  <Link href={`/blog/${lead.id}`} className="after:absolute after:inset-0">
                    {lead.title}
                  </Link>
                </h3>
                <p className="mt-6 max-w-xl text-white/70">{lead.excerpt}</p>
                <p className="mt-auto flex items-center gap-2 pt-10 text-sm text-white/60">
                  {formatDate(lead.date)}
                  <ArrowUpRight size={18} className="ml-auto text-brand-gold transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                </p>
              </div>
            </article>
            <div className="flex flex-col divide-y divide-brand-navy/10 lg:col-span-5">
              {rest.map((p, i) => (
                <article key={p.id} className="ir-reveal group relative py-8 first:pt-0">
                  <p className="font-display text-5xl text-brand-navy/15">0{i + 2}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-brand-blue">
                    {p.category} · {p.readTime}
                  </p>
                  <h3 className="mt-3 font-display text-2xl leading-snug text-brand-navy group-hover:text-brand-blue">
                    <Link href={`/blog/${p.id}`} className="after:absolute after:inset-0">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-3 line-clamp-2 text-sm text-gray-600">{p.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Verified project evidence */}
        <div className="mt-20">
          <h3 className="ir-reveal font-display text-3xl text-brand-navy">Verified project evidence</h3>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {evidence.map((e) => {
              const Icon = e.icon;
              const external = e.href.startsWith("/images/");
              const Comp = external ? "a" : Link;
              return (
                <li key={e.title} className="ir-reveal">
                  <Comp
                    href={e.href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex h-full flex-col rounded-2xl border border-brand-navy/10 p-6 transition hover:border-brand-blue/40 hover:bg-brand-ivory"
                  >
                    <Icon size={20} className="text-brand-blue" />
                    <p className="mt-5 font-montserrat text-sm font-semibold text-brand-navy">{e.title}</p>
                    <p className="mt-1 text-sm text-gray-500">{e.body}</p>
                  </Comp>
                </li>
              );
            })}
          </ul>
        </div>

        {SHOW_TESTIMONIALS && testimonials.length > 0 && (
          <div className="mt-20">
            <h3 className="ir-reveal font-display text-3xl text-brand-navy">What our clients say</h3>
            <div className="ir-no-scrollbar mt-8 flex snap-x gap-6 overflow-x-auto pb-4">
              {testimonials.map((t) => (
                <figure key={t.id} className="w-[85%] shrink-0 snap-start rounded-3xl bg-brand-ivory p-8 sm:w-[420px]">
                  <Quote size={24} className="text-brand-gold" />
                  <blockquote className="mt-4 font-display text-xl leading-snug text-brand-navy">{t.text}</blockquote>
                  <figcaption className="mt-6 text-sm text-gray-500">
                    <span className="font-medium text-brand-navy">{t.name}</span>
                    {t.role && ` · ${t.role}`}
                    {t.location && ` · ${t.location}`}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
