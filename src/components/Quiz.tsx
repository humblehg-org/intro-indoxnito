"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { track } from "@/lib/analytics";
import { QUESTIONS, type Answers } from "@/lib/quiz";
import { trackMetaCustom, trackMetaLead } from "@/lib/meta-pixel";
import { trackRedditCustom, trackSurveyCompleted } from "@/lib/reddit-pixel";
import { submitResponse } from "@/lib/web3forms";
import { trackXEvent } from "@/lib/x-pixel";

type Phase = "questions" | "email" | "done";

/** Short pause so the selected state is visible before a single-choice question advances. */
const AUTO_ADVANCE_MS = 180;

const pad = (n: number) => String(n).padStart(2, "0");

export function Quiz() {
  const [phase, setPhase] = useState<Phase>("questions");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);

  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const interacted = useRef(false);

  const question = QUESTIONS[index];
  const answer = answers[question.id];
  const isLast = index === QUESTIONS.length - 1;

  useEffect(
    () => () => {
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
    },
    [],
  );

  // The clicked button unmounts on every step, so move focus to the new heading.
  useEffect(() => {
    if (interacted.current) headingRef.current?.focus({ preventScroll: true });
  }, [index, phase]);

  function advance(value: string | string[] | undefined) {
    interacted.current = true;
    const skipped = !value?.length;

    track("quiz_question_completed", {
      question_id: question.id,
      question_number: index + 1,
      skipped,
      // Free text can contain personal data, so it never goes to PostHog.
      ...(!skipped && question.type !== "open" && { answer: value }),
    });

    if (isLast) {
      // The "thanks" screen appears: every question has been answered or skipped.
      trackMetaCustom("SurveyCompleted");
      trackRedditCustom("SurveyCompleted");
      trackXEvent("SurveyCompleted");
      const answered = Object.values({ ...answers, [question.id]: value }).filter((a) => a?.length);
      track("quiz_completed", { answered_count: answered.length });
      setPhase("email");
    }
    else setIndex(index + 1);
  }

  function chooseSingle(option: string) {
    if (advanceTimer.current) return; // ignore double clicks while advancing
    setAnswers({ ...answers, [question.id]: option });
    advanceTimer.current = setTimeout(() => {
      advanceTimer.current = null;
      advance(option);
    }, AUTO_ADVANCE_MS);
  }

  function toggleMulti(option: string, max = Infinity) {
    const current = Array.isArray(answer) ? answer : [];
    if (current.includes(option)) {
      setAnswers({ ...answers, [question.id]: current.filter((o) => o !== option) });
    } else if (current.length < max) {
      setAnswers({ ...answers, [question.id]: [...current, option] });
    }
  }

  function skip() {
    if (advanceTimer.current) return;
    setAnswers({ ...answers, [question.id]: undefined });
    advance(undefined);
  }

  function back() {
    if (advanceTimer.current) return;
    interacted.current = true;
    setIndex(index - 1);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();

    setSending(true);
    setFailed(false);
    const result = await submitResponse(answers, email);
    setSending(false);

    if (result.ok) {
      trackSurveyCompleted();
      trackMetaLead();
      // Only when the visitor actually left an email for the waitlist.
      if (email) {
        trackMetaCustom("WaitlistJoined");
        trackRedditCustom("WaitlistJoined");
        trackXEvent("WaitlistJoined");
      }
      track("waitlist_submitted", { has_email: email !== "" });
      setPhase("done");
    } else {
      track("waitlist_submit_failed", { reason: result.reason });
      setFailed(true);
    }
  }

  return (
    <div className="panel rv">
      {phase !== "done" && (
        <div className="q-top">
          <span className="q-count mono">
            {pad(index + 1)} / {pad(QUESTIONS.length)}
          </span>
          <span className="q-bar">
            <i style={{ width: `${phase === "email" ? 100 : (index / QUESTIONS.length) * 100}%` }} />
          </span>
        </div>
      )}

      {phase === "questions" && (
        <div key={question.id}>
          <h3 className="q-text" ref={headingRef} tabIndex={-1}>
            {question.text}
          </h3>

          {question.type === "open" ? (
            <textarea
              aria-label={question.text}
              placeholder={question.placeholder}
              value={typeof answer === "string" ? answer : ""}
              onChange={(e) => setAnswers({ ...answers, [question.id]: e.target.value })}
            />
          ) : (
            <div className={question.type === "multi" ? "opts grid2" : "opts"}>
              {question.options.map((option) => {
                const selected = Array.isArray(answer) ? answer.includes(option) : answer === option;
                return (
                  <button
                    key={option}
                    type="button"
                    className={selected ? "opt sel" : "opt"}
                    aria-pressed={selected}
                    onClick={() =>
                      question.type === "single"
                        ? chooseSingle(option)
                        : toggleMulti(option, question.max)
                    }
                  >
                    <span className={question.type === "single" ? "bx rad" : "bx"} aria-hidden="true">
                      {selected && "✓"}
                    </span>
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="q-nav">
            <button type="button" className="q-back" hidden={index === 0} onClick={back}>
              ← Back
            </button>
            {question.type === "single" ? (
              <button type="button" className="q-skip" onClick={skip}>
                Skip
              </button>
            ) : (
              <button type="button" className="btn" onClick={() => advance(answer)}>
                {isLast ? "Finish" : "Next"} <span className="ar">↗</span>
              </button>
            )}
          </div>
        </div>
      )}

      {phase === "email" && (
        <div className="end">
          <div className="chk" aria-hidden="true">
            ✓
          </div>
          <h3 ref={headingRef} tabIndex={-1}>
            Thanks for shaping Indoxnito
          </h3>
          <p>
            You just told us what to build. Indoxnito is launching very soon. Want to be first in when
            we open? Drop your email, it is optional.
          </p>
          <form className="end-form" onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              aria-label="Email (optional)"
              placeholder="you@email.com (optional)"
              autoComplete="email"
            />
            <button className="btn" type="submit" disabled={sending}>
              {sending ? (
                "Sending…"
              ) : (
                <>
                  I’m in <span className="ar">↗</span>
                </>
              )}
            </button>
          </form>
          {failed && (
            <div className="end-error" role="alert">
              That did not go through. Please try again in a moment.
            </div>
          )}
          <div className="end-note micro">No account, no spam. Just a heads up when we open.</div>
        </div>
      )}

      {phase === "done" && (
        <div className="end">
          <div className="chk" aria-hidden="true">
            ✓
          </div>
          <h3 ref={headingRef} tabIndex={-1}>
            You’re in
          </h3>
          <p>
            See you very soon. Indoxnito is almost here, and you helped shape it. Find your people.
          </p>
        </div>
      )}
    </div>
  );
}
