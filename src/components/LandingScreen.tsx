import { useEffect, useRef, useState, type ReactNode } from "react";
import { store } from "../game/store";
import { Wordmark, Doodle, DoodleScatter } from "./primitives";
import { CASES } from "../data/cases";

const STEPS = [
  { emoji: "🎙️", title: "You speak. The patient answers.", body: "Real-time voice. No buttons to hold, no waiting for the patient to type.", bg: "white" },
  { emoji: "🧠", title: "The patient is AI.", body: "Stays in character, hesitates, asks for clarification, like a person and not a chatbot.", bg: "white" },
  { emoji: "🩺", title: "You diagnose, treat, dispose.", body: "Take the history, order tests, read imaging, prescribe and write the disposition.", bg: "white" },
  { emoji: "📋", title: "The attending grades you.", body: "After the visit, a separate grading agent scores you against a rubric and links management advice to guideline excerpts.", bg: "var(--butter)" },
];

const FEATURES = [
  {
    tag: "ER mode", tone: "peach", icon: "cross", title: "Multi-bed shift",
    body: "New patients arrive at triage. Multiple beds run in parallel. Tests resolve over simulated minutes. You decide who to see next.",
    items: ["Real-time triage queue", "Several voice conversations at once", "Decisions under time pressure"],
  },
  {
    tag: "Polyclinic mode", tone: "mint", icon: "stetho", title: "One outpatient at a time",
    body: "A calmer flow with a single patient and instant test results, built for history-taking and reasoning without clock pressure.",
    items: ["Adult and paediatric patients", "A parent speaks for the child", "A 3D consultation room"],
  },
  {
    tag: "Voice first", tone: "sky", icon: "sparkle", title: "Talk like you would in clinic",
    body: "Open-ended questions work. The patient hesitates, asks what you mean and shows worry, like a person and not a chatbot.",
    items: ["Streaming speech-to-text and text-to-speech", "The patient stays in character", "Replies typically begin in 1 to 2 seconds in early tests"],
  },
  {
    tag: "Attending grader", tone: "rose", icon: "star", title: "Scored, structured, traceable",
    body: "A three-domain rubric: data gathering, clinical management and interpersonal skills, with a verdict from excellent to clear fail.",
    items: ["Management feedback links to guideline excerpts where one exists", "Citations are looked up from a fixed registry, not typed freely", "Reviews are saved in your browser"],
  },
];

const FAQ = [
  { q: "Who is it for?", a: "Medical students practising history-taking, communication and clinical reasoning before they meet real patients." },
  { q: "Can I trust the feedback?", a: "Treat it as a practice aid. Management feedback is tied to a fixed guideline registry, but not every entry has been checked by a clinician yet, and the grader can still make mistakes. Always confirm with your teachers and current guidelines." },
  { q: "Does it replace real patients?", a: "No. medLife is for rehearsal. It does not replace supervised clinical training or give medical advice." },
  { q: "What happens to my data?", a: "Your past reviews are stored in your own browser. Your voice is processed by the speech and AI services that run the conversation, so avoid sharing real personal details." },
  { q: "What do I need?", a: "A modern browser, a microphone and an internet connection. No signup." },
];

/* fades and lifts its children in when they scroll into view */
function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!el || reduce || typeof IntersectionObserver === "undefined") return setShown(true);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setShown(true);
        io.disconnect();
      }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ opacity: shown ? 1 : 0, transform: shown ? "none" : "translateY(26px)", transition: `opacity 600ms ${delay}ms ease, transform 600ms ${delay}ms cubic-bezier(.3,1.3,.5,1)` }}>
      {children}
    </div>
  );
}

