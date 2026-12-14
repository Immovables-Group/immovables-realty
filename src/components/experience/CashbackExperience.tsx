"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Info, X } from "lucide-react";
import Eyebrow from "./Eyebrow";
import KineticHeadline from "./KineticHeadline";
import { gsap, MOTION_OK, revealOnScroll, useSectionMotion } from "@/lib/gsap";
import { CASHBACK, ESTATES, PENDING_LABEL, formatNaira } from "@/data/verified";
import { trackEvent } from "@/lib/analytics";

const MAX = 150_000_000;
const STEP = 50_000;

const PRESETS = ESTATES.flatMap((e) =>
  e.prices.map((p) => ({ label: `${e.shortName} · ${p.sqm} sqm`, value: p.naira }))
);

/** Smoothly tweens a displayed number (reduced motion: jumps). */
function useAnimatedNumber(value: number) {
  const [display, setDisplay] = useState(value);
  const obj = useRef({ v: value });
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      obj.current.v = value;
      setDisplay(value);
      return;
    }
    const t = gsap.to(obj.current, {
      v: value,
      duration: 0.7,
      ease: "power3.out",
      onUpdate: () => setDisplay(obj.current.v),
    });
    return () => {
      t.kill();
    };
  }, [value]);
  return display;
}

/** EXPERIENCE 04 — The Immovables Realty advantage (5% Premium Cashback) */
export default function CashbackExperience() {
  const ref = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<"buy" | "refer">("buy");
  const [amount, setAmount] = useState<number>(ESTATES[0].prices[0].naira);
  const inputId = useId();
  const rangeId = useId();

  const qualifies = amount >= CASHBACK.minimumPurchaseNaira;
  const cashback = qualifies ? amount * CASHBACK.rate : 0;
  const shown = useAnimatedNumber(cashback);
  const shownAmount = useAnimatedNumber(amount);
  const tracked = useRef(false);

  useSectionMotion(ref, ({ mm, root }) => {
    mm.add(MOTION_OK, () => revealOnScroll(root));
  });

  const update = (n: number) => {
    const clean = Number.isFinite(n) ? Math.max(0, Math.min(MAX, Math.round(n))) : 0;
    setAmount(clean);
    if (!tracked.current) {
      tracked.current = true;
      trackEvent("cashback_calculator_used", { mode });
    }
  };

  const pct = Math.min(100, (amount / MAX) * 100);

  return (
    <section
      id="cashback"
      ref={ref}
      aria-labelledby="cashback-title"
      className="relative scroll-mt-24 overflow-hidden bg-brand-blue py-24 text-white md:py-32"
    >
      <div className="ir-grid-bg pointer-events-none absolute inset-0 opacity-50" />
      <div className="ir-container relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow index="04" label="The Immovables advantage" />
          <KineticHeadline
            id="cashback-title"
            text="More Value When You Invest in Real Estate."
            accent={["Value"]}
            className="ir-display mt-6 text-4xl sm:text-5xl lg:text-[3.8rem]"
          />
          <p className="ir-reveal mt-6 text-lg leading-relaxed text-white/75">
            The Immovables Realty <strong className="text-white">5% Premium Cashback</strong> programme rewards
            you when you buy, and when you refer someone who buys.
          </p>

          <dl className="mt-10 space-y-6 text-sm">
            <div className="ir-reveal">
              <dt className="font-montserrat text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">Eligibility</dt>
              <dd className="mt-3 space-y-2 text-white/80">
                {CASHBACK.eligibility.map((e) => (
                  <p key={e} className="flex items-start gap-2">
                    <Check size={15} className="mt-0.5 shrink-0 text-brand-gold" /> {e}
                  </p>
                ))}
              </dd>
            </div>
            <div className="ir-reveal">
              <dt className="font-montserrat text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">Qualifying properties</dt>
              <dd className="mt-3 text-white/80">{CASHBACK.qualifyingProperties}</dd>
            </div>
            <div className="ir-reveal">
              <dt className="font-montserrat text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">How you can use it</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {CASHBACK.redemption.map((r) => (
                  <span key={r} className="rounded-full border border-white/25 px-3 py-1 text-white/85">
                    {r}
                  </span>
                ))}
              </dd>
              <dd className="mt-3 text-white/60">{CASHBACK.noLimit}</dd>
            </div>
          </dl>
        </div>

        {/* Interactive calculator */}
        <div className="ir-reveal lg:col-span-7">
          <div className="rounded-[28px] bg-white p-6 text-brand-navy shadow-[0_40px_100px_-40px_rgba(4,15,38,0.8)] sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="font-display text-3xl">Cashback calculator</p>
              <div role="tablist" aria-label="Cashback type" className="inline-flex rounded-full bg-brand-ivory p-1 text-sm">
                {(["buy", "refer"] as const).map((m) => (
                  <button
                    key={m}
                    role="tab"
                    aria-selected={mode === m}
                    onClick={() => setMode(m)}
                    className={`rounded-full px-4 py-2 font-medium transition ${
                      mode === m ? "bg-brand-navy text-white" : "text-gray-600 hover:text-brand-navy"
                    }`}
                  >
                    {m === "buy" ? "I'm buying" : "I'm referring"}
                  </button>
                ))}
              </div>
            </div>

            <label htmlFor={inputId} className="mt-8 block text-sm text-gray-500">
              {mode === "buy" ? "Purchase price of the property" : "Purchase price paid by the buyer you refer"}
            </label>
            <div className="mt-2 flex items-center rounded-2xl border border-gray-200 px-4 focus-within:border-brand-blue focus-within:ring-1 focus-within:ring-brand-blue">
              <span className="font-display text-3xl text-gray-400">₦</span>
              <input
                id={inputId}
                inputMode="numeric"
                value={amount ? amount.toLocaleString("en-NG") : ""}
                onChange={(e) => update(Number(e.target.value.replace(/[^\d]/g, "")))}
                className="w-full bg-transparent px-2 py-4 font-display text-3xl tabular-nums outline-none sm:text-4xl"
                aria-describedby={`${inputId}-hint`}
              />
            </div>
            <label htmlFor={rangeId} className="sr-only">
              Adjust purchase price
            </label>
            <input
              id={rangeId}
              type="range"
              min={0}
              max={MAX}
              step={STEP}
              value={amount}
              onChange={(e) => update(Number(e.target.value))}
              className="mt-6 w-full accent-brand-orange"
              style={{ background: `linear-gradient(90deg,#F47A20 ${pct}%,#E5E7EB ${pct}%)`, height: 4, borderRadius: 4, appearance: "none" }}
            />
            <p id={`${inputId}-hint`} className="mt-2 text-xs text-gray-400">
              Minimum qualifying purchase: {formatNaira(CASHBACK.minimumPurchaseNaira)}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => update(p.value)}
                  className={`rounded-full border px-3 py-1.5 text-xs transition ${
                    amount === p.value ? "border-brand-navy bg-brand-navy text-white" : "border-gray-200 text-gray-600 hover:border-brand-navy"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="mt-10 grid gap-6 rounded-2xl bg-brand-ivory p-6 sm:grid-cols-2" aria-live="polite">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-gray-500">Qualifying purchase</p>
                <p className="mt-2 font-display text-3xl tabular-nums">{formatNaira(shownAmount)}</p>
                <p className={`mt-2 flex items-center gap-1.5 text-sm ${qualifies ? "text-emerald-700" : "text-gray-500"}`}>
                  {qualifies ? <Check size={15} /> : <X size={15} />}
                  {qualifies ? "Meets the ₦3M minimum" : "Below the ₦3M minimum"}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-gray-500">
                  {mode === "buy" ? "Your estimated cashback" : "Your estimated referral cashback"}
                </p>
                <p className="mt-2 font-display text-5xl tabular-nums text-brand-orange">{formatNaira(shown)}</p>
                <p className="mt-2 text-sm text-gray-500">5% × qualifying purchase</p>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 text-xs leading-relaxed text-gray-500">
              <Info size={14} className="mt-0.5 shrink-0" />
              <p>
                Estimate only, based on the published programme: 5% on purchases of ₦3,000,000 and above. The
                calculation basis, payment conditions and payment timing are{" "}
                {CASHBACK.calculationBasis ? "set out below" : PENDING_LABEL.toLowerCase()}, and every cashback is
                subject to the programme&apos;s approved terms.
              </p>
            </div>

            <dl className="mt-6 grid gap-4 border-t border-gray-100 pt-6 text-sm sm:grid-cols-3">
              {[
                ["Calculation basis", CASHBACK.calculationBasis],
                ["Payment conditions", CASHBACK.paymentConditions],
                ["Payment timing", CASHBACK.paymentTiming],
              ].map(([k, v]) => (
                <div key={k as string}>
                  <dt className="text-gray-400">{k}</dt>
                  <dd className="mt-1 text-brand-navy">{v ?? PENDING_LABEL}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#start-buy" className="ir-btn-primary">
                Start with a qualifying property <ArrowRight size={16} />
              </a>
              <Link href={CASHBACK.termsHref ?? "/terms-of-service"} className="ir-btn-outline">
                Terms & conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
