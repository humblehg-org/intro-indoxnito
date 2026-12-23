import posthog from "posthog-js";

/** PostHog project "Indoxnito Production" (US). The project token is public by design. */
const POSTHOG_PROJECT_TOKEN = "phc_qvtRZp7ED4bSadxJmHb9XMotAvmsKcMfsXbh5ogseKi4";
const POSTHOG_HOST = "https://us.i.posthog.com";

// Only the live site reports, so tests on localhost never reach production data.
if (window.location.hostname === "intro.indoxnito.com") {
  posthog.init(POSTHOG_PROJECT_TOKEN, {
    api_host: POSTHOG_HOST,
    defaults: "2026-08-30",

    // No cookies, no local/session storage, no person profiles (see POSTHOG_IMPLEMENTATION.md).
    // Needs "Enable cookieless tracking" in the PostHog project, or PostHog drops every event.
    cookieless_mode: "always",
    person_profiles: "never",
    mask_personal_data_properties: true,

    // Only $pageview, $pageleave and the events in src/lib/analytics.ts.
    autocapture: false,
    rageclick: false,
    capture_dead_clicks: false,
    capture_heatmaps: false,
    capture_performance: false,
    capture_exceptions: false,
    disable_session_recording: true,
    disable_surveys: true,
    advanced_disable_flags: true,
  });
}
