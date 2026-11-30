import { useEffect, useMemo, useState } from "react";
import { PatientFace, TopBar, Doodle, DoodleScatter } from "./primitives";
import { store, useTweaks } from "../game/store";
import {
  listEvalHistory,
  deleteEvalHistory,
  type EvalHistoryEntry,
} from "../data/evalHistory";

type Verdict = EvalHistoryEntry["verdict"];
type DomainKey = "data_gathering" | "clinical_management" | "interpersonal";

const VERDICT_COLOR: Record<Verdict, string> = {
  excellent: "var(--mint)",
  good: "var(--mint)",
  satisfactory: "var(--butter)",
  borderline: "var(--peach)",
  "clear-fail": "var(--rose)",
};
const VERDICT_LABEL: Record<Verdict, string> = {
  excellent: "Excellent",
  good: "Good",
  satisfactory: "Satisfactory",
  borderline: "Borderline",
  "clear-fail": "Clear fail",
};
const VERDICT_SCORE: Record<Verdict, number> = {
  "clear-fail": 1,
  borderline: 2,
  satisfactory: 3,
  good: 4,
  excellent: 5,
};

const DOMAINS: { key: DomainKey; label: string; short: string; color: string }[] = [
  { key: "data_gathering", label: "Data gathering", short: "History", color: "var(--peach-deep)" },
  { key: "clinical_management", label: "Clinical management", short: "Management", color: "var(--mint-deep)" },
  { key: "interpersonal", label: "Interpersonal", short: "Rapport", color: "var(--sky-deep)" },
];

const FILTERS: { id: string; label: string; test: (v: Verdict) => boolean }[] = [
  { id: "all", label: "All", test: () => true },
  { id: "strong", label: "Strong", test: (v) => v === "excellent" || v === "good" },
  { id: "ok", label: "Okay", test: (v) => v === "satisfactory" },
  { id: "work", label: "Needs work", test: (v) => v === "borderline" || v === "clear-fail" },
];

/* local-time day key (the old UTC key broke streaks for users east of UTC) */
const dayKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function relativeDate(ms: number): string {
  const m = Math.round((Date.now() - ms) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  if (d < 7) return `${d}d ago`;
  return new Date(ms).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function readGoal(): number {
  try {
    const v = Number(localStorage.getItem("ml_daily_goal"));
    return [1, 2, 3].includes(v) ? v : 1;
  } catch {
    return 1;
  }
}

function computeStats(history: EvalHistoryEntry[]) {
  const count = history.length;
  const days = new Set(history.map((e) => dayKey(new Date(e.savedAt))));
  const todayCount = history.filter((e) => dayKey(new Date(e.savedAt)) === dayKey(new Date())).length;

  const domains = DOMAINS.map((d) => {
    const r = history
      .map((e) => {
        const s = e.evaluation.domain_scores[d.key];
        return s && s.max > 0 ? s.raw / s.max : null;
      })
      .filter((x): x is number => x !== null);
    return { ...d, pct: r.length ? Math.round((r.reduce((a, b) => a + b, 0) / r.length) * 100) : 0 };
  });
  const weakest = count ? domains.reduce((m, d) => (d.pct < m.pct ? d : m), domains[0]) : null;

  /* streak: counts back from today, or from yesterday if nothing yet today */
  let streak = 0;
  const cur = new Date();
  if (!days.has(dayKey(cur))) cur.setDate(cur.getDate() - 1);
  while (days.has(dayKey(cur))) {
    streak += 1;
    cur.setDate(cur.getDate() - 1);
  }

  const trend = history.slice(0, 8).reverse().map((e) => VERDICT_SCORE[e.verdict] ?? 0);
  const avg = count ? history.reduce((s, e) => s + (VERDICT_SCORE[e.verdict] ?? 0), 0) / count : 0;
  const last14 = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    return { key: dayKey(d), done: days.has(dayKey(d)), today: i === 13, label: d.toLocaleDateString(undefined, { weekday: "short" }) };
  });
  return { count, avg, domains, weakest, streak, todayCount, trend, last14 };
}

/* ── small pieces ─────────────────────────────────────── */

const Label = ({ children }: { children: React.ReactNode }) => (
  <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 12 }}>{children}</div>
);

