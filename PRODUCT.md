# Rate My Rizz — Product Document

A product overview and technical guide for the **Rate My Rizz** web app, and considerations for adapting it for **iOS (Apple App Store) and Android (Google Play)**.

---

## 1. Product Overview

### What It Is

**Rate My Rizz** is a 30-second “rizz check” experience. The user records themselves (video + audio) while talking about a random date conversation topic. The app analyzes their face and speech and returns a **rizz score (0–100)**, a **rizz type** label, and a **savage, Gen Z–style written analysis** (roast/feedback).

### Core Value Proposition

- **Input:** 30-second selfie video + microphone while speaking to a prompt (“Your date is talking about [topic]”).
- **Output:** Numeric score, personality label, transcription of what they said, and an AI-generated “verdict” that roasts or praises their facial expressions, confidence, tension, smile, and how well they engaged with the topic.

### Target Use Case

- Fun, shareable “how’s my rizz?” feedback.
- Lighthearted practice for date/conversation energy (smile, confidence, expressiveness).
- Content for social media or friends.

---

## 2. User Flow

1. **Landing:** User sees “Rate My Rizz,” the current **random topic** (e.g. “weird food combinations”), and a “Get new topic” button.
2. **Topic (optional):** User can request a new topic from the server (OpenAI-generated).
3. **Record:** User taps **“Am I a rizzler?”** → camera + mic start; a 30-second countdown begins. They talk about the topic while looking at the camera.
4. **Processing:** After 30 seconds, recording stops. Client shows “Processing your rizz…” and sends video, audio, and precomputed face/speech data to the server.
5. **Results:** User sees:
   - **Score** (e.g. 73/100) and **rizz type** (e.g. “smooth operator”).
   - **What you said:** transcription (if audio was processed).
   - **The verdict:** long-form AI analysis (roast/feedback).
6. **Repeat:** User can get a new topic and run another 30-second check.

---

## 3. System Architecture

### High-Level Split

| Layer | Where It Runs | Responsibility |
|-------|----------------|----------------|
| **Client (browser)** | User’s device | Camera/mic, 30s recording, MediaPipe Face Mesh, AU/metrics per frame, audio tone (pitch/volume), upload to API |
| **Server (Next.js API)** | Backend (e.g. Vercel) | Whisper transcription, GPT-4 “rizz” analysis, random topic generation |

### Client-Side (Browser)

- **Camera & microphone:** `getUserMedia` for video (640×480) and audio.
- **Recording:** Two `MediaRecorder` instances (video → WebM/VP8, audio → WebM), 30 seconds.
- **Face analysis (only while recording):**
  - **MediaPipe Face Mesh** (from CDN): runs in the browser, outputs 468 facial landmarks per frame.
  - **Action Units (AUs):** `lib/auFeature.ts` — computes FACS-style AUs from landmarks (e.g. AU12 smile, AU06 cheek raiser, AU25/AU26 mouth, AU45 blink).
  - **Metrics:** `lib/metrics.ts` — head tilt, eye openness, smile/brow symmetry, mouth openness, tension index, confidence index.
- **Audio tone:** Web Audio API `AnalyserNode` → per-frame pitch (autocorrelation) and volume; stored with timestamps.
- **Payload to server:** Video blob, audio blob, JSON for: average/min/max/trends of AUs and metrics, frame count, **timestamped frames** (AUs + metrics + timestamp), **timestamped audio tone**, and the **topic** string.

### Server-Side (Next.js API Routes)

- **`POST /api/process`** (main flow):
  - Validates `OPENAI_API_KEY`, parses multipart form (video, audio, AUs, metrics, topic, timestamped data, etc.).
  - Transcribes audio with **OpenAI Whisper** (`verbose_json`, word-level timestamps).
  - If face data is missing/invalid → 400 with message to show face clearly.
  - Calls **`interpretExpression()`** in `lib/openai.ts` with:
    - AUs and metrics (avg/min/max/trends),
    - Transcription and topic,
    - Optional **time-aligned** data: words with timestamps, timestamped facial frames, timestamped audio tone.
  - Returns: `transcription`, `score`, `rizzType`, `analysis`, plus optional debug (aus, metrics, processingTime).

