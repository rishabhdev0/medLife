import { store } from "../game/store";
import { Wordmark, Doodle, DoodleScatter } from "./primitives";

export function LandingScreen() {
  return (
    <div className="screen" style={{ background: "var(--cream)" }}>
      {/* NAVBAR */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 36px",
          borderBottom: "3px solid var(--line)",
          background: "var(--cream)",
        }}
      >
        <Wordmark size={28} />

        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <a
            href="#how-it-works"
            style={{
              fontWeight: 700,
              color: "var(--ink)",
              textDecoration: "none",
            }}
          >
            How it works
          </a>
          <a
            href="#features"
            style={{
              fontWeight: 700,
              color: "var(--ink)",
              textDecoration: "none",
            }}
          >
            Features
          </a>
        </div>

        <button
          type="button"
          className="btn-plush primary"
          style={{ fontSize: 16, padding: "12px 22px" }}
          onClick={() => store.setScreen("mode")}
        >
          Try live →
        </button>
      </div>

      {/* BIG HERO — sun, clouds, medkit logo, tagline */}
      <div
        className="bg-peach-soft"
        style={{
          position: "relative",
          minHeight: "100vh",
          padding: "60px 36px 140px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <DoodleScatter
          items={[
            { kind: "cloud", x: 60, y: 40, size: 100, color: "#fff" },
            { kind: "cloud", x: "85%", y: 70, size: 130, color: "#fff" },
            { kind: "cloud", x: "92%", y: 20, size: 90, color: "#fff" },
            { kind: "sparkle", x: 180, y: 140, size: 32, color: "#FFD86B" },
             { kind: 'sparkle', x: '88%', y: 380, size: 26, color: '#fff' },
            { kind: 'leaf', x: '90%', y: 500, size: 34, color: 'var(--mint)', anim: 'drift' },
            { kind: 'pill', x: 200, y: 560, size: 60, anim: 'wobble' },
            { kind: 'stetho', x: '80%', y: 560, size: 50, color: 'var(--peach)' },
            {
              kind: "star",
              x: 90,
              y: 380,
              size: 38,
              color: "#FFD86B",
              anim: "wobble",
            },
            { kind: "heart", x: 130, y: 480, size: 40, color: "#F47A92" },
          ]}
        />

        <div
          style={{
            position: "relative",
            textAlign: "center",
            maxWidth: 900,
            margin: "0 auto",
          }}
        >
          <svg
            width="90"
            height="90"
            viewBox="0 0 120 120"
            style={{ margin: "0 auto 8px" }}
          >
            <g>
              {Array.from({ length: 12 }).map((_, i) => (
                <rect
                  key={i}
                  x="58"
                  y="6"
                  width="4"
                  height="14"
                  rx="2"
                  fill="#F5B73D"
                  stroke="var(--line)"
                  strokeWidth="2.5"
                  transform={`rotate(${i * 30} 60 60)`}
                />
              ))}
            </g>
            <circle
              cx="60"
              cy="60"
              r="32"
              fill="#FFD86B"
              stroke="var(--line)"
              strokeWidth="4"
            />
            <circle cx="50" cy="58" r="2.5" fill="var(--line)" />
            <circle cx="70" cy="58" r="2.5" fill="var(--line)" />
            <path
              d="M 50 68 Q 60 76 70 68"
              stroke="var(--line)"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          </svg>

          <div
            style={{
              fontFamily: "Nunito",
              fontWeight: 900,
              fontSize: 96,
              lineHeight: 1,
              letterSpacing: "-0.04em",
              color: "var(--cream)",
              WebkitTextStroke: "4px var(--line)",
              paintOrder: "stroke fill",
              textShadow: "0 6px 0 var(--line)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
            }}
          >
            med<span style={{ color: "var(--peach)" }}>Life</span>
            <Doodle kind="cross" size={50} color="#F47A92" />
          </div>

          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              color: "var(--ink)",
              background: "white",
              display: "inline-block",
              padding: "10px 22px",
              border: "3px solid var(--line)",
              borderRadius: "var(--r-pill)",
              boxShadow: "var(--plush-tiny)",
              marginTop: 24,
            }}
          >
            The clinic that lets you make every mistake before they count.
          </div>

          <div style={{ marginTop: 28 }}>
            <button
              type="button"
              className="btn-plush primary"
              style={{ fontSize: 20, padding: "18px 36px" }}
              onClick={() => store.setScreen("mode")}
            >
              ▸ Try it live
            </button>
          </div>
                    <div
            style={{
              marginTop: 36,
              display: 'flex',
              gap: 14,
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <span className="chip" style={{ background: 'white' }}>24 specialties</span>
            <span className="chip" style={{ background: 'white' }}>6 disease modules</span>
            <span className="chip" style={{ background: 'white' }}>AI-graded feedback</span>
            <span className="chip" style={{ background: 'white' }}>No signup needed</span>
          </div>

        </div>

        <svg
          style={{ position: "absolute", bottom: -2, left: 0, width: "100%" }}
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M 0 60 Q 300 0 600 50 T 1200 50 V 120 H 0 Z"
            fill="#A8E5C8"
            stroke="var(--line)"
            strokeWidth="4"
          />
        </svg>
      </div>

      {/* HERO — problem / fix */}
      <div
        style={{
          background: "linear-gradient(180deg, #FFE6D1 0%, #FFD0AE 100%)",
          padding: "64px 36px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 24,
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <div className="plush-lg" style={{ background: "white", padding: 32 }}>
          <span
            className="chip rose"
            style={{ marginBottom: 16, display: "inline-flex" }}
          >
            THE PROBLEM
          </span>
          <h2 style={{ fontSize: 36, marginTop: 16, marginBottom: 12 }}>
            Doctors are raised by experience.
          </h2>
          <div style={{ fontSize: 16, color: "var(--ink-2)", fontWeight: 600 }}>
            And experience is expensive and painful in real life.
          </div>
        </div>

        <div
          className="plush-lg"
          style={{ background: "var(--mint)", padding: 32 }}
        >
          <span
            className="chip"
            style={{ marginBottom: 16, display: "inline-flex" }}
          >
            THE FIX
          </span>
          <h2 style={{ fontSize: 36, marginTop: 16, marginBottom: 12 }}>
            An AI clinic, on demand.
          </h2>
          <div style={{ fontSize: 16, color: "var(--ink-2)", fontWeight: 600 }}>
            Practice the cases that build judgement — in your browser, before
            they cost a patient.
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div
        id="how-it-works"
        style={{
          background: "var(--cream)",
          padding: "64px 36px",
          maxWidth: 1200,
          margin: "0 auto",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <span className="chip peach" style={{ marginBottom: 16 }}>
            HOW IT WORKS
          </span>
          <h2 style={{ fontSize: 44, marginTop: 16 }}>
            Four steps, one clinic.
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 20,
          }}
        >
          {[
            {
              emoji: "🎙️",
              title: "You speak. The patient answers.",
              body: "Real-time voice. No buttons to hold, no waiting for the patient to type.",
              bg: "white",
            },
            {
              emoji: "🧠",
              title: "The patient is AI.",
              body: "Stays in character, hesitates, asks for clarification — like a person, not a chatbot.",
              bg: "white",
            },
            {
              emoji: "🩺",
              title: "You diagnose, treat, dispose.",
              body: "Take the history, order labs, read imaging, prescribe, write the disposition note.",
              bg: "white",
            },
            {
              emoji: "📋",
              title: "The attending grades you.",
              body: "A senior clinician reads your chart and writes a rubric — citing the actual published guideline you should have followed.",
              bg: "var(--butter)",
            },
          ].map((step, i) => (
            <div
              key={i}
              className="plush-lg"
              style={{
                background: step.bg,
                padding: 24,
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: -16,
                  left: 20,
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: i === 3 ? "var(--rose-deep)" : "var(--peach)",
                  border: "3px solid var(--line)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 900,
                  color: i === 3 ? "white" : "var(--ink)",
                }}
              >
                {i + 1}
              </div>

              <div style={{ fontSize: 32, marginTop: 12, marginBottom: 8 }}>
                {step.emoji}
              </div>
              <div style={{ fontWeight: 900, fontSize: 18, marginBottom: 8 }}>
                {step.title}
              </div>
              <div
                style={{ fontSize: 14, color: "var(--ink-2)", fontWeight: 600 }}
              >
                {step.body}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <div
        id="features"
        style={{
          background: "var(--butter)",
          padding: "64px 36px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 20,
            maxWidth: 1200,
            margin: "0 auto",
          }}
        >
          {[
            {
              tag: "ER MODE",
              tagClass: "peach",
              title: "Multi-bed shift",
              body: "New patients arrive at triage. Multiple beds run in parallel. Tests resolve over simulated minutes. You decide who to see next.",
              items: [
                "Real-time triage queue",
                "Concurrent voice conversations",
                "Time-pressure decision making",
              ],
            },
            {
              tag: "POLYCLINIC MODE",
              tagClass: "mint",
              title: "One outpatient at a time",
              body: "Calmer flow. Single patient, instant test resolution. Built for working through history-taking and reasoning without clock pressure.",
              items: [
                "Adult and pediatric patients",
                "Parent speaks for the child",
                "Three.js consult room",
              ],
            },
            {
              tag: "VOICE-FIRST",
              tagClass: "sky",
              title: "Talk like you would in clinic",
              body: "Open-ended questions. Interruptions handled. The patient hesitates, asks for clarification, shows worry — like a person, not a chatbot.",
              items: [
                "Streaming STT/TTS",
                "Patient persona prompt-cached",
                "Lip-sync-ready audio analyser",
              ],
            },
            {
              tag: "ATTENDING GRADER",
              tagClass: "rose",
              title: "Cited, structured, scored",
              body: "Three-domain rubric: Data Gathering, Clinical Management, Interpersonal. Verdicts from excellent to clear-fail. Every feedback bullet links back to a guideline excerpt.",
              items: [
                "NICE · ESC · AHA · GINA · GOLD",
                "No fabricated citations",
                "Saved to your training log",
              ],
            },
          ].map((card, i) => (
            <div
              key={i}
              className="plush-lg"
              style={{ background: "white", padding: 28 }}
            >
              <span
                className={`chip ${card.tagClass}`}
                style={{ marginBottom: 14, display: "inline-flex" }}
              >
                {card.tag}
              </span>
              <h3 style={{ fontSize: 24, marginTop: 14, marginBottom: 10 }}>
                {card.title}
              </h3>
              <div
                style={{
                  fontSize: 14,
                  color: "var(--ink-2)",
                  fontWeight: 600,
                  marginBottom: 16,
                }}
              >
                {card.body}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {card.items.map((item, j) => (
                  <div
                    key={j}
                    style={{
                      background: "var(--cream)",
                      border: "2.5px solid var(--line)",
                      borderRadius: 10,
                      padding: "10px 14px",
                      fontSize: 14,
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <span style={{ color: "var(--mint-deep)" }}>✓</span> {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FINAL CTA */}
      <div
        className="bg-peach-soft"
        style={{
          padding: "56px 36px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 24,
        }}
      >
        <div>
          <span
            className="chip butter"
            style={{ marginBottom: 12, display: "inline-flex" }}
          >
            READY?
          </span>
          <h2 style={{ fontSize: 40, marginTop: 12 }}>Walk into the clinic.</h2>
          <div
            style={{
              fontSize: 16,
              color: "var(--ink-2)",
              fontWeight: 600,
              marginTop: 8,
            }}
          >
            No signup. Mic permission, three minutes, your first patient is on
            the bench.
          </div>
        </div>

        <button
          type="button"
          className="btn-plush primary"
          style={{ fontSize: 18, padding: "18px 32px" }}
          onClick={() => store.setScreen("mode")}
        >
          Open medLife →
        </button>
      </div>

      {/* FOOTER */}
      <div
        style={{
          background: "var(--ink)",
          color: "var(--cream)",
          padding: "36px",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <Wordmark size={24} dark />
          <div style={{ fontSize: 13, fontWeight: 600, opacity: 0.8 }}>
            © 2026 medLife
          </div>
        </div>
      </div>
    </div>
  );
}
