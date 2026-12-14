"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, FileText, Lock, MessageCircle } from "lucide-react";
import Eyebrow from "./Eyebrow";
import KineticHeadline from "./KineticHeadline";
import { gsap, MOTION_OK, revealOnScroll, useSectionMotion } from "@/lib/gsap";
import { CAPITAL_RAISE, formatUsd, whatsappLink } from "@/data/verified";
import { trackEvent } from "@/lib/analytics";

const SEGMENT_TONES = ["bg-brand-gold", "bg-brand-orange", "bg-[#5B8BD9]", "bg-white/70"];
const DOT_TONES = ["bg-brand-gold", "bg-brand-orange", "bg-[#5B8BD9]", "bg-white/70"];

function Disclosure({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-t border-white/10">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-6 py-5 text-left font-montserrat text-sm font-semibold tracking-wide text-white hover:text-brand-gold"
      >
        {title}
        <ChevronDown size={18} className={`shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div className={`grid transition-[grid-template-rows] duration-500 ease-cinematic ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="pb-6 text-sm leading-relaxed text-white/70">{children}</div>
        </div>
      </div>
    </div>
  );
}

/** EXPERIENCE 02 — The investment proposition */
export default function CapitalRaise() {
  const ref = useRef<HTMLElement>(null);
  const total = CAPITAL_RAISE.useOfFunds.reduce((s, f) => s + f.usd, 0);

  useSectionMotion(ref, ({ mm, root }) => {
    mm.add(MOTION_OK, () => {
      revealOnScroll(root);
      // Capital raise storytelling: the allocation bar is drawn segment by segment.
      const segs = root.querySelectorAll("[data-seg]");
      gsap.fromTo(
        segs,
        { scaleX: 0 },
        {
          scaleX: 1,
          transformOrigin: "left center",
          duration: 1.1,
          ease: "power3.inOut",
          stagger: 0.25,
          scrollTrigger: { trigger: root.querySelector("[data-allocation]"), start: "top 80%", once: true },
        }
      );
      // Target figure counts up once.
      const target = root.querySelector<HTMLElement>("[data-target]");
      if (target) {
        const obj = { v: 0 };
        gsap.to(obj, {
          v: CAPITAL_RAISE.targetUsd,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: target, start: "top 85%", once: true },
          onUpdate: () => {
            target.textContent = formatUsd(Math.round(obj.v / 1000) * 1000);
          },
          onComplete: () => {
            target.textContent = CAPITAL_RAISE.targetLabel;
          },
        });
      }
    });
  });

  const imMessage =
    "Hello Immovables Realty, I'm interested in the US$3M investment opportunity. Please send the Investor Information Memorandum and schedule a briefing call.";

  return (
    <section
      id="invest"
      ref={ref}
      aria-labelledby="invest-title"
      className="relative scroll-mt-24 overflow-hidden bg-brand-ink py-24 text-white md:py-32"
    >
      <div className="ir-grid-bg pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -right-40 top-20 h-[520px] w-[520px] rounded-full border border-brand-gold/15" />
      <div className="pointer-events-none absolute -right-20 top-40 h-[360px] w-[360px] rounded-full border border-brand-gold/10" />

      <div className="ir-container relative">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow index="02" label="Investment proposition" />
            <KineticHeadline
              id="invest-title"
              text="Building the Future Through Strategic Real Estate Investment."
              accent={["Strategic"]}
              className="ir-display mt-6 text-4xl sm:text-5xl lg:text-[4.2rem]"
            />
            <p className="ir-reveal mt-8 max-w-2xl text-lg leading-relaxed text-white/70">
              {CAPITAL_RAISE.summary}
            </p>
          </div>

          <div className="ir-reveal flex flex-col justify-end lg:col-span-5">
            <div className="rounded-2xl border border-brand-gold/30 bg-white/[0.04] p-7 backdrop-blur">
              <p className="font-montserrat text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">
                Capital raise objective
              </p>
              <p data-target className="mt-3 font-display text-5xl tabular-nums md:text-6xl">
                {CAPITAL_RAISE.targetLabel}
              </p>
              <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 text-sm">
                <div>
                  <dt className="text-white/50">Raise status</dt>
                  <dd className="mt-1 text-white/90">
                    {CAPITAL_RAISE.raisedUsd !== null ? formatUsd(CAPITAL_RAISE.raisedUsd) + " committed" : "Shared with qualified investors"}
                  </dd>
                </div>
                <div>
                  <dt className="text-white/50">Structure</dt>
                  <dd className="mt-1 text-white/90">SPV equity or revenue share</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Three projects the raise supports */}
        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
          {CAPITAL_RAISE.pillars.map((p, i) => (
            <div key={p.key} className="ir-reveal bg-brand-ink p-8">
              <p className="font-display text-5xl text-white/20">0{i + 1}</p>
              <h3 className="mt-6 font-montserrat text-lg font-semibold">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">{p.body}</p>
              <p className="mt-6 text-xs uppercase tracking-[0.18em] text-brand-gold">{p.tag}</p>
            </div>
          ))}
        </div>

        {/* Use of funds visualisation */}
        <div data-allocation className="mt-20 grid gap-10 lg:grid-cols-12">
          <div className="ir-reveal lg:col-span-4">
            <h3 className="font-display text-3xl md:text-4xl">Use of funds</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              How the {CAPITAL_RAISE.targetLabel} is allocated, as published in the investment opportunity.
            </p>
          </div>
          <div className="lg:col-span-8">
            <div className="flex h-4 w-full overflow-hidden rounded-full bg-white/5" role="img" aria-label="Use of funds allocation bar">
              {CAPITAL_RAISE.useOfFunds.map((f, i) => (
                <div
                  key={f.label}
                  data-seg
                  className={`h-full ${SEGMENT_TONES[i]} ${i > 0 ? "border-l-2 border-brand-ink" : ""}`}
                  style={{ width: `${(f.usd / total) * 100}%` }}
                />
              ))}
            </div>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {CAPITAL_RAISE.useOfFunds.map((f, i) => (
                <li key={f.label} className="ir-reveal flex items-start gap-4 border-t border-white/10 pt-4">
                  <span className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${DOT_TONES[i]}`} />
                  <div className="flex-1">
                    <p className="text-sm text-white/70">{f.label}</p>
                    <p className="mt-1 flex items-baseline justify-between gap-4">
                      <span className="font-display text-3xl tabular-nums">{formatUsd(f.usd)}</span>
                      <span className="text-xs tabular-nums text-white/50">{((f.usd / total) * 100).toFixed(1)}%</span>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Thesis */}
        <div className="mt-24 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {CAPITAL_RAISE.thesis.map((t) => (
            <div key={t.title} className="ir-reveal">
              <div className="mb-5 h-px w-12 bg-brand-gold" />
              <h4 className="font-montserrat text-base font-semibold">{t.title}</h4>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{t.body}</p>
            </div>
          ))}
        </div>

        {/* Milestones, documents, terms */}
        <div className="mt-24 grid gap-12 lg:grid-cols-12">
          <div className="ir-reveal lg:col-span-5">
            <h3 className="font-display text-3xl md:text-4xl">Milestones & documentation</h3>
            {CAPITAL_RAISE.milestones ? (
              <ol className="mt-8 space-y-5">
                {CAPITAL_RAISE.milestones.map((m) => (
                  <li key={m.label} className="flex gap-4 text-sm">
                    <span className="w-24 shrink-0 text-white/50">{m.date}</span>
                    <span>{m.label}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-6 flex items-start gap-3 rounded-xl border border-dashed border-white/20 p-5 text-sm text-white/60">
                <Lock size={16} className="mt-0.5 shrink-0 text-brand-gold" />
                The project milestone schedule and current raise status are shared with qualified investors in the
                Investor Information Memorandum.
              </p>
            )}
            <ul className="mt-8 space-y-3">
              {CAPITAL_RAISE.documents.map((d) =>
                d.href ? (
                  <li key={d.title}>
                    <Link
                      href={d.href}
                      className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 p-4 transition hover:border-brand-gold/60"
                    >
                      <span className="flex items-center gap-3">
                        <FileText size={18} className="text-brand-gold" />
                        <span>
                          <span className="block text-sm font-medium">{d.title}</span>
                          <span className="block text-xs text-white/50">{d.note}</span>
                        </span>
                      </span>
                      <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                    </Link>
                  </li>
                ) : (
                  <li key={d.title}>
                    <a
                      href={whatsappLink(imMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent("document_request", { document: "information_memorandum" })}
                      className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 p-4 transition hover:border-brand-gold/60"
                    >
                      <span className="flex items-center gap-3">
                        <FileText size={18} className="text-brand-gold" />
                        <span>
                          <span className="block text-sm font-medium">{d.title}</span>
                          <span className="block text-xs text-white/50">{d.note}</span>
                        </span>
                      </span>
                      <MessageCircle size={16} />
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="ir-reveal lg:col-span-7">
            <h3 className="font-display text-3xl md:text-4xl">Terms, risks & eligibility</h3>
            <div className="mt-6 border-b border-white/10">
              <Disclosure title="Investment structures" defaultOpen>
                <div className="grid gap-6 sm:grid-cols-2">
                  {CAPITAL_RAISE.structures.map((s) => (
                    <div key={s.name}>
                      <p className="font-medium text-white">{s.name}</p>
                      <ul className="mt-2 list-disc space-y-1 pl-4">
                        {s.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <p className="mt-4 italic">{CAPITAL_RAISE.structureNote}</p>
              </Disclosure>
              <Disclosure title="Who the opportunity is for">
                <ul className="list-disc space-y-1 pl-4">
                  {CAPITAL_RAISE.eligibility.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </Disclosure>
              <Disclosure title="Investor protections & exit pathways">
                <div className="grid gap-6 sm:grid-cols-2">
                  <ul className="list-disc space-y-1 pl-4">
                    {CAPITAL_RAISE.protections.map((e) => (
                      <li key={e}>{e}</li>
                    ))}
                  </ul>
                  <ul className="list-disc space-y-1 pl-4">
                    {CAPITAL_RAISE.exits.map((e) => (
                      <li key={e}>{e}</li>
                    ))}
                  </ul>
                </div>
              </Disclosure>
              <Disclosure title="Risks">
                <p>
                  {CAPITAL_RAISE.riskDisclosure ??
                    "Real estate, hospitality and agricultural investments carry risk, including delays and the possible loss of capital. No return is guaranteed. Ask our team for the full risk disclosure before you commit."}
                </p>
                <p className="mt-3">
                  Read the{" "}
                  <Link href="/website-disclaimer" className="text-brand-gold underline underline-offset-4">
                    website disclaimer
                  </Link>{" "}
                  and{" "}
                  <Link href="/terms-of-service" className="text-brand-gold underline underline-offset-4">
                    terms of service
                  </Link>
                  .
                </p>
              </Disclosure>
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#start-invest" className="ir-btn-primary" onClick={() => trackEvent("invest_cta", { cta: "consultation" })}>
                Book an investor consultation <ArrowRight size={18} />
              </a>
              <Link href="/investment-opportunity" className="ir-btn-ghost">
                Full investment overview
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