- **`POST /api/skip-audio`** (fallback):
  - Same as above but **no video/audio upload**, no Whisper. Uses only AUs, metrics, and topic.
  - Used when the main `/api/process` request fails (e.g. timeout or network) so the user still gets a facial-only “rizz” result.

- **`GET /api/random-topic`**:
  - Calls **`generateRandomDateTopic()`** in `lib/openai.ts` (GPT with a random category) and returns a short topic string (e.g. “weird food combinations and guilty pleasures”).

### OpenAI Usage (`lib/openai.ts`)

- **`interpretExpression(aus, metrics, transcription?, topic?, temporalData?, timeAlignedData?)`**
  - Builds a long **system/user prompt** that:
    - Defines the persona (brutal Gen Z roaster, no technical AU terms in the final text).
    - Injects scenario: “Your date is talking about [topic].”
    - Injects average AUs and metrics, and optional temporal (min/max/trends) and time-aligned (words + face + tone over time) data.
    - Includes detailed scoring rules (e.g. AU12 for smile, tension_index, confidence_index, mouth openness, speech vs. silence).
    - Asks for: one numeric **score (0–100)**, a **rizz type** string, and an **analysis** paragraph.
  - Calls OpenAI Chat Completions (GPT-4), parses score/type/analysis from the response, returns `{ score, rizzType, analysis }`.

- **`generateRandomDateTopic()`**
  - Picks a random category (e.g. “weird food combinations”, “dating app experiences”), calls GPT with strict format (1–10 words, lowercase, no quotes), returns the topic string.

---

## 4. Data Models (Conceptual)

### Action Units (AUs) — from `auFeature.ts`

| AU   | Name / role |
|------|------------------|
| AU01 | Inner brow raiser (surprise) |
| AU02 | Outer brow raiser |
| AU04 | Brow lowerer (tension/anger) |
| AU06 | Cheek raiser (genuine smile) |
| AU07 | Lid tightener (eye tension) |
| AU09 | Nose wrinkler (disgust) |
| AU10 | Upper lip raiser |
| AU12 | Lip corner puller (smile) |
| AU14 | Dimpler |
| AU17 | Chin raiser |
| AU23 | Lip tightener |
| AU24 | Lip pressor |
| AU25 | Lips part |
| AU26 | Jaw drop |
| AU45 | Blink |

Values are 0–1 (intensity). Sent as per-frame then aggregated (avg/min/max/trends) on the client.

### Psychological Metrics — from `metrics.ts`

| Metric | Meaning |
|--------|--------|
| `head_tilt` | Head angle (degrees) |
| `eye_openness` | 0–1, eye engagement/alertness |
| `smile_symmetry` | 0–1, smile genuineness |
| `brow_symmetry` | 0–1 |
| `mouth_openness` | 0–1, expressiveness |
| `tension_index` | 0–1, facial tension |
| `confidence_index` | 0–1, derived from smile symmetry, eye openness, (1 − tension) |

### Time-Aligned Data (Optional)

- **Words:** `{ word, start, end }[]` from Whisper.
- **Frames:** `{ aus, metrics, timestamp }[]` (timestamp in seconds from recording start).
- **Audio tone:** `{ pitch, volume, timestamp }[]` (client-side).

The model uses these to correlate “what they said” with “face and tone at that moment” for the verdict.

---

## 5. Tech Stack Summary

| Area | Technology |
|------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Face mesh | MediaPipe Face Mesh (browser, CDN) |
| Camera | MediaPipe Camera utils + `getUserMedia` |
| Recording | MediaRecorder (video WebM/VP8, audio WebM) |
| Audio analysis | Web Audio API (AnalyserNode, pitch via autocorrelation) |
| Backend APIs | Next.js Route Handlers (`/api/process`, `/api/skip-audio`, `/api/random-topic`) |
| AI | OpenAI: Whisper (transcription), GPT-4 (analysis + topic) |
| Styling | Tailwind CSS |

---

## 6. Environment & Configuration

- **Required:** `OPENAI_API_KEY` (for Whisper, GPT-4 for analysis, GPT for random topic).
- **Optional:** None for core flow. Deployment (e.g. Vercel) needs `OPENAI_API_KEY` in env.

---

