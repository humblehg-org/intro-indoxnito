/**
 * Reddit Pixel for the Indoxnito Reddit Ads account.
 * The pixel ID is public by design (it is visible in the page source), so it lives here
 * instead of in an env var. Change it here if the ad account changes.
 */
export const REDDIT_PIXEL_ID = "a2_hwxf5g05lbqh";

type Rdt = (...args: unknown[]) => void;

/**
 * Tells Reddit that a visitor finished the survey. Reddit Ads campaigns optimise for this
 * "Lead" conversion. Sends no answers and no email.
 */
export function trackSurveyCompleted() {
  const rdt = (window as unknown as { rdt?: Rdt }).rdt;
  if (typeof rdt === "function") rdt("track", "Lead");
}
