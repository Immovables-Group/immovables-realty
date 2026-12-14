"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Mail, MessageCircle, Phone } from "lucide-react";
import Eyebrow from "./Eyebrow";
import KineticHeadline from "./KineticHeadline";
import { MOTION_OK, revealOnScroll, useSectionMotion } from "@/lib/gsap";
import { CONTACT, whatsappLink } from "@/data/verified";
import { trackEvent } from "@/lib/analytics";

type PathKey = "invest" | "buy" | "sell";

type Field =
  | { name: string; label: string; type: "text" | "email" | "tel"; required?: boolean; placeholder?: string; autoComplete?: string }
  | { name: string; label: string; type: "select"; options: string[]; required?: boolean }
  | { name: string; label: string; type: "textarea"; placeholder?: string };

const COMMON: Field[] = [
  { name: "name", label: "Full name", type: "text", required: true, autoComplete: "name" },
  { name: "phone", label: "Phone / WhatsApp", type: "tel", required: true, autoComplete: "tel" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
];

const PATHS: Record<PathKey, { label: string; title: string; intro: string; steps: string[]; fields: Field[]; cta: string }> = {
  invest: {
    label: "I Want to Invest",
    title: "Investor enquiry",
    intro: "For the US$3M capital raise, land banking at our estates, or income properties.",
    steps: ["Tell us your interest", "Briefing call with our team", "Receive documentation", "Site visit and due diligence"],
    cta: "Request investor briefing",
    fields: [
      ...COMMON,
      { name: "residence", label: "Where you are based", type: "select", options: ["Nigeria", "UK / Europe", "North America", "Elsewhere"], required: true },
      {
        name: "interest",
        label: "Investment interest",
        type: "select",
        required: true,
        options: ["US$3M capital raise (resort, estates, farm)", "Estate plots / land banking", "Income-generating property", "Not sure yet — advise me"],
      },
      { name: "ticket", label: "Indicative investment size", type: "select", options: ["Under ₦5M", "₦5M – ₦20M", "₦20M – ₦100M", "Over ₦100M", "US$50k and above", "Prefer to discuss"] },
      { name: "timeline", label: "When do you plan to invest?", type: "select", options: ["Within 1 month", "1–3 months", "3–6 months", "Just researching"] },
      { name: "notes", label: "Anything else?", type: "textarea", placeholder: "e.g. request the Information Memorandum" },
    ],
  },
  buy: {
    label: "I Want to Buy",
    title: "Buyer enquiry",
    intro: "Land, estate plots, homes or income properties in Abeokuta and across Ogun State.",
    steps: ["Share what you need", "Shortlist from verified listings", "Free inspection", "Documentation and handover"],
    cta: "Find my property",
    fields: [
      ...COMMON,
      { name: "propertyType", label: "Property type", type: "select", required: true, options: ["Estate plot (Prime Haven / Wura Garden)", "Land", "House / flat", "Income property (flats, commercial)"] },
      { name: "location", label: "Preferred area", type: "text", placeholder: "e.g. Abeokuta, Ibara, Olomore" },
      { name: "budget", label: "Budget", type: "select", required: true, options: ["Under ₦5M", "₦5M – ₦20M", "₦20M – ₦50M", "₦50M – ₦100M", "Over ₦100M"] },
      { name: "purpose", label: "Purpose", type: "select", options: ["To live in", "To build", "Investment / rental", "Resale"] },
      { name: "inspection", label: "Would you like an inspection?", type: "select", options: ["Yes, as soon as possible", "Yes, within a month", "Not yet"] },
    ],
  },
  sell: {
    label: "I Want to Sell",
    title: "Seller enquiry",
    intro: "List your land or property with Immovables Realty and reach serious, verified buyers.",
    steps: ["Tell us about the property", "Document review", "Valuation and listing", "Buyer viewings and sale"],
    cta: "Request a listing call",
    fields: [
      ...COMMON,
      { name: "propertyType", label: "Property type", type: "select", required: true, options: ["Land", "House / flat", "Block of flats", "Commercial property"] },
      { name: "location", label: "Property location", type: "text", required: true, placeholder: "Street, area, town" },
      { name: "title", label: "Title documents available", type: "select", options: ["C of O", "Deed of Assignment", "Registered Survey", "Receipt only", "Not sure"] },
      { name: "askingPrice", label: "Asking price (optional)", type: "text", placeholder: "₦" },
      { name: "timeline", label: "When do you want to sell?", type: "select", options: ["As soon as possible", "Within 3 months", "Within 6 months", "Exploring options"] },
    ],
  },
};

/** Simple lead qualification sent to analytics as a tier, never as personal data. */
function qualify(path: PathKey, v: Record<string, string>) {
  const timeline = v.timeline || v.inspection || "";
  const soon = /month|soon|1–3|Within 1|Yes, as soon/i.test(timeline) && !/Just researching|Exploring|Not yet/i.test(timeline);
  const sized = !!(v.ticket || v.budget || v.askingPrice) && !/Prefer to discuss/i.test(v.ticket || "");
  if (soon && sized) return "high";
  if (soon || sized) return "medium";
  return path === "sell" && v.title && v.title !== "Not sure" ? "medium" : "low";
}

/** EXPERIENCE 07 — Start your real estate journey */
export default function StartJourney() {
  const ref = useRef<HTMLElement>(null);
  const [path, setPath] = useState<PathKey>("invest");
  const [values, setValues] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  useSectionMotion(ref, ({ mm, root }) => {
    mm.add(MOTION_OK, () => revealOnScroll(root));
  });

  // Deep links: #start-invest, #start-buy, #start-sell select the matching journey.
  useEffect(() => {
    const sync = () => {
      const m = window.location.hash.match(/^#start-(invest|buy|sell)$/);
      if (m) {
        setPath(m[1] as PathKey);
        setSent(false);
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const cfg = PATHS[path];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = cfg.fields
      .filter((f) => values[f.name])
      .map((f) => `*${f.label}:* ${values[f.name]}`)
      .join("\n");
    const message = `*New ${cfg.title} — website*\n\n${lines}`;
    trackEvent("generate_lead", { journey: path, lead_tier: qualify(path, values) });
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const set = (name: string, value: string) => setValues((v) => ({ ...v, [name]: value }));

  return (
    <section id="start" ref={ref} aria-labelledby="start-title" className="relative scroll-mt-24 overflow-hidden bg-brand-ink py-24 text-white md:py-32">
      <span id="start-invest" className="absolute top-0 scroll-mt-24" aria-hidden="true" />
      <span id="start-buy" className="absolute top-0 scroll-mt-24" aria-hidden="true" />
      <span id="start-sell" className="absolute top-0 scroll-mt-24" aria-hidden="true" />
      <div className="ir-grid-bg pointer-events-none absolute inset-0 opacity-70" />
      <div className="ir-container relative">
        <div className="max-w-3xl">
          <Eyebrow index="07" label="Start your journey" />
          <KineticHeadline
            id="start-title"
            text="Your Next Real Estate Opportunity Starts Here."
            accent={["Opportunity"]}
            className="ir-display mt-6 text-4xl sm:text-5xl lg:text-[4.2rem]"
          />
        </div>

        <div role="tablist" aria-label="Choose your journey" className="ir-reveal mt-12 grid gap-3 sm:grid-cols-3">
          {(Object.keys(PATHS) as PathKey[]).map((k) => (
            <button
              key={k}
              role="tab"
              id={`tab-${k}`}
              aria-selected={path === k}
              aria-controls="journey-panel"
              onClick={() => {
                setPath(k);
                setSent(false);
                trackEvent("journey_select", { journey: k });
              }}
              className={`group flex items-center justify-between rounded-2xl border px-6 py-5 text-left transition duration-300 ${
                path === k ? "border-brand-orange bg-brand-orange text-white" : "border-white/15 hover:border-white/40"
              }`}
            >
              <span className="font-display text-2xl">{PATHS[k].label}</span>
              <ArrowRight size={18} className={`transition ${path === k ? "translate-x-1" : "opacity-50 group-hover:translate-x-1"}`} />
            </button>
          ))}
        </div>

        <div id="journey-panel" role="tabpanel" aria-labelledby={`tab-${path}`} className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-white/70">{cfg.intro}</p>
            <ol className="mt-8 space-y-5">
              {cfg.steps.map((s, i) => (
                <li key={s} className="flex items-center gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-brand-gold/50 font-display text-lg text-brand-gold">{i + 1}</span>
                  <span className="text-sm text-white/85">{s}</span>
                </li>
              ))}
            </ol>
            <div className="mt-10 space-y-3 border-t border-white/10 pt-8 text-sm text-white/70">
              <a href={CONTACT.phoneHref} className="flex items-center gap-3 hover:text-white">
                <Phone size={16} className="text-brand-gold" /> {CONTACT.phoneDisplay}
              </a>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 hover:text-white">
                <Mail size={16} className="text-brand-gold" /> {CONTACT.email}
              </a>
              <p className="text-white/45">{CONTACT.office}</p>
            </div>
          </div>

          <div className="lg:col-span-8">
            {sent ? (
              <div className="flex h-full flex-col items-start justify-center rounded-[28px] border border-white/10 bg-white/[0.04] p-10">
                <CheckCircle2 size={36} className="text-brand-gold" />
                <p className="mt-6 font-display text-3xl">Your enquiry is ready in WhatsApp.</p>
                <p className="mt-3 max-w-lg text-white/70">
                  Send the pre-filled message to reach our team directly. If WhatsApp didn&apos;t open, call{" "}
                  {CONTACT.phoneDisplay} or email {CONTACT.email}.
                </p>
                <button type="button" onClick={() => setSent(false)} className="ir-btn-ghost mt-8">
                  Edit my details
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur sm:p-10">
                <p className="font-display text-3xl">{cfg.title}</p>
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  {cfg.fields.map((f) => {
                    const id = `${path}-${f.name}`;
                    const wide = f.type === "textarea";
                    return (
                      <div key={id} className={wide ? "sm:col-span-2" : ""}>
                        <label htmlFor={id} className="ir-label">
                          {f.label}
                          {"required" in f && f.required ? <span className="text-brand-orange"> *</span> : null}
                        </label>
                        {f.type === "select" ? (
                          <select id={id} required={f.required} value={values[f.name] || ""} onChange={(e) => set(f.name, e.target.value)} className="ir-field">
                            <option value="" disabled>
                              Select…
                            </option>
                            {f.options.map((o) => (
                              <option key={o}>{o}</option>
                            ))}
                          </select>
                        ) : f.type === "textarea" ? (
                          <textarea id={id} rows={3} placeholder={f.placeholder} value={values[f.name] || ""} onChange={(e) => set(f.name, e.target.value)} className="ir-field" />
                        ) : (
                          <input
                            id={id}
                            type={f.type}
                            required={f.required}
                            placeholder={f.placeholder}
                            autoComplete={f.autoComplete}
                            value={values[f.name] || ""}
                            onChange={(e) => set(f.name, e.target.value)}
                            className="ir-field"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-sm text-xs text-white/45">
                    Submitting opens WhatsApp with your details so you can send them to our team. We don&apos;t store
                    them on this website.
                  </p>
                  <button type="submit" className="ir-btn-primary">
                    <MessageCircle size={18} /> {cfg.cta}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
