# Implementasi PostHog untuk Indoxnito LP

Panduan memasang PostHog di proyek Next.js ini. **Kode di bawah sudah dipasang di `src/`** dan hanya aktif di `intro.indoxnito.com`. Token dan host ditulis di `src/instrumentation-client.ts`, jadi tidak perlu environment variable (langkah 2). Yang tetap wajib: nyalakan **Enable cookieless tracking** di project PostHog (langkah 1).

Kode ini sudah dicoba di salinan proyek (Next.js 16.5.2, posthog-js 1.462.0): lint dan build lolos, dan isi request yang keluar dari browser sudah diperiksa. Yang belum dicoba adalah pengiriman ke project PostHog sungguhan, karena butuh token kalian.

## Keputusan utama

Situs ini menjanjikan "No real name, ever" dan "No identity attached", jadi tracking-nya mengikuti janji itu.

| Keputusan | Alasan |
| --- | --- |
| `cookieless_mode: "always"` | Tidak menyimpan apa pun di cookie atau storage browser. Menurut docs PostHog, mode ini tidak butuh cookie banner. |
| `person_profiles: "never"` | Tidak ada profil per orang. `identify()` tidak berefek. |
| Autocapture, heatmap, dan session replay mati | Hanya event yang kita definisikan sendiri yang terkirim. |
| Email tidak dikirim ke PostHog | Email hanya masuk ke Web3Forms. PostHog cuma menerima `has_email: true/false`. |
| Jawaban teks bebas (`one_change`) tidak dikirim | Orang bisa menulis data pribadi di sana. PostHog cuma menerima `skipped`. |