/* wavy edge between two sections, drawn in the same outline style as the hero */
function Wave({ from, to }: { from: string; to: string }) {
  return (
    <div style={{ background: from, lineHeight: 0 }} aria-hidden="true">
      <svg viewBox="0 0 1200 70" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 56 }}>
        <path d="M 0 36 Q 300 -4 600 30 T 1200 30 V 70 H 0 Z" fill={to} />
        <path d="M 0 36 Q 300 -4 600 30 T 1200 30" fill="none" stroke="var(--line)" strokeWidth="4" />
      </svg>
    </div>
  );
}

const sectionTag = { fontSize: 15 } as const;

export function LandingScreen() {
  const [faq, setFaq] = useState<number | null>(0);
  const specialties = new Set(CASES.map((c) => c.clinic)).size;
  const go = () => store.setScreen("mode");

  return (
    <div className="screen" style={{ background: "var(--cream)" }}>
      <style>{`
        html { scroll-behavior: smooth; }
        .land-skip { position: absolute; left: -999px; top: 8px; z-index: 50; background: white; padding: 8px 14px; border: 3px solid var(--line); border-radius: 12px; font-weight: 800; }
        .land-skip:focus { left: 12px; }
        .land-link { font-weight: 700; color: var(--ink); text-decoration: none; padding: 6px 4px; }
        .land-link:hover { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 6px; text-decoration-color: var(--peach); }
        .land-wrap button:focus-visible, .land-wrap a:focus-visible { outline: 4px solid var(--sky-deep); outline-offset: 3px; }
        .land-grid { display: grid; gap: 20px; }
        .land-2 { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }
        .land-4 { grid-template-columns: repeat(auto-fit, minmax(235px, 1fr)); }
        .land-feat { grid-template-columns: repeat(2, 1fr); }
        @media (max-width: 860px) { .land-feat { grid-template-columns: 1fr; } }
        @media (max-width: 860px) { .land-nav-links { display: none !important; } }
        @media (max-width: 640px) { .land-nav-cta { display: none !important; } }
        @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
      `}</style>
      <a className="land-skip" href="#how-it-works">Skip to content</a>

      {/* NAVBAR */}
      <header style={{ position: "sticky", top: 0, zIndex: 30, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 200px 12px 36px", borderBottom: "3px solid var(--line)", background: "var(--cream)" }}>
        <Wordmark size={28} />
        <nav className="land-nav-links" style={{ display: "flex", alignItems: "center", gap: 28 }} aria-label="Sections">
          <a className="land-link" href="#how-it-works">How it works</a>
          <a className="land-link" href="#features">Features</a>
          <a className="land-link" href="#faq">FAQ</a>
        </nav>
        <button type="button" className="btn-plush primary land-nav-cta" style={{ fontSize: 16, padding: "10px 22px" }} onClick={go}>Try live →</button>
      </header>

      <main className="land-wrap">
        {/* HERO */}
        <section className="bg-peach-soft" style={{ position: "relative", minHeight: "100vh", padding: "56px 36px 150px", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <DoodleScatter
            items={[
              { kind: "cloud", x: 60, y: 40, size: 100, color: "#fff" },
              { kind: "cloud", x: "85%", y: 70, size: 130, color: "#fff" },
              { kind: "cloud", x: "92%", y: 20, size: 90, color: "#fff" },
              { kind: "sparkle", x: 180, y: 140, size: 32, color: "#FFD86B" },
              { kind: "sparkle", x: "88%", y: 380, size: 26, color: "#fff" },
              { kind: "leaf", x: "90%", y: 500, size: 34, color: "var(--mint)", anim: "drift" },
              { kind: "pill", x: 200, y: 560, size: 60, anim: "wobble" },
              { kind: "stetho", x: "80%", y: 560, size: 50, color: "var(--peach)" },
              { kind: "star", x: 90, y: 380, size: 38, color: "#FFD86B", anim: "wobble" },
              { kind: "heart", x: 130, y: 480, size: 40, color: "#F47A92" },
            ]}
          />
          <div style={{ position: "relative", textAlign: "center", maxWidth: 900, margin: "0 auto" }}>
            <svg className="floaty" width="90" height="90" viewBox="0 0 120 120" style={{ margin: "0 auto 8px", display: "block" }} aria-hidden="true">
              {Array.from({ length: 12 }).map((_, i) => (
                <rect key={i} x="58" y="6" width="4" height="14" rx="2" fill="#F5B73D" stroke="var(--line)" strokeWidth="2.5" transform={`rotate(${i * 30} 60 60)`} />
              ))}
              <circle cx="60" cy="60" r="32" fill="#FFD86B" stroke="var(--line)" strokeWidth="4" />
              <circle cx="50" cy="58" r="2.5" fill="var(--line)" />
              <circle cx="70" cy="58" r="2.5" fill="var(--line)" />
              <path d="M 50 68 Q 60 76 70 68" stroke="var(--line)" strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>

            <h1 style={{ fontFamily: "Nunito", fontWeight: 900, fontSize: "clamp(56px, 11vw, 96px)", lineHeight: 1, letterSpacing: "-0.04em", color: "var(--cream)", WebkitTextStroke: "4px var(--line)", paintOrder: "stroke fill", textShadow: "0 6px 0 var(--line)", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, margin: 0 }}>
              med<span style={{ color: "var(--peach)" }}>Life</span>
              <Doodle kind="cross" size={50} color="#F47A92" />
            </h1>

            <p style={{ fontSize: 20, fontWeight: 700, background: "white", display: "inline-block", padding: "10px 22px", border: "3px solid var(--line)", borderRadius: "var(--r-pill)", boxShadow: "var(--plush-tiny)", margin: "24px 0 0" }}>
              The clinic that lets you make every mistake before they count.
            </p>

            <div style={{ marginTop: 26, display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <button type="button" className="btn-plush primary breathe" style={{ fontSize: 20, padding: "18px 36px" }} onClick={go}>▸ Try it live</button>
              <a href="#how-it-works" className="btn-plush ghost" style={{ fontSize: 18, padding: "16px 28px", textDecoration: "none", color: "var(--ink)" }}>See how it works</a>
            </div>

            <div style={{ marginTop: 28, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <span className="chip" style={{ background: "white" }}>{CASES.length} cases</span>
              <span className="chip" style={{ background: "white" }}>{specialties} specialties</span>
              <span className="chip" style={{ background: "white" }}>AI-graded feedback</span>
              <span className="chip" style={{ background: "white" }}>No signup needed</span>
            </div>

            {/* a peek at the product, so the page shows what it sells */}
            <div className="plush-lg" style={{ maxWidth: 500, margin: "34px auto 0", background: "white", padding: 18, textAlign: "left", transform: "rotate(-0.6deg)" }}>
              <div style={{ fontWeight: 800, fontSize: 12, color: "var(--ink-2)", marginBottom: 10 }}>Example consultation</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ alignSelf: "flex-end", background: "var(--mint)", border: "3px solid var(--line)", borderRadius: 16, padding: "8px 12px", fontWeight: 700, fontSize: 14 }}>What brings you in today?</div>
                <div style={{ alignSelf: "flex-start", background: "var(--cream)", border: "3px solid var(--line)", borderRadius: 16, padding: "8px 12px", fontWeight: 700, fontSize: 14 }}>My pharmacist said my blood pressure is too high. I feel fine.</div>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 12 }}>
                <span className="chip peach" style={{ fontSize: 11 }}>Data gathering</span>
                <span className="chip mint" style={{ fontSize: 11 }}>Clinical management</span>
                <span className="chip sky" style={{ fontSize: 11 }}>Interpersonal</span>
              </div>
            </div>
          </div>
          <svg style={{ position: "absolute", bottom: -2, left: 0, width: "100%" }} viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M 0 60 Q 300 0 600 50 T 1200 50 V 120 H 0 Z" fill="#A8E5C8" />
            <path d="M 0 60 Q 300 0 600 50 T 1200 50" fill="none" stroke="var(--line)" strokeWidth="4" />
          </svg>
        </section>
        <Wave from="#A8E5C8" to="#FFE6D1" />

        {/* PROBLEM / FIX */}
        <section style={{ background: "linear-gradient(180deg, #FFE6D1 0%, #FFD0AE 100%)", padding: "28px 36px 40px" }}>
          <div className="land-grid land-2" style={{ maxWidth: 1200, margin: "0 auto", gap: 24 }}>
            <Reveal>
              <div className="plush-lg" style={{ background: "white", padding: 32, height: "100%" }}>
                <span className="chip rose">The problem</span>
                <h2 style={{ fontSize: 36, margin: "16px 0 12px" }}>Doctors are raised by experience.</h2>
                <p style={{ fontSize: 16, color: "var(--ink-2)", fontWeight: 600, margin: 0 }}>
                  And experience is expensive and painful in real life. Standardised patients are costly to schedule, so most students get only a few real practice conversations before graduating.
                </p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 18 }}>
                  <span className="chip rose">Few practice sessions</span>
                  <span className="chip butter">Costly to schedule</span>
                  <span className="chip">Mistakes hurt real people</span>
                </div>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="plush-lg" style={{ background: "var(--mint)", padding: 32, height: "100%" }}>
                <span className="chip">The fix</span>
                <h2 style={{ fontSize: 36, margin: "16px 0 12px" }}>An AI clinic, on demand.</h2>
                <p style={{ fontSize: 16, color: "var(--ink-2)", fontWeight: 600, margin: 0 }}>
                  Practise the cases that build judgement, in your browser and as often as you like, before they cost a patient.
                </p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 18 }}>
                  <span className="chip">Practise any time</span>
                  <span className="chip butter">In your browser</span>
                  <span className="chip rose">Feedback after every case</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
        <Wave from="#FFD0AE" to="#f7faf9" />

        {/* HOW IT WORKS */}
        <section id="how-it-works" style={{ background: "var(--cream)", padding: "40px 36px 56px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <Reveal>
              <div style={{ textAlign: "center", marginBottom: 44 }}>
                <span className="chip peach" style={sectionTag}>How it works</span>
                <h2 style={{ fontSize: 44, marginTop: 16 }}>Four steps, one clinic.</h2>
              </div>
            </Reveal>
            <div className="land-grid land-4" style={{ paddingTop: 12 }}>
              {STEPS.map((s, i) => (
                <Reveal key={s.title} delay={i * 110}>
                  <div className="plush-lg tap" style={{ background: s.bg, padding: 24, position: "relative", height: "100%" }}>
                    <div style={{ position: "absolute", top: -16, left: 20, width: 36, height: 36, borderRadius: "50%", background: i === 3 ? "var(--rose-deep)" : "var(--peach)", border: "3px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: i === 3 ? "white" : "var(--ink)" }}>{i + 1}</div>
                    <div aria-hidden="true" style={{ width: 58, height: 58, borderRadius: "50%", border: "3px solid var(--line)", background: ["var(--mint)", "var(--sky)", "var(--peach)", "var(--rose)"][i], display: "grid", placeItems: "center", fontSize: 28, margin: "12px 0 12px", boxShadow: "var(--plush-tiny)" }}>{s.emoji}</div>
                    <div style={{ fontWeight: 900, fontSize: 18, marginBottom: 8 }}>{s.title}</div>
                    <div style={{ fontSize: 14, color: "var(--ink-2)", fontWeight: 600 }}>{s.body}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <Wave from="#f7faf9" to="#ffd86b" />

        {/* FEATURES */}
        <section id="features" style={{ background: "var(--butter)", padding: "40px 36px 56px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <Reveal>
              <h2 style={{ fontSize: 40, textAlign: "center", marginBottom: 32 }}>Built for practice, not for show.</h2>
            </Reveal>
            <div className="land-grid land-feat">
              {FEATURES.map((f, i) => (
                <Reveal key={f.tag} delay={(i % 2) * 120}>
                  <div className="plush-lg tap" style={{ background: "white", padding: 28, height: "100%" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                      <span style={{ width: 52, height: 52, borderRadius: "50%", border: "3px solid var(--line)", background: `var(--${f.tone})`, display: "grid", placeItems: "center", boxShadow: "var(--plush-tiny)" }}>
                        <Doodle kind={f.icon as never} size={30} color="#fff" />
                      </span>
                      <span className={`chip ${f.tone}`}>{f.tag}</span>
                    </div>
                    <h3 style={{ fontSize: 24, margin: "0 0 10px" }}>{f.title}</h3>
                    <p style={{ fontSize: 14, color: "var(--ink-2)", fontWeight: 600, margin: "0 0 16px" }}>{f.body}</p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {f.items.map((item) => (
                        <div key={item} style={{ background: "var(--cream)", border: "2.5px solid var(--line)", borderRadius: 10, padding: "10px 14px", fontSize: 14, fontWeight: 700, display: "flex", gap: 8 }}>
                          <span style={{ color: "var(--mint-deep)" }}>✓</span> {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <Wave from="#ffd86b" to="#f7faf9" />

        {/* FAQ */}
        <section id="faq" style={{ background: "var(--cream)", padding: "40px 36px 64px" }}>
          <div style={{ maxWidth: 780, margin: "0 auto" }}>
            <Reveal>
              <h2 style={{ fontSize: 40, textAlign: "center", marginBottom: 24 }}>Questions, answered.</h2>
            </Reveal>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {FAQ.map((x, i) => (
                <Reveal key={x.q} delay={i * 60}>
                  <div className="plush" style={{ background: "white", overflow: "hidden" }}>
                    <button type="button" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? null : i)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "14px 18px", background: "transparent", border: "none", fontFamily: "inherit", fontWeight: 900, fontSize: 16, cursor: "pointer", textAlign: "left", color: "var(--ink)" }}>
                      {x.q}
                      <span aria-hidden="true" style={{ fontSize: 22, transform: faq === i ? "rotate(45deg)" : "none", transition: "transform 200ms" }}>+</span>
                    </button>
                    {faq === i && <div style={{ padding: "0 18px 16px", fontSize: 15, fontWeight: 600, color: "var(--ink-2)", lineHeight: 1.5 }}>{x.a}</div>}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <Wave from="#f7faf9" to="#FFE6D1" />

        {/* FINAL CTA */}
        <section className="bg-peach-soft" style={{ position: "relative", overflow: "hidden", padding: "32px 36px 64px" }}>
          <DoodleScatter
            items={[
              { kind: "heart", x: "6%", y: 30, size: 34, color: "#F47A92" },
              { kind: "star", x: "92%", y: 60, size: 34, color: "#FFD86B", anim: "wobble" },
            ]}
          />
          <div style={{ position: "relative", maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 24 }}>
            <Reveal>
              <div>
                <span className="chip butter" style={{ marginBottom: 12 }}>Ready?</span>
                <h2 style={{ fontSize: 40, marginTop: 12 }}>Walk into the clinic.</h2>
                <p style={{ fontSize: 16, color: "var(--ink-2)", fontWeight: 600, margin: "8px 0 0" }}>No signup. Allow your microphone, and your first patient is on the bench.</p>
              </div>
            </Reveal>
            <button type="button" className="btn-plush primary breathe" style={{ fontSize: 18, padding: "18px 32px" }} onClick={go}>Open medLife →</button>
          </div>
        </section>
      </main>

      <footer style={{ background: "var(--ink)", color: "var(--cream)", padding: "32px 36px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <Wordmark size={24} dark />
          <div style={{ fontSize: 13, fontWeight: 600, opacity: 0.85, maxWidth: 520 }}>
            medLife is an educational practice tool. It is not medical advice and does not replace supervised clinical training. © 2026 medLife
          </div>
        </div>
      </footer>
    </div>
  );
}