"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowRight, MapPin } from "lucide-react";
import KineticHeadline from "./KineticHeadline";
import { gsap, MOTION_OK, useSectionMotion } from "@/lib/gsap";
import { ESTATES, formatNaira } from "@/data/verified";
import { trackEvent } from "@/lib/analytics";

const featured = ESTATES[0];

/** EXPERIENCE 01 — Discover real estate possibilities */
export default function ExperienceHero() {
  const ref = useRef<HTMLElement>(null);

  useSectionMotion(ref, ({ mm, root }) => {
    mm.add(MOTION_OK, () => {
      const media = root.querySelector("[data-hero-media]");
      const intro = root.querySelectorAll("[data-hero-intro]");
      const card = root.querySelector("[data-hero-card]");

      // Controlled cinematic zoom on load, then a slow parallax drift on scroll.
      gsap.fromTo(media, { scale: 1.18 }, { scale: 1.04, duration: 2.6, ease: "power2.out" });
      gsap.to(media, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.fromTo(
        intro,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.12, delay: 0.7 }
      );
      gsap.fromTo(
        card,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.2, ease: "expo.out", delay: 1.1 }
      );
      gsap.to(card, {
        y: -60,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true },
      });
    });
  });

  const from = Math.min(...featured.prices.map((p) => p.naira));

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-brand-ink text-white md:h-[calc(100svh-12rem)] md:max-h-[860px] md:min-h-[620px]"
    >
      <div data-hero-media className="absolute inset-0 -z-20 origin-center will-change-transform">
        <Image
          src={featured.image}
          alt={featured.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[60%_center]"
        />
      </div>
      {/* Cinematic grading: navy wash, bottom fade, subtle architectural grid */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-ink via-brand-ink/80 to-brand-ink/20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-ink via-transparent to-brand-ink/40" />
      <div className="ir-grid-bg absolute inset-0 -z-10 opacity-60" />

      <div className="ir-container relative grid w-full gap-10 pb-12 pt-20 md:pb-14 md:pt-16 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p data-hero-intro className="ir-intro ir-eyebrow mb-6 text-brand-gold">
            Immovables Realty · Ogun State
          </p>
          <KineticHeadline
            as="h1"
            id="hero-title"
            immediate
            delay={0.2}
            text="Smart Real Estate Solutions: Invest, Buy, or Sell with Confidence."
            accent={["Invest", "Buy", "Sell"]}
            className="ir-display text-[2.6rem] sm:text-6xl lg:text-[4.6rem]"
          />
          <p data-hero-intro className="ir-intro mt-7 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
            Investment opportunities, property acquisition and sales, and real estate advisory — from a
            team rooted in Abeokuta and Ogun State.
          </p>
          <div data-hero-intro className="ir-intro mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#invest"
              className="ir-btn-primary"
              onClick={() => trackEvent("hero_cta", { cta: "investment" })}
            >
              Explore Investment Opportunities
              <ArrowDownRight size={18} />
            </a>
            <a
              href="#discover"
              className="ir-btn-ghost"
              onClick={() => trackEvent("hero_cta", { cta: "properties" })}
            >
              Discover Properties
              <ArrowRight size={18} />
            </a>
          </div>
        </div>

        {/* Floating property information */}
        <a
          href={featured.href}
          data-hero-card
          className="ir-intro group block rounded-2xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur-md transition hover:border-brand-gold/60 lg:col-span-4 lg:mb-4"
        >
          <p className="font-montserrat text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">
            Featured estate
          </p>
          <p className="mt-3 font-display text-3xl leading-tight">{featured.name}</p>
          <p className="mt-2 flex items-center gap-2 text-sm text-white/70">
            <MapPin size={14} /> {featured.location}
          </p>
          <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-5 text-xs text-white/60">
            {featured.prices.map((p) => (
              <div key={p.sqm}>
                <p>{p.sqm} sqm</p>
                <p className="mt-1 font-montserrat text-sm font-semibold text-white">
                  {formatNaira(p.naira)}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-5 flex items-center justify-between text-xs text-white/60">
            <span>
              {featured.priceYear} price list · from {formatNaira(from)}
            </span>
            <ArrowRight size={16} className="text-brand-gold transition group-hover:translate-x-1" />
          </p>
        </a>
      </div>
    </section>
  );
}