**Konsekuensinya:** ID pengunjung adalah hash yang berganti setiap hari. Funnel dalam hari yang sama tetap akurat, tetapi retention tidak bisa diukur, dan angka unique user mingguan atau bulanan akan lebih tinggi dari kenyataan. GeoIP dan deteksi bot di server PostHog juga tidak jalan. Kalau tim butuh retention, lihat [Alternatif dengan consent](#alternatif-dengan-consent).

PostHog tetap menerima IP dan user agent untuk menghitung hash harian itu. Sebutkan PostHog di privacy policy, dan minta pendapat legal untuk UU PDP atau GDPR.

## Event yang dikirim

`$pageview` dan `$pageleave` otomatis, lengkap dengan referrer dan UTM. Sisanya:

| Event | Kapan | Properti |
| --- | --- | --- |
| `cta_clicked` | Tombol hero diklik | `cta`: `help_shape_it` atau `what_is_indoxnito` |
| `quiz_question_completed` | Pertanyaan dijawab atau dilewati | `question_id`, `question_number` (1–6), `skipped`, `answer` (hanya pilihan ganda; array untuk multi-pilih) |
| `quiz_completed` | Pertanyaan terakhir selesai | `answered_count` (0–6) |
| `waitlist_submitted` | Web3Forms menerima kiriman | `has_email` |
| `waitlist_submit_failed` | Kiriman gagal | `reason`: `not_configured`, `rejected`, atau `network` |

Kalau pengunjung menekan Back lalu menjawab lagi, `quiz_question_completed` terkirim dua kali untuk pertanyaan itu. Hitung *unique users*, bukan jumlah event.

## Pemasangan

### 1. Siapkan project di PostHog

1. Buat project di [PostHog](https://app.posthog.com/signup). Pilih region (US atau EU) dengan sengaja, karena menentukan lokasi data.
2. Buka **Settings > Project > Web analytics**, nyalakan **Enable cookieless tracking**, lalu **Save**. **Kalau ini terlewat, PostHog membuang semua event.**
3. Salin *project token* (`phc_...`) dari project settings.

### 2. Install dan isi environment variable

```bash
npm install posthog-js@1
```

Tambahkan ke `.env.local`, `.env.example` (tanpa nilai token), dan hosting kalian:

```bash
NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN=phc_xxx
# US: https://us.i.posthog.com
NEXT_PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com
```

Project token memang publik. Jangan pernah memakai *personal API key* (`phx_...`) di variabel `NEXT_PUBLIC_`. Nilainya ditanam saat build, jadi build ulang setiap kali berubah.

Kosongkan token di lokal dan preview supaya data production tetap bersih. Tanpa token, PostHog tidak aktif dan situs tetap jalan normal.

### 3. Buat `src/instrumentation-client.ts`

Next.js menjalankan file ini otomatis sebelum halaman interaktif, jadi tidak perlu provider di `layout.tsx`.

```ts
import posthog from "posthog-js";

const token = process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN;

if (token) {
  posthog.init(token, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
    defaults: "2026-08-30",

    // No cookies, no local/session storage, no person profiles.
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
```

### 4. Buat `src/lib/analytics.ts`

Semua event lewat fungsi `track()` yang bertipe, jadi salah ketik nama event atau properti langsung ketahuan saat build.

```ts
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
  if (!posthog.__loaded) return; // no token configured, e.g. local development
  posthog.capture(event, properties);
}
```

### 5. Lacak tombol hero

Buat `src/components/TrackedLink.tsx`. `Hero` tetap Server Component.

```tsx
"use client";

import type { ComponentProps } from "react";
import { track, type AnalyticsEvents } from "@/lib/analytics";

type Props = ComponentProps<"a"> & { cta: AnalyticsEvents["cta_clicked"]["cta"] };

export function TrackedLink({ cta, ...props }: Props) {
  return <a {...props} onClick={() => track("cta_clicked", { cta })} />;
}
```

Lalu ubah `Hero.tsx`:

```diff
--- a/src/components/Hero.tsx
+++ b/src/components/Hero.tsx
@@ -1,2 +1,4 @@
+import { TrackedLink } from "./TrackedLink";
+
 const REASSURANCES = ["No sign-up needed", "5 quick questions", "No real name, ever"];
 
@@ -18,10 +20,10 @@
         </p>
         <div className="cta-row rv">
-          <a className="btn" href="#quiz">
+          <TrackedLink cta="help_shape_it" className="btn" href="#quiz">
             Help shape it <span className="ar">→</span>
-          </a>
-          <a className="btn ghost" href="#what">
+          </TrackedLink>
+          <TrackedLink cta="what_is_indoxnito" className="btn ghost" href="#what">
             What is Indoxnito?
-          </a>
+          </TrackedLink>
         </div>
         <div className="reassure rv">
```

### 6. Lacak quiz dan waitlist

Ubah `Quiz.tsx`:

```diff
--- a/src/components/Quiz.tsx
+++ b/src/components/Quiz.tsx
@@ -2,4 +2,5 @@
 
 import { useEffect, useRef, useState, type FormEvent } from "react";
+import { track } from "@/lib/analytics";
 import { QUESTIONS, type Answers } from "@/lib/quiz";
 import { submitResponse } from "@/lib/web3forms";
@@ -39,8 +40,23 @@
   }, [index, phase]);
 
-  function advance() {
+  function advance(value: string | string[] | undefined) {
     interacted.current = true;
-    if (isLast) setPhase("email");
-    else setIndex(index + 1);
+    const skipped = !value?.length;
+
+    track("quiz_question_completed", {
+      question_id: question.id,
+      question_number: index + 1,
+      skipped,
+      // Free text can contain personal data, so it never goes to PostHog.
+      ...(!skipped && question.type !== "open" && { answer: value }),
+    });
+
+    if (isLast) {
+      const answered = Object.values({ ...answers, [question.id]: value }).filter((a) => a?.length);
+      track("quiz_completed", { answered_count: answered.length });
+      setPhase("email");
+    } else {
+      setIndex(index + 1);
+    }
   }
 
@@ -50,5 +66,5 @@
     advanceTimer.current = setTimeout(() => {
       advanceTimer.current = null;
-      advance();
+      advance(option);
     }, AUTO_ADVANCE_MS);
   }
@@ -66,5 +82,5 @@
     if (advanceTimer.current) return;
     setAnswers({ ...answers, [question.id]: undefined });
-    advance();
+    advance(undefined);
   }
 
@@ -84,6 +100,11 @@
     setSending(false);
 
-    if (result.ok) setPhase("done");
-    else setFailed(true);
+    if (result.ok) {
+      track("waitlist_submitted", { has_email: email !== "" });
+      setPhase("done");
+    } else {
+      track("waitlist_submit_failed", { reason: result.reason });
+      setFailed(true);
+    }
   }
 
@@ -149,5 +170,5 @@
               </button>
             ) : (
-              <button type="button" className="btn sm" onClick={advance}>
+              <button type="button" className="btn sm" onClick={() => advance(answer)}>
                 {isLast ? "Finish" : "Next"} <span className="ar">→</span>
               </button>
```

## Cek hasilnya

1. Jalankan `npm run build && npm start`, lalu buka `http://localhost:3000/?utm_source=test`.
2. Isi quiz sampai selesai. Di DevTools > Network, request `POST` ke `/e/` harus berstatus 200.
3. Di DevTools > Application, cookie dan local storage harus tetap kosong.
4. Di PostHog > **Activity**, urutan event harus sama dengan tabel di atas.
5. Pastikan email dan jawaban teks bebas tidak muncul di properti event mana pun.

## Dashboard yang disarankan

1. **Funnel utama** (jendela konversi 1 hari): `$pageview` → `quiz_question_completed` dengan `question_number = 1` → `quiz_completed` → `waitlist_submitted`. Breakdown per `utm_source` untuk membandingkan channel.
2. **Titik berhenti di quiz:** funnel `quiz_question_completed` untuk `question_number` 1 sampai 6.
3. **Minat pasar:** `quiz_question_completed` dengan `question_id = would_try`, breakdown `answer`.
4. **Pertanyaan yang sering dilewati:** filter `skipped = true`, breakdown `question_id`.
5. **Alert** bila `waitlist_submit_failed` lebih dari 0, karena artinya respons hilang.

Topik terpopuler butuh SQL insight karena jawabannya berupa array. Query ini belum dicoba di project sungguhan:

```sql
SELECT
  arrayJoin(JSONExtractArrayRaw(ifNull(toString(properties.answer), '[]'))) AS topic,
  count(DISTINCT distinct_id) AS visitors
FROM events
WHERE event = 'quiz_question_completed'
  AND properties.question_id = 'topics'
  AND timestamp > now() - INTERVAL 30 DAY
GROUP BY topic
ORDER BY visitors DESC
```

## Opsional

### Reverse proxy

Ad blocker bisa memblokir `posthog.com`, jadi sebagian pengunjung tidak terhitung. Proxy lewat domain sendiri mengurangi itu. Pertimbangkan dulu apakah melewati ad blocker sesuai dengan posisi brand ini. Panduan: [Next.js rewrites](https://posthog.com/docs/advanced/proxy/nextjs) atau [managed proxy](https://posthog.com/docs/advanced/proxy/managed-reverse-proxy).

Pastikan proxy meneruskan IP asli pengunjung. Hash harian dihitung dari IP, jadi kalau semua request terlihat dari satu IP, banyak pengunjung bisa terhitung sebagai satu orang.

### Alternatif dengan consent

Kalau butuh retention atau session replay, ganti ke `cookieless_mode: "on_reject"`, buat banner consent, dan panggil `posthog.opt_in_capturing()` atau `posthog.opt_out_capturing()` sesuai pilihan. Tidak ada event yang terkirim sebelum pengunjung memilih. Untuk session replay, hapus juga `disable_session_recording`, set `session_recording: { maskAllInputs: true }`, dan beri class `ph-no-capture` pada `textarea` dan form email.

## Troubleshooting

| Gejala | Penyebab yang mungkin |
| --- | --- |
| Request 200, tetapi event tidak muncul di PostHog | **Enable cookieless tracking** belum dinyalakan (langkah 1). Cek *ingestion warnings*. |
| Tidak ada request sama sekali | Token kosong saat build, atau diblokir ad blocker. |
| Tidak ada event dari Playwright atau browser headless | PostHog menyaring user agent bot. Khusus untuk test, set `opt_out_useragent_filter: true`. |
| Event gagal setelah memasang CSP | Tambahkan `https://*.posthog.com` ke `connect-src` dan `script-src`. |
| Token atau region tidak cocok | Host harus sesuai region project (`us` atau `eu`). |

## Referensi

- [PostHog: Next.js](https://posthog.com/docs/libraries/next-js)
- [PostHog: kontrol pengumpulan data](https://posthog.com/docs/privacy/data-collection)
- [PostHog: cookieless tracking dan batasannya](https://posthog.com/tutorials/cookieless-tracking)
- [Next.js: instrumentation-client](https://nextjs.org/docs/app/api-reference/file-conventions/instrumentation-client)
