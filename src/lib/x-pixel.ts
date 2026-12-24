/**
 * X (Twitter) pixel for the Indoxnito X Ads account.
 * The pixel and event IDs are public by design, so they live here instead of in an env var.
 */
export const X_PIXEL_ID = "r6a88";

/** Event IDs from X Events Manager. Same two moments as the Meta and Reddit custom events. */
const X_EVENT_IDS = {
  SurveyCompleted: "tw-r6a88-rodgm",
  WaitlistJoined: "tw-r6a88-rodes",
} as const;

type Twq = (...args: unknown[]) => void;

/** Sends only the event itself: no answers and no email. */
export function trackXEvent(event: keyof typeof X_EVENT_IDS) {
  const twq = (window as unknown as { twq?: Twq }).twq;
  if (typeof twq === "function") twq("event", X_EVENT_IDS[event], {});
}
