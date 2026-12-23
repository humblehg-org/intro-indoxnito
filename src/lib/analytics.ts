import posthog from "posthog-js";
import type { QuestionId } from "./quiz";
import type { SubmitResult } from "./web3forms";

type FailureReason = Extract<SubmitResult, { ok: false }>["reason"];

/** Every custom event we send. Never add emails or free text here. */
export type AnalyticsEvents = {
  cta_clicked: { cta: "help_shape_it" | "what_is_indoxnito" };
  quiz_question_completed: {
    question_id: QuestionId;
    question_number: number;
    skipped: boolean;
    /** Only for multiple-choice questions. */
    answer?: string | string[];
  };
  quiz_completed: { answered_count: number };
  waitlist_submitted: { has_email: boolean };
  waitlist_submit_failed: { reason: FailureReason };
};

export function track<E extends keyof AnalyticsEvents>(event: E, properties: AnalyticsEvents[E]) {
  if (!posthog.__loaded) return; // not the live site, e.g. local development
  posthog.capture(event, properties);
}
