<!-- ───────────── HERO: two screenshots above the title ───────────── -->
<table align="center">
  <tr>
    <td align="center" width="50%">
      <img src="public/images/MedLife.png" alt="medLife home" width="100%" /><br/>
      <sub><b>🏠 Home</b> · pick a case and start a session</sub>
    </td>
    <td align="center" width="50%">
      <img src="public/images/Profile.png" alt="medLife profile" width="100%" /><br/>
      <sub><b>👤 Profile</b> · daily goal, streak and rating</sub>
    </td>
  </tr>
</table>

<div align="center">

# 🩺 medLife

### Talk to the patient. Examine them in 3D. Get graded by an AI attending that cites real guidelines.

A voice-first clinical simulator for medical students and junior doctors — OSCE-style practice, open whenever you are.

[![React](https://img.shields.io/badge/React-18-61DAFB.svg?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-bundler-646CFF.svg?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-3D-000000.svg?style=flat&logo=three.js&logoColor=white)](https://threejs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-backend-009688.svg?style=flat&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![LiveKit](https://img.shields.io/badge/LiveKit-WebRTC-1F1F1F.svg?style=flat)](https://livekit.io/)
[![Claude](https://img.shields.io/badge/Claude-Managed%20Agents-D97757.svg?style=flat)](https://www.anthropic.com/)

![Cases](https://img.shields.io/badge/cases-246-0ea5e9?style=for-the-badge)
![Specialties](https://img.shields.io/badge/specialties-24-8b5cf6?style=for-the-badge)
![Tests](https://img.shields.io/badge/orderable_tests-86-10b981?style=for-the-badge)
![Criteria](https://img.shields.io/badge/rubric_criteria-2,745-f59e0b?style=for-the-badge)

<!-- <img src="public/images/demo.gif" alt="medLife demo" width="80%" /> -->

</div>

> ⚠️ **Training simulator only.** Every case is synthetic and doses are simplified. Nothing here is medical advice for real patients.

<!-- ───────────── CLICKABLE NAV BAR ───────────── -->
<p align="center">
  <a href="#why"><img src="https://img.shields.io/badge/Why-0f172a?style=flat-square" alt="Why"/></a>
  <a href="#tour"><img src="https://img.shields.io/badge/Screenshots-0f172a?style=flat-square" alt="Screenshots"/></a>
  <a href="#features"><img src="https://img.shields.io/badge/Features-0f172a?style=flat-square" alt="Features"/></a>
  <a href="#how"><img src="https://img.shields.io/badge/How_it_works-0f172a?style=flat-square" alt="How it works"/></a>
  <a href="#arch"><img src="https://img.shields.io/badge/Architecture-0ea5e9?style=flat-square" alt="Architecture"/></a>
  <a href="#grading"><img src="https://img.shields.io/badge/Grading-f59e0b?style=flat-square" alt="Grading"/></a>
  <a href="#voice"><img src="https://img.shields.io/badge/Voice-10b981?style=flat-square" alt="Voice"/></a>
  <br/>
  <a href="#decisions"><img src="https://img.shields.io/badge/Design_decisions-0f172a?style=flat-square" alt="Design decisions"/></a>
  <a href="#security"><img src="https://img.shields.io/badge/Security-ef4444?style=flat-square" alt="Security"/></a>
  <a href="#honest"><img src="https://img.shields.io/badge/Honest_gaps-6b7280?style=flat-square" alt="Honest gaps"/></a>
  <a href="#start"><img src="https://img.shields.io/badge/Quick_start-22c55e?style=flat-square" alt="Quick start"/></a>
  <a href="#config"><img src="https://img.shields.io/badge/Config-0f172a?style=flat-square" alt="Config"/></a>
  <a href="#trouble"><img src="https://img.shields.io/badge/Troubleshooting-0f172a?style=flat-square" alt="Troubleshooting"/></a>
  <a href="#roadmap"><img src="https://img.shields.io/badge/Roadmap-8b5cf6?style=flat-square" alt="Roadmap"/></a>
</p>

---

<a id="why"></a>
## 🎯 Why medLife

Medical students learn history-taking and clinical reasoning through **OSCE-style practice with standardised patients**. It works, but it is expensive, scheduled rarely, and requires you to be physically present.

medLife is a practice room that is open whenever you are. You walk into a 3D clinic, **talk to the patient out loud**, order tests, make a diagnosis and prescribe. Then an AI "attending" grades you against a structured rubric and tells you exactly what you missed, citing the guideline behind each point.

<table>
  <tr>
    <td width="33%" valign="top">
      <h4>🎙 Real-time voice</h4>
      Not a chatbox with a mic button — a streaming speech pipeline.
    </td>
    <td width="33%" valign="top">
      <h4>🔍 Auditable grading</h4>
      Every verdict quotes your action or words. Every citation is checked against a registry.
    </td>
  </tr>
</table>

<p align="right"><a href="#top">⬆ back to top</a></p>


<a id="features"></a>
## ✨ Features

| | |
|---|---|
| 🎙 **Voice consultation** | Speak naturally; the patient answers in a synthesised voice, in character |
| 🏥 **3D clinic** | Walk in, sit the patient down, examine them |
| 🩻 **Examine panel** | Structured history, 86 orderable tests, 26 treatments, diagnosis and prescriptions |
| 🧑‍⚕️ **AI attending** | Grades against a weighted rubric; every verdict has evidence |
| 📚 **Guideline citations** | NICE recommendations, shown only when they resolve to a real entry |
| 📈 **History** | Trends, recurring gaps and red-flag counts computed from your real results |
| 🚑 **ER triage** | One-shot ESI classification with red flags |

<p align="right"><a href="#top">⬆ back to top</a></p>

---

<a id="how"></a>
## 🔄 How It Works

One consultation, start to finish, takes about 10 minutes. **Click a stage to expand it.**

<div align="center">

**🗂 Pick** &nbsp;→&nbsp; **📋 Brief** &nbsp;→&nbsp; **🎙 Consult** &nbsp;→&nbsp; **✅ Wrap up** &nbsp;→&nbsp; **🧑‍⚕️ Graded** &nbsp;→&nbsp; **📈 Review**

</div>

<details>
<summary><b>1 · 🗂 Pick a case</b></summary>

- **You:** choose from 246 cases across 24 specialties, or take the next patient from the polyclinic.
- **App:** loads the case, its rubric and its gold-standard diagnosis.
</details>

<details>
<summary><b>2 · 📋 Read the brief</b></summary>

- **You:** see who is arriving and why.
- **App:** builds a patient persona from the case: what they know, hint at and hold back.
</details>

<details open>
<summary><b>3 · 🎙 Consult</b> (the main event)</summary>

- **You:** *speak* to the patient. Use the Examine panel to take history, order tests, give treatment, diagnose and prescribe.
- **App:** your voice goes through speech-to-text → Claude → text-to-speech. Test results appear instantly. Everything is logged.

> 💡 **Voice-only works.** You can run a full consultation just by talking. The transcript counts as evidence.
</details>

<details>
<summary><b>4 · ✅ Wrap up</b></summary>

- **You:** tick what you really did: summarised back, safety-netted, explored the patient's ideas, concerns and expectations.
- **App:** sends your ticks to the grader, so **only tick what you did**.
</details>

<details>
<summary><b>5 · 🧑‍⚕️ Get graded</b></summary>

- **You:** wait about a minute.
- **App:** the AI attending receives your actions **and your spoken transcript**, then scores every rubric criterion with evidence.
</details>

<details>
<summary><b>6 · 📈 Review</b></summary>

- **You:** read the debrief: rating, domain scores, per-criterion verdicts, safety breach, improvements, narrative.
- **App:** validates the result, checks citations, and saves the case to **History**.
</details>

<p align="right"><a href="#top">⬆ back to top</a></p>

---

<a id="arch"></a>
## 🏗 Architecture

Five layers. Secrets never leave the backend, and the browser only ever talks to the proxy or to LiveKit.

```mermaid
flowchart TB
    subgraph CLIENT["🖥  BROWSER · React 18 · TypeScript · Three.js"]
        direction LR
        SCR["📱 Screens<br/>14 views"]
        CLN["🏥 3D Clinic<br/>@react-three/fiber"]
        EXM["🩻 Examine tools<br/>history · tests · Rx"]
        STR["🗄 Store<br/>useSyncExternalStore<br/>+ History (localStorage)"]
        SCR --- CLN --- EXM
        EXM --> STR
    end

    EDGE{{"🛡 VERCEL EDGE<br/>adds x-medkit-auth"}}

    subgraph BACKEND["⚙️  FASTAPI PROXY · :8787 · holds every API key"]
        direction LR
        TOK["/voice/token"]
        AGT["/agent/*<br/>bootstrap · session · SSE"]
        PAT["/agent/patient/stream<br/>text fallback"]
        TRI["/triage<br/>ESI level"]
    end

    subgraph VOICE["🎙  REAL-TIME VOICE · separate Python worker"]
        direction LR
        LK(("LiveKit<br/>Cloud")) --> VAD["Silero<br/>VAD"] --> STT["Deepgram<br/>Nova-3"] --> HK["Claude<br/>Haiku 4.5"] --> TTS["Cartesia<br/>Sonic-2"]
    end

    subgraph AI["🧠  ANTHROPIC"]
        direction LR
        ATT["🧑‍⚕️ medkit-attending<br/>Opus 4.7 · Managed Agent"]
        TRG["🚑 Triage<br/>Opus 4.7"]
    end

    CLIENT ==>|"① HTTPS"| EDGE ==>|"② secret + origin check"| BACKEND
    CLIENT <==>|"③ WebRTC audio"| LK
    TOK -.->|"signs room token"| LK
    AGT ==>|"④ grading session"| ATT
    ATT ==>|"⑤ render_case_evaluation"| AGT
    PAT --> HK
    TRI --> TRG
    TTS ==>|"patient voice"| CLIENT

    classDef client fill:#dbeafe,stroke:#2563eb,color:#0b1b3a,stroke-width:2px;
    classDef edge fill:#fee2e2,stroke:#dc2626,color:#450a0a,stroke-width:2px;
    classDef api fill:#fef3c7,stroke:#d97706,color:#3b2300,stroke-width:2px;
    classDef voice fill:#d1fae5,stroke:#059669,color:#022c22,stroke-width:2px;
    classDef ai fill:#ede9fe,stroke:#7c3aed,color:#2e1065,stroke-width:2px;
    class SCR,CLN,EXM,STR client;
    class EDGE edge;
    class TOK,AGT,PAT,TRI api;
    class LK,VAD,STT,HK,TTS voice;
    class ATT,TRG ai;
    style CLIENT fill:#eff6ff,stroke:#2563eb,stroke-dasharray: 4 3
    style BACKEND fill:#fffbeb,stroke:#d97706,stroke-dasharray: 4 3
    style VOICE fill:#ecfdf5,stroke:#059669,stroke-dasharray: 4 3
    style AI fill:#f5f3ff,stroke:#7c3aed,stroke-dasharray: 4 3
```

<details>
<summary><b>🔎 Layer by layer</b> (click to expand)</summary>

| Layer | Tech | Job |
|---|---|---|
| **Frontend** | React 18 · TypeScript · Vite | Screens, state, exam tools |
| **3D scene** | Three.js via `@react-three/fiber` + `drei` | The clinic, the patient, the player |
| **State** | One `Store` class + `useSyncExternalStore` | No Redux/Zustand; one small, auditable store |
| **Voice transport** | LiveKit Cloud (WebRTC) via `livekit-client` | Mic and patient audio |
| **Voice worker** | Python `livekit-agents` | Silero VAD → Deepgram Nova-3 → Claude Haiku 4.5 → Cartesia Sonic-2 |
| **HTTP backend** | FastAPI | Mints LiveKit tokens, proxies the grading agent, keeps every key server-side |
| **Grader** | Claude **Opus 4.7** as a Managed Agent (`medkit-attending`) | Scores the encounter against the rubric |

</details>

<details>
<summary><b>🧭 Model routing</b> (click to expand)</summary>

| Call | Model | Why |
|---|---|---|
| Patient voice persona | Claude Haiku 4.5 | Fast and cheap; good enough for an in-character reply |
| `medkit-attending` grading | Claude **Opus 4.7** | Clinical reasoning; precision matters |
| ER triage classification | Claude Opus 4.7 | One-shot ESI level with red flags |

</details>

<details>
<summary><b>🚀 Deployment shape</b> (click to expand)</summary>

Frontend and Edge middleware on **Vercel**, FastAPI on **Render** (see `vercel.json` and `middleware.ts`), and the voice worker as a separate long-running process.

</details>

<p align="right"><a href="#top">⬆ back to top</a></p>

---

<a id="grading"></a>
## 🧪 The Grading Pipeline

```mermaid
sequenceDiagram
    autonumber
    participant U as 🧑 Trainee
    participant FE as 🖥 Debrief screen
    participant API as ⚙️ FastAPI proxy
    participant A as 🧑‍⚕️ Attending agent

    U->>FE: End consultation
    FE->>FE: Build debrief request
    FE->>API: Create session + send request
    API->>A: Forward to Managed Agent
    A-->>API: Stream events
    API-->>FE: SSE passthrough
    A->>FE: render_case_evaluation tool call
    Note over FE: Validate with Zod<br/>Check every citation
    FE->>FE: Save graded case to History
    FE-->>U: Show debrief
```

<details open>
<summary><b>📥 What the attending receives</b></summary>

Built in `src/agents/debriefRequest.ts`:

- the case summary and the gold-standard diagnosis,
- the **rubric** — three domains (`data_gathering`, `clinical_management`, `interpersonal`) plus optional safety-netting, each criterion with a weight and a precise definition of "met",
- a **registry slice** — only the guideline recommendations the rubric cites, which doubles as an allow-list,
- the **encounter log** — history questions, tests ordered (with timing), treatments, prescriptions, the submitted diagnosis and the **conversation transcript**.

</details>

<details>
<summary><b>📤 What it must return</b></summary>

A single `render_case_evaluation` tool call, validated field by field with Zod before the UI shows it:

| Field | Meaning |
|---|---|
| `global_rating` | `clear-fail` · `borderline` · `satisfactory` · `good` · `excellent` |
| `domain_scores` | `raw` / `max` / verdict for each of the three domains |
| `criteria[]` | Per criterion: `met` / `partially-met` / `missed`, **evidence**, optional `guideline_ref` |
| `safety_breach` | What was dangerous, with a citation — the narrative must lead with it |
| `highlights` / `improvements` | 1–3 each: real strengths, priority gaps |
| `narrative` | A senior clinician's teaching debrief — no praise sandwiches |

</details>

<details>
<summary><b>🎯 Scoring bands</b></summary>

`met` counts 1.0× its weight and `partially-met` counts 0.5×.

| Score ratio | Rating |
|---|---|
| ≥ 0.85 | 🟢 Excellent |
| ≥ 0.70 | 🟢 Good |
| ≥ 0.55 | 🟡 Satisfactory |
| ≥ 0.40 | 🟠 Borderline |
| below 0.40 | 🔴 Clear fail |

</details>

<details>
<summary><b>🛡 Guarantees</b></summary>

- **Cite, don't invent.** A `guideline_ref` is `guidelineId:recommendationId`. The agent may only use IDs from the registry slice it was given, and History shows a citation **only if it resolves to a real recommendation**.
- **Nothing is saved until grading succeeds.** If grading fails, the Debrief screen shows the real error and a **Retry grading** button.

</details>

<p align="right"><a href="#top">⬆ back to top</a></p>

---

<a id="voice"></a>
## 🎙 The Voice Patient

```mermaid
flowchart LR
    M(["🎤 Your microphone"]) ==>|WebRTC| LK(("LiveKit<br/>Cloud"))
    LK ==> VAD["Silero VAD<br/><sub>detects speech</sub>"]
    VAD ==> STT["Deepgram Nova-3<br/><sub>speech to text</sub>"]
    STT ==> LLM["Claude Haiku 4.5<br/><sub>patient persona</sub>"]
    LLM ==> TTS["Cartesia Sonic-2<br/><sub>text to speech</sub>"]
    TTS ==>|WebRTC| SP(["🔊 Patient voice"])
    STT -.->|transcript| TR[("📝 Transcript<br/>in the Store")]
    LLM -.->|transcript| TR

    classDef io fill:#dbeafe,stroke:#2563eb,color:#0b1b3a,stroke-width:2px;
    classDef step fill:#d1fae5,stroke:#059669,color:#022c22,stroke-width:2px;
    classDef store fill:#fef3c7,stroke:#d97706,color:#3b2300,stroke-width:2px;
    class M,SP,LK io;
    class VAD,STT,LLM,TTS step;
    class TR store;
```

- Each patient has a **persona** built from their case (`src/voice/patientPersona.ts`): what they know, what they hint at, and what they hold back until asked.
- A **text-chat fallback** (`/agent/patient/stream`, Server-Sent Events) keeps the patient usable if real-time voice is unavailable.
- The **transcript** is captured when you end the encounter and sent to the grader as evidence for data-gathering and interpersonal criteria.
- Ending a consultation triggers a spoken **farewell** before the debrief opens.

<p align="right"><a href="#top">⬆ back to top</a></p>

---

<a id="numbers"></a>
## 📊 By the Numbers

Counted directly from the repository data files.

| | Count |
|---|---:|
| Synthetic patient cases | **246** |
| Specialties | **24** (cardiology, neurology, psychiatry, paediatrics, obgyn, orthopaedics, …) |
| Orderable tests | **86** |
| Treatments | **26** |
| Rubric criteria (auto-generated per case) | **2,745** |
| Curated guidelines in the registry | **3** (NICE) · **22** recommendations |

<details>
<summary><b>📱 App screens</b></summary>

splash · onboarding · landing · home · mode select · GP room · case library · brief · encounter · end-confirm · debrief · history · agentic rounds · agent topology

</details>

---

<a id="decisions"></a>
## 🧠 Design Decisions

<details>
<summary><b>Click to see all 8 decisions and why</b></summary>

| Decision | Why |
|---|---|
| **Secrets only on the server** | The browser never sees an API key. Anthropic, LiveKit, Deepgram and Cartesia credentials live in `backend/.env.local`; the frontend talks to `/agent/*` and `/voice/*` on a proxy. |
| **Grade from structured evidence, not vibes** | The rubric defines exactly what "met" means; the agent must quote the trainee's action or words for every verdict. |
| **Validate the model's output** | A Zod schema mirrors the tool schema in `backend/server.py`. A malformed evaluation is rejected, not rendered. A test asserts the frontend and backend tool lists stay in sync. |
| **Show only citations that resolve** | `guidelineId:recId` is looked up in the registry. If it doesn't resolve, it isn't shown. |
| **A single small store** | One `Store` class with `useSyncExternalStore` — easy to reason about, and inspectable from the console in dev (`window.__store`). |
| **Two separate Python environments** | The FastAPI server and the LiveKit worker have very different dependency trees, so each gets its own venv. |
| **Stream-first, lossless reconnect** | The event-stream client opens the stream first, backfills missed events on reconnect and de-duplicates by event ID. |
| **The agent never holds the credential** | The EHR lookup demo keeps its token server-side (a "credential vault" pattern); neither the model nor the browser sees it. |

</details>

---

<a id="security"></a>
## 🔐 Security Model

<details open>
<summary><b>Four layers of protection</b></summary>

- **API keys are server-side only.** None are in the bundle.
- **Shared-secret gate.** In production, a Vercel Edge middleware attaches an `x-medkit-auth` header (from `BACKEND_SHARED_SECRET`) to `/agent/*` and `/voice/*` calls. The backend rejects anything else with `401`. Local dev origins are allow-listed.
- **Rate limiting** via SlowAPI (default 120 requests/minute per client address).
- **CORS** restricted to configured origins.
- **Token-free logs** for the EHR vault demo — it records *that* the vault was used and for which patient, never the token.

</details>

---

<a id="honest"></a>
## 🔍 Honest gaps

<details>
<summary><b>🐛 Bugs caught and fixed</b></summary>

Found by reading the code and testing, not by luck:

1. **Voice-only consultations were thrown away.** Only Examine-panel clicks counted as activity, so a purely spoken consultation ended in *"No active case to debrief"*. **Fix:** the transcript is captured, counts as activity, and is sent to the grader.
2. **History was hardcoded demo data.** New cases could never appear. **Fix:** it is now computed from real graded evaluations.
3. **History storage could fail silently.** Deleting the last entry never persisted, and a full `localStorage` dropped saves. **Fix:** empty lists are written correctly, and on a quota error the oldest entries are evicted, never the newest.
4. **A late error could hide a finished grade**, and a stalled stream left an endless spinner. **Fix:** a received evaluation always wins over a later error, and the debrief times out after 3 minutes with a **Retry grading** button.

</details>


<a id="start"></a>
## 🚀 Quick Start

**Prerequisites:** Node.js 22+ · Python 3.11+ · a modern browser with microphone permission (Chrome or Edge recommended).

<details>
<summary><b>🔑 API keys you need</b> (all stay server-side)</summary>

| Service | Used for | Get it |
|---|---|---|
| **Anthropic** | Attending grader + patient persona | [console.anthropic.com](https://console.anthropic.com) |
| **LiveKit Cloud** | WebRTC transport | [cloud.livekit.io](https://cloud.livekit.io) |
| **Deepgram** | Speech-to-text | [console.deepgram.com](https://console.deepgram.com) |
| **Cartesia** | Text-to-speech | [play.cartesia.ai](https://play.cartesia.ai) |

</details>

<details open>
<summary><b>1 · Install</b></summary>

```bash
# frontend
npm install

# backend — two separate virtual environments
cd backend

python -m venv .venv                 # FastAPI server
.venv/Scripts/python -m pip install -r requirements.txt

python -m venv .venv-voice           # LiveKit voice worker
.venv-voice/Scripts/python -m pip install -r voice_agent_requirements.txt
```

> macOS / Linux: replace `.venv/Scripts/python` with `.venv/bin/python`.

</details>

<details>
<summary><b>2 · Configure</b></summary>

```bash
cp backend/.env.example backend/.env.local
```

Fill in the keys (see [Config](#config)). Leave `MEDKIT_AGENT_ID` and `MEDKIT_ENV_ID` blank for now.

</details>

<details>
<summary><b>3 · Bootstrap the grading agent</b> (one time)</summary>

```bash
backend/.venv/Scripts/python backend/server.py

# in another terminal (the Origin header is required by the auth middleware):
curl -X POST http://127.0.0.1:8787/agent/bootstrap -H "Origin: http://localhost:5173"
```

**Windows PowerShell:**

```powershell
Invoke-RestMethod -Method Post -Uri http://127.0.0.1:8787/agent/bootstrap -Headers @{ Origin = 'http://localhost:5173' }
```

Copy the returned `agent_id` and `environment_id` into `backend/.env.local` as `MEDKIT_AGENT_ID` / `MEDKIT_ENV_ID`, then **restart the server**. Later runs reuse them.

</details>

<details open>
<summary><b>4 · Run (three terminals)</b></summary>

```bash
# 1 · frontend            → http://localhost:5173
npm run dev

# 2 · API backend         → http://127.0.0.1:8787
backend/.venv/Scripts/python backend/server.py

# 3 · voice worker        → logs "registered worker" when connected
backend/.venv-voice/Scripts/python backend/voice_agent.py dev
```

All three are needed for voice. Open **http://localhost:5173** and allow the microphone.

</details>

<details>
<summary><b>✅ Checks</b></summary>

```bash
npm run verify   # data integrity · triage priority · 3D scene · rubric citations
npm test         # custom-tool schema, loop and command tests
npm run build    # tsc + vite build
npm run preview  # preview the production build
```

</details>

<p align="right"><a href="#top">⬆ back to top</a></p>

---

<a id="config"></a>
## ⚙️ Config

All variables are read from `backend/.env.local` (restart the backend after editing).

<details>
<summary><b>Environment variables</b></summary>

| Variable | Required | Purpose |
|---|:---:|---|
| `ANTHROPIC_API_KEY` | ✅ | Grader and patient persona |
| `ANTHROPIC_BASE_URL` | ✅ | Leave **unset** to use Anthropic directly. If set, the gateway must implement the Managed Agents endpoints. |
| `MEDKIT_AGENT_ID` / `MEDKIT_ENV_ID` | after bootstrap | Cached IDs of the grading agent and its environment |
| `LIVEKIT_URL` / `LIVEKIT_API_KEY` / `LIVEKIT_API_SECRET` | ✅ (voice) | Room tokens and worker registration |
| `DEEPGRAM_API_KEY` | ✅ (voice) | Speech-to-text |
| `CARTESIA_API_KEY` | ✅ (voice) | Text-to-speech |
| `EHR_API_TOKEN` | ✅ | Credential-vault demo |
| `BACKEND_SHARED_SECRET` | production | Must match the secret set on the Vercel project |

</details>



<a id="structure"></a>
## 📁 Project Structure

<details>
<summary><b>Click to browse the repo layout</b></summary>

```
medlife/
├── src/
│   ├── App.tsx                 # screen router
│   ├── game/                   # Store, types, clinic definitions
│   ├── components/             # all screens + three/ (3D clinic, player, characters)
│   ├── agents/                 # grading client, tool schemas (Zod), debrief request builder
│   ├── voice/                  # LiveKit conversation, patient persona, conversation cache
│   └── data/                   # cases, rubrics, guidelines, tests, treatments, eval history
├── backend/
│   ├── server.py               # FastAPI: agent proxy, voice tokens, triage, vault demo
│   ├── voice_agent.py          # LiveKit worker: VAD → STT → Claude → TTS
│   └── tests/                  # backend tests
├── public/
│   └── images/                 # README screenshots (MedLife.png, Profile.png)
├── scripts/                    # verify/ (data checks) and test/ (node tests)
├── middleware.ts               # Vercel Edge: attaches the shared secret
└── vercel.json                 # rewrites to the backend
```

</details>

---

<a id="roadmap"></a>
## 🗺 Roadmap

- [ ] Expand the guideline registry (GINA, ESC, BSG) and link more rubric criteria to it
- [ ] Hosted database and accounts so History syncs across devices
- [ ] Update backend tests for the shared-secret middleware
- [ ] Close the event-stream connection cleanly when a debrief is cancelled
- [ ] Bundle the voice worker into a one-command deploy

<details>
<summary><b>📝 Notes for contributors</b></summary>

- **Windows group policy:** scripts call `node node_modules/<pkg>/bin/<entry>.js` instead of the `.bin` shims, because some corporate machines block `.exe` wrappers under `node_modules/`. Keep this pattern when adding scripts.
- **Prompt caching** is enabled on the patient-persona stream (`cache_control: ephemeral` on the system prompt). Do the same for new Claude calls.
- **Out of scope:** multi-agent handoffs, persistent user accounts, and anything claiming clinical accuracy.

</details>

---

<a id="credits"></a>
## 🙏 Credits & License

Built as a personal project exploring AI-driven clinical training simulations, adapted and extended with India-specific cases and localisation.

**License:** Private project. All rights reserved.

<div align="center">



<a href="#top">⬆ back to top</a>

</div>