## 7. Cross-Platform: iOS + Android

Building for **both Apple App Store and Google Play** lets you reuse one backend and choose either a single codebase (cross-platform) or two native apps. Below: shared strategy, then platform-specific notes.

### 7.1 One Backend, Two (or One) Clients

- **Server:** Your existing Next.js API (or a standalone backend) stays the same. Both iOS and Android apps call the same endpoints: `POST /api/process`, `POST /api/skip-audio`, `GET /api/random-topic`.
- **Contract:** Define one request/response shape that works for both platforms (e.g. multipart with video + audio + JSON, or audio-only for skip-audio). The server should accept common formats from either OS (see 7.5).

### 7.2 Cross-Platform vs Native

| Approach | Pros | Cons |
|----------|------|------|
| **React Native / Expo** | One JS/TS codebase; can reuse `lib/auFeature.ts` and `lib/metrics.ts` if you run MediaPipe or a compatible face pipeline in RN. Good for one team. | MediaPipe/camera integration is platform-specific; may need native modules for camera and face. |
| **Flutter** | One codebase (Dart), strong UI, good performance. MediaPipe has Flutter plugins. | AU/metrics logic must be ported from TS to Dart (or call platform channels to native). |
| **Kotlin + Swift (two native apps)** | Best performance and platform fit; full access to Android MediaPipe and iOS Vision. | Two codebases; AU/metrics (and any shared logic) maintained in two places or in a shared library. |

**Recommendation for Rate My Rizz:** If you want maximum code reuse and already know React/TypeScript, **React Native/Expo** is a strong fit: you can share types and API client logic, and eventually share or adapt `auFeature`/`metrics` if you bring MediaPipe (or a bridge to native face SDKs) into the app. Flutter is a good alternative if you prefer Dart and want a single UI layer. Native (Kotlin + Swift) is best if you prioritize platform polish and are fine maintaining two codebases.

### 7.3 Shared Backend & API

- **Hosting:** Keep Next.js on Vercel (or similar). No CORS issues for native apps (they are not browsers). If you add a web dashboard later, configure CORS for that origin.
- **Auth:** If you add API keys or user login, use the same auth mechanism for iOS and Android (e.g. Bearer token, or SDK-based auth). Avoid embedding secret API keys in the app binary.
- **Versioning:** Consider an `Accept` header or `?v=1` (or an API version path) so you can evolve the API without breaking older app versions.

### 7.4 Face & Audio: On-Device vs Server (Both Platforms)

- **Option A — On-device face (both platforms):**
  - **Android:** MediaPipe Face Mesh is well supported (Java/Kotlin). You can port `lib/auFeature.ts` and `lib/metrics.ts` to Kotlin (or run JS via a bridge if using React Native).
  - **iOS:** Use Vision (VNFaceObservation) or a third-party landmark SDK; then port or reimplement AU/metrics for that landmark set. Alternatively, use a cross-platform solution (e.g. React Native + a native MediaPipe or face module on both sides).
  - **Audio:** On-device pitch/volume is optional on both; you can send only the audio file and rely on Whisper + server-side time alignment.
- **Option B — Server-side face:** App sends only **video + audio** (or video for face, audio for Whisper). Server runs face detection/landmarks (e.g. MediaPipe or another model), computes AUs/metrics, then runs `interpretExpression`. Same flow for iOS and Android; higher server cost and latency, simpler apps.

### 7.5 Data Upload (iOS + Android)

- **Video:**
  - **iOS:** Typically MOV/H.264 or HEVC. Android: often MP4/H.264 or WebM.
  - **Server:** Accept multiple formats (e.g. `.mov`, `.mp4`, `.webm`) for the “video” part of `/api/process`. If you do server-side face, ensure your pipeline supports these (e.g. ffmpeg or a library that reads them).
- **Audio:** iOS often M4A/AAC; Android often WebM/Opus or M4A. **Whisper** accepts common formats (mp3, mp4, mpeg, mpga, m4a, wav, webm). Server should accept at least mp4/m4a and webm for audio.
- **Payload size:** 30s can be 5–20 MB depending on resolution and codec. Compress on device when possible; show a “Best on Wi‑Fi” or “Large upload” hint on both platforms.

