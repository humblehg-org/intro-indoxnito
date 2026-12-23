/**
 * Reddit Pixel "Indoxnito Social Media Interest-Based" (Reddit Business Manager → Pixels).
 * Not the old "Indoxnito Crypto" pixel (a2_hwxf5g05lbqh).
 * The pixel ID is public by design, so it lives here instead of in an env var.
 */
export const REDDIT_PIXEL_ID = "p2_1brciojsnr79n";

type Rdt = (...args: unknown[]) => void;

function rdt(...args: unknown[]) {
  const fn = (window as unknown as { rdt?: Rdt }).rdt;
  if (typeof fn === "function") fn(...args);
}

/** A visitor submitted the survey ("I'm in" succeeded). Sends no answers and no email. */
export function trackSurveyCompleted() {
  rdt("track", "Lead");
}

/** Same custom events as Meta, so both platforms count the same moments. */
export function trackRedditCustom(event: "SurveyCompleted" | "WaitlistJoined") {
  rdt("track", "Custom", { customEventName: event });
}
