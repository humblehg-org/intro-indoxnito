/**
 * Meta Pixel (dataset "Indoxnito Social Media Interest" in Meta Events Manager).
 * The pixel ID is public by design, so it lives here instead of in an env var.
 */
export const META_PIXEL_ID = "1157602283669770";

type Fbq = (...args: unknown[]) => void;

/** Tells Meta that a visitor finished the survey. Sends no answers and no email. */
export function trackMetaLead() {
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (typeof fbq === "function") fbq("track", "Lead");
}

/** Custom events Mas Yusuf asked for, to count finished surveys and waitlist sign-ups. */
export function trackMetaCustom(event: "SurveyCompleted" | "WaitlistJoined") {
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (typeof fbq === "function") fbq("trackCustom", event);
}
