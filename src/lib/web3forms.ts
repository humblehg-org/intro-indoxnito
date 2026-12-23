import { getAttribution } from "./attribution";
import { QUESTIONS, type Answers } from "./quiz";

const ENDPOINT = "https://api.web3forms.com/submit";

export type SubmitResult = { ok: true } | { ok: false; reason: "not_configured" | "rejected" | "network" };

/**
 * Sends the quiz answers to Web3Forms from the browser.
 * The access key is public by design: it only allows submitting to this form.
 */
export async function submitResponse(answers: Answers, email: string): Promise<SubmitResult> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    console.error("NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is not set, the response was not sent.");
    return { ok: false, reason: "not_configured" };
  }

  const fields = Object.fromEntries(
    QUESTIONS.map(({ id }) => {
      const answer = answers[id] ?? "";
      return [id, Array.isArray(answer) ? answer.join(", ") : answer];
    }),
  );

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        subject: "Indoxnito LP — new response",
        from_name: "Indoxnito Landing Page",
        // Email is optional. Leave the field out when it is empty: a placeholder that is not a
        // real address appears to send the response to the Web3Forms spam tab.
        ...(email ? { email } : {}),
        left_email: email ? "yes" : "no",
        ...fields,
        // Which creator, ad or post sent this visitor. Empty when they came without UTM tags.
        ...getAttribution(),
        page: window.location.href,
      }),
    });
    const data: { success?: boolean } = await res.json().catch(() => ({}));
    return res.ok && data.success ? { ok: true } : { ok: false, reason: "rejected" };
  } catch {
    return { ok: false, reason: "network" };
  }
}
