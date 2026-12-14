interface EyebrowProps {
  index: string;
  label: string;
  tone?: "light" | "dark";
}

/** Section marker: "01 — Discover". Gold on dark, royal blue on light. */
export default function Eyebrow({ index, label, tone = "dark" }: EyebrowProps) {
  return (
    <p className={`ir-eyebrow ${tone === "dark" ? "text-brand-gold" : "text-brand-blue"}`}>
      <span className="tabular-nums">{index}</span>
      <span className="opacity-60">/</span>
      <span>{label}</span>
    </p>
  );
}
