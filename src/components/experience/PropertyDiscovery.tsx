"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Compass,
  GitCompare,
  Handshake,
  Heart,
  Home,
  KeyRound,
  MapPin,
  Search,
  Tag,
  X,
} from "lucide-react";
import Eyebrow from "./Eyebrow";
import KineticHeadline from "./KineticHeadline";
import { MOTION_OK, revealOnScroll, useSectionMotion } from "@/lib/gsap";
import type { Property } from "@/data/properties";
import { trackEvent } from "@/lib/analytics";

type Category = "all" | "investment" | "residential";

const INVESTMENT_TYPES: Property["type"][] = ["Commercial", "Estate", "Land"];
const FAV_KEY = "ir:favourites";
const MAX_COMPARE = 3;

const SERVICES = [
  { key: "investment", label: "Investment Properties", desc: "Land, estates and income properties", icon: Building2, action: "filter" as const },
  { key: "residential", label: "Residential Properties", desc: "Homes and flats to live in or let", icon: Home, action: "filter" as const },
  { key: "acquisition", label: "Property Acquisition", desc: "We find and verify the right property", icon: KeyRound, href: "#start-buy" },
  { key: "sales", label: "Property Sales", desc: "List and sell with our team", icon: Tag, href: "#start-sell" },
  { key: "advisory", label: "Real Estate Advisory", desc: "Expert guidance before you commit", icon: Compass, href: "/expert-advisory" },
  { key: "development", label: "Development Opportunities", desc: "Estates and the US$3M raise", icon: Handshake, href: "#opportunities" },
];

function useFavourites() {
  const [favs, setFavs] = useState<string[]>([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      if (raw) setFavs(JSON.parse(raw));
    } catch {
      /* storage unavailable */
    }
  }, []);
  const toggle = (id: string) => {
    setFavs((prev) => {
      const next = prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id];
      try {
        localStorage.setItem(FAV_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      if (!prev.includes(id)) trackEvent("property_favourite", { property_id: id });
      return next;
    });
  };
  return { favs, toggle };
}

function detailRows(p: Property): [string, string | undefined][] {
  return [
    ["Price", p.price],
    ["Location", p.location],
    ["Type", p.type],
    ["Status", p.status],
    ["Bedrooms", p.details?.bedrooms?.toString()],
    ["Bathrooms", p.details?.bathrooms?.toString()],
    ["Units", p.details?.units?.toString()],
    ["Size / plot", p.details?.plotSize || p.details?.size],
    ["Documents & amenities", p.amenities?.length ? p.amenities.join(", ") : undefined],
  ];
}

