/**
 * Where a visitor came from, read from the landing URL.
 *
 * Example link for a creator:
 *   https://intro.indoxnito.com/?utm_source=tiktok&utm_medium=creator&utm_campaign=intro_launch&utm_content=handle
 *
 * Nothing is stored in cookies or local storage. The page is a single URL and the
 * in-page links (#quiz, #what) keep the query string, so reading it at submit time
 * gives the same values the visitor landed with.
 */
export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export type UtmKey = (typeof UTM_KEYS)[number];
export type Attribution = Record<UtmKey, string> & { referrer: string };

const MAX_LENGTH = 200;

const clean = (value: string | null) => (value ?? "").trim().slice(0, MAX_LENGTH);

export function getAttribution(): Attribution {
  const params = new URLSearchParams(window.location.search);
  const utm = Object.fromEntries(UTM_KEYS.map((key) => [key, clean(params.get(key)).toLowerCase()])) as Record<
    UtmKey,
    string
  >;
  return { ...utm, referrer: clean(document.referrer) };
}
