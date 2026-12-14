/**
 * Thin wrapper over the existing GA4 integration (src/components/GoogleAnalytics.tsx).
 * Does nothing when GA is not configured. Never send names, phone numbers or emails.
 */
type Params = Record<string, string | number | boolean | undefined>;

export function trackEvent(name: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === "function") {
    w.gtag("event", name, params);
  }
}