/** EXPERIENCE 05 — Property and service discovery */
export default function PropertyDiscovery({ properties = [] }: { properties?: Property[] }) {
  const ref = useRef<HTMLElement>(null);
  const [category, setCategory] = useState<Category>("all");
  const [query, setQuery] = useState("");
  const [onlyFavs, setOnlyFavs] = useState(false);
  const [compare, setCompare] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [limit, setLimit] = useState(6);
  const { favs, toggle } = useFavourites();

  useSectionMotion(ref, ({ mm, root }) => {
    mm.add(MOTION_OK, () => revealOnScroll(root));
  });

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return properties.filter((p) => {
      if (category === "investment" && !INVESTMENT_TYPES.includes(p.type)) return false;
      if (category === "residential" && p.type !== "House") return false;
      if (onlyFavs && !favs.includes(p.id)) return false;
      if (!q) return true;
      return [p.title, p.location, p.type, p.description].some((f) => f?.toLowerCase().includes(q));
    });
  }, [properties, category, query, onlyFavs, favs]);

  useEffect(() => {
    if (!query) return;
    const t = setTimeout(() => trackEvent("property_search", { search_term_length: query.length, results: results.length }), 800);
    return () => clearTimeout(t);
  }, [query, results.length]);

  useEffect(() => {
    if (!compareOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCompareOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [compareOpen]);

  const toggleCompare = (id: string) =>
    setCompare((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : prev.length >= MAX_COMPARE ? prev : [...prev, id]));

  const compared = properties.filter((p) => compare.includes(p.id));
  const visible = results.slice(0, limit);

  const chip = (value: Category, label: string) => (
    <button
      key={value}
      type="button"
      onClick={() => {
        setCategory(value);
        setLimit(6);
      }}
      aria-pressed={category === value}
      className={`rounded-full px-4 py-2 text-sm transition ${
        category === value ? "bg-brand-navy text-white" : "bg-white text-gray-600 ring-1 ring-gray-200 hover:ring-brand-navy"
      }`}
    >
      {label}
    </button>
  );

  return (
    <section id="discover" ref={ref} aria-labelledby="discover-title" className="relative scroll-mt-24 bg-brand-ivory py-24 md:py-32">
      <div className="ir-grid-bg-light pointer-events-none absolute inset-x-0 top-0 h-[480px]" />
      <div className="ir-container relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow index="05" label="Discover" tone="light" />
            <KineticHeadline
              id="discover-title"
              text="Find Your Place in the Real Estate Market."
              accent={["Place"]}
              accentClassName="italic text-brand-orange"
              className="ir-display mt-6 text-4xl text-brand-navy sm:text-5xl lg:text-[4rem]"
            />
          </div>
          <p className="ir-reveal text-base leading-relaxed text-gray-600 lg:col-span-5">
            Browse listed land, homes and income properties, or start with one of our services. Prices and details
            come straight from our property listings.
          </p>
        </div>

        {/* Service rail */}
        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            const active = s.action === "filter" && category === s.key;
            const inner = (
              <>
                <Icon size={20} className={active ? "text-brand-gold" : "text-brand-blue"} />
                <span className="mt-6 block font-montserrat text-sm font-semibold leading-snug">{s.label}</span>
                <span className={`mt-1 block text-xs leading-snug ${active ? "text-white/70" : "text-gray-500"}`}>{s.desc}</span>
              </>
            );
            const cls = `ir-reveal group flex h-full flex-col rounded-2xl p-5 text-left transition ${
              active ? "bg-brand-navy text-white" : "bg-white text-brand-navy ring-1 ring-gray-200/80 hover:-translate-y-1 hover:ring-brand-navy/40"
            }`;
            return s.action === "filter" ? (
              <button key={s.key} type="button" className={cls} aria-pressed={active} onClick={() => setCategory(active ? "all" : (s.key as Category))}>
                {inner}
              </button>
            ) : s.href!.startsWith("#") ? (
              <a key={s.key} href={s.href} className={cls}>
                {inner}
              </a>
            ) : (
              <Link key={s.key} href={s.href!} className={cls}>
                {inner}
              </Link>
            );
          })}
        </div>

        {/* Toolbar */}
        <div className="mt-12 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {chip("all", "All listings")}
            {chip("investment", "Land & investment")}
            {chip("residential", "Residential")}
            <button
              type="button"
              onClick={() => setOnlyFavs((v) => !v)}
              aria-pressed={onlyFavs}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${
                onlyFavs ? "bg-brand-orange text-white" : "bg-white text-gray-600 ring-1 ring-gray-200 hover:ring-brand-orange"
              }`}
            >
              <Heart size={14} className={onlyFavs ? "fill-white" : ""} /> Saved ({favs.length})
            </button>
          </div>
          <label className="relative block w-full lg:w-80">
            <span className="sr-only">Search properties</span>
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by area, title or type"
              className="w-full rounded-full border-0 bg-white py-3 pl-11 pr-4 text-sm ring-1 ring-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-blue"
            />
          </label>
        </div>

        <p className="mt-6 text-sm text-gray-500" aria-live="polite">
          {results.length} {results.length === 1 ? "property" : "properties"}
          {compare.length > 0 && ` · ${compare.length} selected to compare`}
        </p>

        {/* Listings */}
        {visible.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-gray-300 p-12 text-center text-gray-500">
            No properties match. Try another search, or{" "}
            <a href="#start-buy" className="text-brand-blue underline underline-offset-4">
              tell us what you&apos;re looking for
            </a>
            .
          </div>
        ) : (
          <ul className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((p, i) => {
              const fav = favs.includes(p.id);
              const inCompare = compare.includes(p.id);
              const feature = i === 0 && category === "all" && !query && !onlyFavs;
              return (
                <li key={p.id} className={`group relative ${feature ? "md:col-span-2" : ""}`}>
                  <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-gray-200/70 transition duration-500 ease-cinematic hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(7,26,61,0.35)]">
                    <div className={`relative overflow-hidden bg-gray-100 ${feature ? "aspect-[4/3] md:aspect-[16/8.4]" : "aspect-[4/3]"}`}>
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        sizes={feature ? "(min-width:1024px) 66vw, 100vw" : "(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"}
                        className="object-cover transition duration-[1.4s] ease-cinematic group-hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-brand-navy backdrop-blur">
                        {p.type}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="flex items-center gap-1.5 text-xs text-gray-500">
                        <MapPin size={12} /> {p.location}
                      </p>
                      <h3 className={`mt-2 font-montserrat font-semibold leading-snug text-brand-navy ${feature ? "text-2xl" : "text-lg"}`}>
                        <Link href={`/properties/${p.id}`} className="after:absolute after:inset-0" onClick={() => trackEvent("property_view", { property_id: p.id, source: "home_discovery" })}>
                          {p.title}
                        </Link>
                      </h3>
                      <p className="mt-auto pt-5 font-display text-2xl text-brand-blue">{p.price}</p>
                    </div>
                  </article>
                  {/* Actions sit above the stretched link */}
                  <div className="absolute right-4 top-4 z-10 flex gap-2">
                    <button
                      type="button"
                      onClick={() => toggle(p.id)}
                      aria-pressed={fav}
                      aria-label={fav ? `Remove ${p.title} from saved` : `Save ${p.title}`}
                      className="grid h-9 w-9 place-items-center rounded-full bg-white/90 text-brand-navy backdrop-blur transition hover:scale-110"
                    >
                      <Heart size={16} className={fav ? "fill-brand-orange text-brand-orange" : ""} />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleCompare(p.id)}
                      aria-pressed={inCompare}
                      disabled={!inCompare && compare.length >= MAX_COMPARE}
                      aria-label={inCompare ? `Remove ${p.title} from comparison` : `Compare ${p.title}`}
                      className={`grid h-9 w-9 place-items-center rounded-full backdrop-blur transition hover:scale-110 disabled:opacity-40 ${
                        inCompare ? "bg-brand-navy text-white" : "bg-white/90 text-brand-navy"
                      }`}
                    >
                      <GitCompare size={16} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {results.length > limit && (
            <button type="button" onClick={() => setLimit((l) => l + 6)} className="ir-btn-outline">
              Show more properties
            </button>
          )}
          <Link href="/properties" className="ir-btn bg-brand-navy text-white hover:bg-brand-blue focus-visible:ring-brand-blue">
            Full property search <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Compare tray */}
      {compare.length > 0 && (
        <div className="fixed inset-x-0 bottom-20 z-40 px-4 md:bottom-6">
          <div className="mx-auto flex max-w-xl items-center justify-between gap-4 rounded-full bg-brand-navy py-2 pl-6 pr-2 text-sm text-white shadow-2xl">
            <span>
              {compare.length} of {MAX_COMPARE} selected
            </span>
            <div className="flex gap-2">
              <button type="button" onClick={() => setCompare([])} className="rounded-full px-3 py-2 text-white/70 hover:text-white">
                Clear
              </button>
              <button
                type="button"
                disabled={compare.length < 2}
                onClick={() => {
                  setCompareOpen(true);
                  trackEvent("property_compare", { count: compare.length });
                }}
                className="rounded-full bg-brand-orange px-5 py-2 font-medium disabled:opacity-50"
              >
                Compare
              </button>
            </div>
          </div>
        </div>
      )}

      {compareOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Property comparison"
          className="fixed inset-0 z-[100] flex items-end justify-center bg-brand-ink/70 p-0 backdrop-blur-sm md:items-center md:p-6"
          onClick={() => setCompareOpen(false)}
        >
          <div className="max-h-[90vh] w-full max-w-5xl overflow-auto rounded-t-3xl bg-white p-6 md:rounded-3xl md:p-10" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <p className="font-display text-3xl text-brand-navy">Compare properties</p>
              <button type="button" onClick={() => setCompareOpen(false)} aria-label="Close comparison" className="grid h-10 w-10 place-items-center rounded-full bg-gray-100">
                <X size={18} />
              </button>
            </div>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr>
                    <th className="w-40" />
                    {compared.map((p) => (
                      <th key={p.id} className="p-3 align-top">
                        <div className="relative mb-3 aspect-[4/3] overflow-hidden rounded-xl bg-gray-100">
                          <Image src={p.image} alt={p.title} fill sizes="240px" className="object-cover" />
                        </div>
                        <Link href={`/properties/${p.id}`} className="font-montserrat font-semibold text-brand-navy hover:text-brand-orange">
                          {p.title} <ArrowUpRight size={14} className="inline" />
                        </Link>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {detailRows(compared[0]).map(([label], rowIdx) => (
                    <tr key={label} className="border-t border-gray-100">
                      <th scope="row" className="p-3 font-normal text-gray-500">
                        {label}
                      </th>
                      {compared.map((p) => (
                        <td key={p.id} className="p-3 align-top text-brand-navy">
                          {detailRows(p)[rowIdx][1] ?? <span className="text-gray-300">Not listed</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