### 7.6 Permissions & Privacy (Both Platforms)

- **Camera & microphone:** Required on both. One **privacy policy** can cover iOS and Android; link it from both store listings and from in-app settings.
- **iOS:** `NSCameraUsageDescription`, `NSMicrophoneUsageDescription` in Info.plist; describe clearly in App Store Connect.
- **Android:** `CAMERA` and `RECORD_AUDIO` in `AndroidManifest.xml`; for Android 6+ request at runtime. Declare in Play Console and in the app’s permission UX.
- **Policy content:** Camera/mic usage, that recording is uploaded for transcription and analysis, use of OpenAI (Whisper + GPT), and that you don’t use data for training (if applicable).

### 7.7 Store-Specific Notes

| Topic | Apple App Store | Google Play |
|-------|------------------|-------------|
| **Content / roast tone** | Can be strict on harsh or personalized criticism. Consider a “Gentle vs Full roast” toggle and age rating (e.g. 12+ or 17+). | Generally more permissive; still apply age rating and content warnings. |
| **Age rating** | Set in App Store Connect (e.g. 12+ for mild roasts, 17+ if language is strong). | Set in Play Console (e.g. Teen or Mature). |
| **Monetization** | IAP/subscriptions via App Store; follow Apple’s guidelines and use StoreKit. | IAP via Google Play Billing; document in Play Console. |
| **Review** | Human review; approval can take days. Avoid placeholder or test content in production. | Human review; often faster; ensure policy compliance. |

### 7.8 Suggested Cross-Platform Implementation Order

1. **Backend:** Extend `/api/process` (and optionally `/api/skip-audio`) to accept **both** iOS and Android upload formats (MOV/MP4/WebM for video; M4A/WebM/etc. for audio). Add a small test script or Postman collection that simulates both client payloads.
2. **Single client first:** Build one app (e.g. React Native for both, or start with Android or iOS) that implements: permissions → 30s record → upload → show score, rizz type, transcription, verdict + “Get new topic.”
3. **Face pipeline:** Either port on-device AUs/metrics to that client (and to the second platform if using two native apps) or move face analysis to the server and send only video/audio.
4. **Second platform:** If using two native codebases, build the other (Kotlin or Swift) with the same API contract and UX. If using React Native/Flutter, fix platform-specific bugs and test on both.
5. **Polish:** Error handling, timeouts, offline messaging, and optional on-device audio metrics. Ensure “skip-audio” fallback works on both.
6. **Stores:** Publish privacy policy, prepare store listings (screenshots, descriptions) for **both** Apple and Google, set age ratings, and submit.

---

## 8. File Reference

| Path | Purpose |
|------|--------|
| `app/page.tsx` | Main UI: camera, record button, topic, countdown, results (score, type, transcription, verdict) |
| `app/api/process/route.ts` | POST: video + audio + face/speech JSON → Whisper + `interpretExpression` → score/type/analysis |
| `app/api/skip-audio/route.ts` | POST: AUs + metrics + topic only → `interpretExpression` (no Whisper) |
| `app/api/random-topic/route.ts` | GET: returns one OpenAI-generated topic |
| `lib/openai.ts` | `interpretExpression()`, `generateRandomDateTopic()`, OpenAI client and prompts |
| `lib/auFeature.ts` | `computeAUs(landmarks, width, height)` → AU map |
| `lib/metrics.ts` | `computeMetrics(landmarks, width, height)` → metrics map |

---

## 9. Summary

**Rate My Rizz** records 30 seconds of the user’s face and voice, runs real-time face analysis (MediaPipe → AUs and metrics) in the browser, then sends recording + aggregates + optional time-aligned data to a Next.js backend. The backend transcribes with Whisper and runs a GPT-4 “rizz” analysis to produce a score, label, and roast-style verdict.

For **iOS and Android**, use one backend and one or two clients: **React Native/Expo** or **Flutter** for a single codebase, or **native (Swift + Kotlin)** for best platform fit. The server can stay as-is; extend it to accept both iOS and Android video/audio formats. Handle permissions and privacy the same conceptually on both platforms, with one privacy policy. Pay attention to each store’s content and age-rating rules, and to optional on-device vs. server-side face analysis when going cross-platform.