function Sparkline({ values }: { values: number[] }) {
  if (values.length < 2) return <div style={{ fontSize: 12, fontWeight: 700, color: "var(--ink-2)" }}>Trend appears after 2 cases</div>;
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * 100},${30 - ((v - 1) / 4) * 26 - 2}`).join(" ");
  return (
    <svg viewBox="0 0 100 30" width="100%" height="34" preserveAspectRatio="none" aria-label="Rating trend">
      <polyline points={pts} fill="none" stroke="var(--peach-deep)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Radar({ domains }: { domains: { short: string; pct: number }[] }) {
  const c = 100, r = 66;
  const ang = [-90, 30, 150].map((a) => (a * Math.PI) / 180);
  const at = (i: number, f: number) => `${c + Math.cos(ang[i]) * r * f},${c + Math.sin(ang[i]) * r * f}`;
  const ring = (f: number) => [0, 1, 2].map((i) => at(i, f)).join(" ");
  return (
    <svg viewBox="0 0 200 200" width="100%" style={{ maxWidth: 230 }} role="img" aria-label="Skill radar">
      {[1, 0.66, 0.33].map((f) => (
        <polygon key={f} points={ring(f)} fill="none" stroke="var(--ink-soft)" strokeOpacity=".35" strokeWidth="1.5" strokeDasharray="3 4" />
      ))}
      <polygon
        points={domains.map((d, i) => at(i, Math.max(d.pct, 6) / 100)).join(" ")}
        fill="var(--mint)" fillOpacity=".8" stroke="var(--line)" strokeWidth="3" strokeLinejoin="round"
      />
      {domains.map((d, i) => {
        const [x, y] = at(i, 1.3).split(",").map(Number);
        return (
          <text key={d.short} x={x} y={y} textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--ink)">
            {d.short}
          </text>
        );
      })}
    </svg>
  );
}

function GoalRing({ done, goal }: { done: number; goal: number }) {
  const R = 38, C = 2 * Math.PI * R, f = Math.min(done / goal, 1);
  return (
    <svg viewBox="0 0 100 100" width="104" height="104" role="img" aria-label={`${done} of ${goal} cases today`}>
      <circle cx="50" cy="50" r={R} fill="white" stroke="var(--cream-2)" strokeWidth="12" />
      <circle cx="50" cy="50" r={R} fill="none" stroke="var(--mint-deep)" strokeWidth="12" strokeLinecap="round"
        strokeDasharray={C} strokeDashoffset={C * (1 - f)} transform="rotate(-90 50 50)"
        style={{ transition: "stroke-dashoffset 600ms cubic-bezier(.5,1.4,.4,1)" }} />
      <text x="50" y="57" textAnchor="middle" fontSize="22" fontWeight="900" fill="var(--ink)">
        {Math.min(done, goal)}/{goal}
      </text>
    </svg>
  );
}

/* ── screen ─────────────────────────────────────────── */

export function HomeScreen() {
  const tweaks = useTweaks();
  const [history, setHistory] = useState<EvalHistoryEntry[]>([]);
  const [filter, setFilter] = useState("all");
  const [goal, setGoal] = useState(1);

  useEffect(() => {
    setHistory(listEvalHistory());
    setGoal(readGoal());
  }, []);

  const s = useMemo(() => computeStats(history), [history]);
  const chooseGoal = (g: number) => {
    setGoal(g);
    try { localStorage.setItem("ml_daily_goal", String(g)); } catch { /* storage blocked */ }
  };
  const onDelete = (id: string) => {
    deleteEvalHistory(id);
    setHistory(listEvalHistory());
  };

  const goalDone = s.todayCount >= goal;
  const hour = new Date().getHours();
  const hello = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const bubble =
    s.count === 0
      ? "Hi, I'm Sunny. Your first patient is already in the waiting room."
      : goalDone
        ? "Today's goal is done. Another case is optional, but I won't say no."
        : s.weakest && s.weakest.pct < 100
          ? `Let's practise ${s.weakest.label.toLowerCase()} today. It's your lowest score.`
          : "You're on a roll. Pick a new specialty to stretch yourself.";

  const badges = [
    { name: "First patient", kind: "heart", color: "#F47A92", on: s.count >= 1, hint: "Finish 1 case" },
    { name: "Five cases", kind: "star", color: "#FFD86B", on: s.count >= 5, hint: "Finish 5 cases" },
    { name: "3-day streak", kind: "sparkle", color: "#FFD86B", on: s.streak >= 3, hint: "Practise 3 days running" },
    { name: "Top marks", kind: "leaf", color: "var(--mint-deep)", on: history.some((e) => e.verdict === "excellent"), hint: "Get an Excellent" },
    { name: "All-rounder", kind: "stetho", color: "var(--peach)", on: s.count >= 3 && s.domains.every((d) => d.pct >= 70), hint: "70%+ in all 3 skills (3+ cases)" },
  ];

  const filterTest = FILTERS.find((f) => f.id === filter)!.test;
  const shown = history.filter((e) => filterTest(e.verdict)).slice(0, 6);
  const latest = history[0];

  return (
    <div className="screen bg-peach-soft">
      <DoodleScatter
        items={[
          { kind: "cloud", x: 50, y: 110, size: 90, color: "#fff" },
          { kind: "cloud", x: "88%", y: 130, size: 110, color: "#fff" },
          { kind: "sparkle", x: "78%", y: 260, size: 26, color: "#FFD86B" },
          { kind: "heart", x: 90, y: 420, size: 30, color: "#F47A92" },
          { kind: "pill", x: "92%", y: 560, size: 50, anim: "wobble" },
        ]}
      />
      <TopBar here={1} steps={["Polyclinic", "Profile"]} />

      <main style={{ position: "relative", zIndex: 1, maxWidth: 980, margin: "0 auto", padding: "28px 24px 64px", display: "flex", flexDirection: "column", gap: 20 }}>
        {/* hero: Sunny + speech bubble */}
        <section style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
          <svg className="floaty" width="92" height="92" viewBox="0 0 120 120" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <rect key={i} x="58" y="6" width="4" height="14" rx="2" fill="#F5B73D" stroke="var(--line)" strokeWidth="2.5" transform={`rotate(${i * 30} 60 60)`} />
            ))}
            <circle cx="60" cy="60" r="32" fill="#FFD86B" stroke="var(--line)" strokeWidth="4" />
            <circle cx="50" cy="58" r="2.5" fill="var(--line)" />
            <circle cx="70" cy="58" r="2.5" fill="var(--line)" />
            <path d="M 50 68 Q 60 76 70 68" stroke="var(--line)" strokeWidth="3" fill="none" strokeLinecap="round" />
          </svg>
          <div style={{ flex: 1, minWidth: 240 }}>
            <h1 style={{ fontSize: 34 }}>{s.count === 0 ? "Ready when you are." : `${hello}, doctor.`}</h1>
            <div className="popin" key={bubble} style={{ marginTop: 10, display: "inline-block", background: "white", border: "3px solid var(--line)", borderRadius: "var(--r-pill)", boxShadow: "var(--plush-tiny)", padding: "8px 18px", fontWeight: 700, fontSize: 15 }}>
              {bubble}
            </div>
          </div>
        </section>

        {/* headline numbers */}
        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
          <div className="plush" style={{ padding: "16px 18px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontWeight: 800, fontSize: 14, color: "var(--ink-2)" }}>Cases done</span>
              <Doodle kind="heart" size={24} color="#F47A92" />
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, marginTop: 4 }}>{s.count || "—"}</div>
          </div>
          <div className="plush" style={{ padding: "16px 18px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontWeight: 800, fontSize: 14, color: "var(--ink-2)" }}>Average rating</span>
              <Doodle kind="star" size={24} color="#FFD86B" />
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, marginTop: 4 }}>
              {s.count ? s.avg.toFixed(1) : "—"}
              {s.count > 0 && <span style={{ fontSize: 14, color: "var(--ink-2)" }}> / 5</span>}
            </div>
            <Sparkline values={s.trend} />
          </div>
          <div className="plush" style={{ padding: "16px 18px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontWeight: 800, fontSize: 14, color: "var(--ink-2)" }}>Day streak</span>
              <Doodle kind="sparkle" size={24} color="#FFD86B" />
            </div>
            <div style={{ fontSize: 34, fontWeight: 900, marginTop: 4 }}>{s.streak || "—"}</div>
          </div>
        </section>

        {/* goal + calendar */}
        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 14 }}>
          <div className="plush" style={{ padding: 20 }}>
            <Label>Today's goal</Label>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <GoalRing done={s.todayCount} goal={goal} />
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Cases per day</div>
                <div style={{ display: "flex", gap: 8 }} role="group" aria-label="Daily goal">
                  {[1, 2, 3].map((g) => (
                    <button key={g} type="button" className="chip tap" aria-pressed={goal === g}
                      onClick={() => chooseGoal(g)}
                      style={{ background: goal === g ? "var(--butter)" : "white", cursor: "pointer", fontFamily: "inherit" }}>
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="plush" style={{ padding: 20 }}>
            <Label>Last 14 days</Label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8 }}>
              {s.last14.map((d) => (
                <div key={d.key} title={d.key} style={{ textAlign: "center" }}>
                  <div style={{ width: 28, height: 28, margin: "0 auto", borderRadius: "50%", border: `${d.today ? 3.5 : 2.5}px solid var(--line)`, background: d.done ? "var(--mint)" : "white", display: "grid", placeItems: "center", fontWeight: 900, fontSize: 13 }}>
                    {d.done ? "✓" : ""}
                  </div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: "var(--ink-2)", marginTop: 3 }}>{d.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* next up */}
        <section className="plush" style={{ padding: 20, display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
          <PatientFace style={tweaks.avatarStyle} skin={latest?.caseGender === "F" ? "#F0C4A8" : "#E8B68F"} hair="#3B2A1F" size={72} mood="neutral" />
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ fontWeight: 800, fontSize: 13, color: "var(--ink-2)" }}>{latest ? "Pick up where you left off" : "Your first case"}</div>
            <div style={{ fontWeight: 900, fontSize: 20, marginTop: 2 }}>{latest ? `${latest.caseName}, ${latest.caseAge}` : "A patient is waiting"}</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--ink-2)" }}>{latest ? latest.diagnosisLabel : "Choose a specialty to bring them in."}</div>
          </div>
          {latest && (
            <button type="button" className="btn-plush ghost" style={{ fontSize: 15, padding: "12px 20px" }} onClick={() => store.viewEvalHistory(latest.id)}>
              Review feedback
            </button>
          )}
          <button type="button" className="btn-plush primary" style={{ fontSize: 15, padding: "12px 22px" }} onClick={() => store.setScreen("mode")}>
            {latest ? "New case" : "Start"}
          </button>
        </section>

        <button type="button" className="btn-plush mint" style={{ fontSize: 19, padding: "16px 0" }} onClick={() => store.setScreen("mode")}>
          ▶ Start a new session
        </button>

        {/* skills + badges */}
        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 14 }}>
          <div className="plush" style={{ padding: 20 }}>
            <Label>Your skills</Label>
            {s.count === 0 ? (
              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--ink-2)" }}>Your skill map fills in after your first graded case.</div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <Radar domains={s.domains} />
                <div style={{ flex: 1, minWidth: 150, display: "flex", flexDirection: "column", gap: 10 }}>
                  {s.domains.map((d) => (
                    <div key={d.key}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, fontWeight: 700, marginBottom: 4 }}>
                        <span>{d.label}</span><span>{d.pct}%</span>
                      </div>
                      <div style={{ height: 9, background: "var(--cream-2)", border: "1.5px solid var(--line)", borderRadius: 9, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${d.pct}%`, background: d.color, transition: "width 600ms ease" }} />
                      </div>
                    </div>
                  ))}
                  {s.weakest && <div style={{ fontSize: 12, fontWeight: 700, color: "var(--ink-2)" }}>Focus next: {s.weakest.label.toLowerCase()}</div>}
                </div>
              </div>
            )}
          </div>
          <div className="plush" style={{ padding: 20 }}>
            <Label>Badges</Label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(86px, 1fr))", gap: 12 }}>
              {badges.map((b) => (
                <div key={b.name} title={b.on ? b.name : b.hint} style={{ textAlign: "center", opacity: b.on ? 1 : 0.45, filter: b.on ? "none" : "grayscale(1)" }}>
                  <div className={b.on ? "wobble" : undefined} style={{ width: 58, height: 58, margin: "0 auto", borderRadius: "50%", border: "3px solid var(--line)", background: "var(--cream)", display: "grid", placeItems: "center" }}>
                    <Doodle kind={b.kind as never} size={30} color={b.color} />
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 800, marginTop: 5 }}>{b.name}</div>
                  {!b.on && <div style={{ fontSize: 10, fontWeight: 600 }}>{b.hint}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* recent cases */}
        <section className="plush" style={{ overflow: "hidden" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, padding: "14px 20px", borderBottom: "2.5px solid var(--cream-2)" }}>
            <span style={{ fontWeight: 800, fontSize: 15 }}>Recent cases</span>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
              {FILTERS.map((f) => (
                <button key={f.id} type="button" className="chip tap" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}
                  style={{ background: filter === f.id ? "var(--butter)" : "white", cursor: "pointer", fontFamily: "inherit", fontSize: 12 }}>
                  {f.label}
                </button>
              ))}
              <button type="button" onClick={() => store.setScreen("history")} style={{ background: "none", border: "none", fontWeight: 800, fontSize: 13, color: "var(--ink-2)", cursor: "pointer", fontFamily: "inherit" }}>
                See all
              </button>
            </div>
          </div>
          {shown.length === 0 ? (
            <div style={{ padding: "26px 20px", fontSize: 14, fontWeight: 600, color: "var(--ink-2)", textAlign: "center" }}>
              {history.length === 0 ? "No reviews yet. Finish a case and it shows up here." : "No cases match this filter."}
            </div>
          ) : (
            shown.map((r, i) => (
              <div key={r.id} className="tap" role="button" tabIndex={0}
                onClick={() => store.viewEvalHistory(r.id)}
                onKeyDown={(e) => e.key === "Enter" && store.viewEvalHistory(r.id)}
                style={{ display: "grid", gridTemplateColumns: "36px 1fr auto auto 28px", gap: 14, alignItems: "center", padding: "12px 20px", borderBottom: i === shown.length - 1 ? "none" : "1.5px solid var(--cream-2)" }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: VERDICT_COLOR[r.verdict], border: "2px solid var(--line)" }} />
                <div>
                  <div style={{ fontWeight: 800, fontSize: 14 }}>
                    {r.caseName} <span style={{ fontWeight: 600, color: "var(--ink-2)" }}>· {r.caseAge}{r.caseGender}</span>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--ink-2)", fontWeight: 700 }}>{r.diagnosisLabel}</div>
                </div>
                <span className="chip" style={{ background: VERDICT_COLOR[r.verdict], fontSize: 11 }}>{VERDICT_LABEL[r.verdict]}</span>
                <span style={{ fontSize: 12, color: "var(--ink-2)", fontWeight: 700 }}>{relativeDate(r.savedAt)}</span>
                <button type="button" aria-label={`Delete review for ${r.caseName}`}
                  onClick={(e) => { e.stopPropagation(); if (window.confirm(`Delete review for ${r.caseName}?`)) onDelete(r.id); }}
                  style={{ background: "transparent", border: "none", fontSize: 16, fontWeight: 800, color: "var(--ink-2)", cursor: "pointer", fontFamily: "inherit" }}>
                  ✕
                </button>
              </div>
            ))
          )}
        </section>

        {/* secondary links */}
        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
          {[
            { chip: "butter", tag: "NEW", name: "Agentic rounds", path: "/agentic-rounds", screen: "agenticRounds" },
            { chip: "peach", tag: "LIVE", name: "Agent topology", path: "/agent-topology", screen: "agentTopology" },
          ].map((l) => (
            <button key={l.screen} type="button" className="btn-plush ghost"
              style={{ fontSize: 14, padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}
              onClick={() => {
                if (typeof window !== "undefined") window.history.pushState({}, "", l.path);
                store.setScreen(l.screen as never);
              }}>
              <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className={`chip ${l.chip}`} style={{ fontSize: 10 }}>{l.tag}</span>
                <span style={{ fontWeight: 800 }}>{l.name}</span>
              </span>
              <span style={{ fontWeight: 800, color: "var(--ink-2)" }}>→</span>
            </button>
          ))}
        </section>
      </main>
    </div>
  );
}