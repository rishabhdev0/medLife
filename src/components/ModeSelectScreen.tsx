import { useEffect, useState, type ReactNode } from "react";
import { Doodle, TopBar } from "./primitives";
import { store } from "../game/store";
import { CASES } from "../data/cases";
import { listEvalHistory } from "../data/evalHistory";

/* ── door ─────────────────────────────────────────────── */

interface DoorProps {
  label: string;
  sub: string;
  color: string;
  doorColor: string;
  available?: boolean;
  locked?: boolean;
  tags?: string[];
  peek?: ReactNode; // shown on the lower half of the door
  onOpen?: () => void;
}

function Door({ label, sub, color, doorColor, available, locked, tags = [], peek, onOpen }: DoorProps) {
  const [open, setOpen] = useState(false);
  const interactive = available && !locked;

  return (
    <div
      className={interactive ? "tap" : ""}
      {...(interactive
        ? {
            role: "button",
            tabIndex: 0,
            "aria-label": `${label}. ${sub}`,
            onClick: onOpen,
            onMouseEnter: () => setOpen(true),
            onMouseLeave: () => setOpen(false),
            onFocus: () => setOpen(true),
            onBlur: () => setOpen(false),
            onKeyDown: (e: React.KeyboardEvent) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpen?.();
              }
            },
          }
        : {})}
      style={{
        width: 240,
        position: "relative",
        filter: locked ? "grayscale(0.4) brightness(0.96)" : "none",
        outlineOffset: 8,
      }}
    >
      <div style={{ background: color, border: "4px solid var(--line)", borderRadius: "32px 32px 6px 6px", padding: 14, boxShadow: "var(--plush)" }}>
        {/* doorway: warm light shows as the door swings open */}
        <div style={{ position: "relative", height: 320, perspective: 900, background: "#FFE9A8", border: "4px solid var(--line)", borderRadius: "24px 24px 4px 4px", overflow: "hidden" }}>
          <div
            className="door-leaf"
            style={{
              position: "absolute", inset: 0, background: doorColor, padding: 16,
              transformOrigin: "left center",
              transform: open ? "rotateY(-24deg)" : "none",
              transition: "transform 420ms cubic-bezier(.5,1.4,.4,1)",
              borderRight: "4px solid var(--line)",
            }}
          >
            <div style={{ background: "linear-gradient(180deg, #DFF1FF 0%, #B6DFFE 100%)", border: "4px solid var(--line)", borderRadius: 18, height: 110, marginBottom: 16, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0) 50%)" }} />
              {available && (
                <div style={{ position: "absolute", bottom: 4, left: 0, right: 0, textAlign: "center" }} className="floaty">
                  <Doodle kind="cross" size={36} color="#F47A92" />
                </div>
              )}
              {locked && (
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ background: "white", border: "3px solid var(--line)", borderRadius: "50%", width: 50, height: 50, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "var(--plush-tiny)" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M 6 11 V 8 a 6 6 0 0 1 12 0 v 3" stroke="var(--line)" strokeWidth="3" fill="none" strokeLinecap="round" />
                      <rect x="4" y="11" width="16" height="11" rx="3" fill="var(--butter)" stroke="var(--line)" strokeWidth="3" />
                    </svg>
                  </div>
                </div>
              )}
            </div>

            <div style={{ background: "white", border: "4px solid var(--line)", borderRadius: 14, padding: "10px 12px", textAlign: "center", boxShadow: "var(--plush-tiny)" }}>
              <div style={{ fontWeight: 900, fontSize: 18, color: "var(--ink)" }}>{label}</div>
              <div style={{ fontWeight: 600, fontSize: 12, color: "var(--ink-2)", marginTop: 2 }}>{sub}</div>
            </div>

            {peek && <div style={{ marginTop: 14 }}>{peek}</div>}

            {/* door handle */}
            <div aria-hidden="true" style={{ position: "absolute", right: 10, top: "58%", width: 12, height: 34, borderRadius: 8, background: "var(--butter)", border: "3px solid var(--line)" }} />
          </div>
        </div>
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: 6, marginTop: 14, flexWrap: "wrap" }}>
        {tags.map((t, i) => (
          <span key={i} className={`chip ${available ? "mint" : ""}`}>{t}</span>
        ))}
      </div>
    </div>
  );
}

/* ── wall and floor details ───────────────────────────── */

function Plant({ flip = false }: { flip?: boolean }) {
  return (
    <svg width="80" height="100" viewBox="0 0 80 100" style={{ transform: flip ? "scaleX(-1)" : "none" }} aria-hidden="true">
      <path d="M 40 70 Q 30 40 16 28" stroke="var(--line)" strokeWidth="3" fill="none" />
      <path d="M 40 70 Q 50 44 64 32" stroke="var(--line)" strokeWidth="3" fill="none" />
      <ellipse cx="18" cy="26" rx="14" ry="9" fill="#5FCFA0" stroke="var(--line)" strokeWidth="3" transform="rotate(-30 18 26)" />
      <ellipse cx="62" cy="32" rx="14" ry="9" fill="#A8E5C8" stroke="var(--line)" strokeWidth="3" transform="rotate(30 62 32)" />
      <ellipse cx="40" cy="14" rx="14" ry="10" fill="#5FCFA0" stroke="var(--line)" strokeWidth="3" />
      <path d="M 22 70 L 58 70 L 54 96 H 26 Z" fill="#FFB68A" stroke="var(--line)" strokeWidth="3.5" />
      <ellipse cx="40" cy="70" rx="18" ry="5" fill="#3A2417" />
    </svg>
  );
}

/* wall clock showing the real time */
function WallClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  const h = ((now.getHours() % 12) + now.getMinutes() / 60) * 30;
  const m = now.getMinutes() * 6;
  const hand = (deg: number, len: number, w: number) => (
    <line x1="50" y1="50" x2="50" y2={50 - len} stroke="var(--line)" strokeWidth={w} strokeLinecap="round" transform={`rotate(${deg} 50 50)`} />
  );
  return (
    <svg width="86" height="86" viewBox="0 0 100 100" role="img" aria-label={`Clock showing ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`}>
      <circle cx="50" cy="50" r="44" fill="white" stroke="var(--line)" strokeWidth="5" />
      {[0, 90, 180, 270].map((d) => (
        <line key={d} x1="50" y1="12" x2="50" y2="19" stroke="var(--line)" strokeWidth="4" strokeLinecap="round" transform={`rotate(${d} 50 50)`} />
      ))}
      {hand(h, 24, 5)}
      {hand(m, 34, 3.5)}
      <circle cx="50" cy="50" r="4.5" fill="#F47A92" stroke="var(--line)" strokeWidth="2.5" />
    </svg>
  );
}

/* clipboard: today's rounds, using the daily goal set on the dashboard */
function RoundsBoard({ goal, done }: { goal: number; done: number }) {
  return (
    <div style={{ width: 132, background: "var(--butter)", border: "4px solid var(--line)", borderRadius: 14, padding: "16px 12px 12px", position: "relative", boxShadow: "var(--plush-sm)", transform: "rotate(-3deg)" }}>
      <div aria-hidden="true" style={{ position: "absolute", top: -9, left: "50%", marginLeft: -22, width: 44, height: 16, borderRadius: 8, background: "white", border: "3px solid var(--line)" }} />
      <div style={{ fontWeight: 900, fontSize: 13, marginBottom: 8, textAlign: "center" }}>Today's rounds</div>
      {Array.from({ length: goal }).map((_, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <span style={{ width: 18, height: 18, borderRadius: 6, border: "2.5px solid var(--line)", background: i < done ? "var(--mint-deep)" : "white", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 900, color: "white" }}>
            {i < done ? "✓" : ""}
          </span>
          <span style={{ fontSize: 12, fontWeight: 700 }}>Case {i + 1}</span>
        </div>
      ))}
      <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-2)", marginTop: 6 }}>
        {done >= goal ? "All done today" : `${goal - done} to go`}
      </div>
    </div>
  );
}

function HangingSign() {
  return (
    <div style={{ position: "relative", paddingTop: 26 }}>
      <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 24, width: 3, height: 28, background: "var(--line)" }} />
      <div aria-hidden="true" style={{ position: "absolute", top: 0, right: 24, width: 3, height: 28, background: "var(--line)" }} />
      <div style={{ background: "white", border: "4px solid var(--line)", borderRadius: 14, padding: "8px 18px", textAlign: "center", boxShadow: "var(--plush-sm)", transform: "rotate(2deg)" }}>
        <div style={{ fontWeight: 900, fontSize: 15 }}>Quiet please</div>
        <div style={{ fontWeight: 700, fontSize: 11, color: "var(--ink-2)" }}>Consultations in progress</div>
      </div>
    </div>
  );
}

/* ── screen ───────────────────────────────────────────── */

function readGoal(): number {
  try {
    const v = Number(localStorage.getItem("ml_daily_goal"));
    return [1, 2, 3].includes(v) ? v : 1;
  } catch {
    return 1;
  }
}

export function ModeSelectScreen() {
  const [goal, setGoal] = useState(1);
  const [todayDone, setTodayDone] = useState(0);
  const [casesDone, setCasesDone] = useState(0);

  const specialties = new Set(CASES.map((c) => c.clinic)).size;

  useEffect(() => {
    setGoal(readGoal());
    const hist = listEvalHistory();
    const today = new Date().toDateString();
    setTodayDone(hist.filter((e) => new Date(e.savedAt).toDateString() === today).length);
    const ids = new Set(CASES.map((c) => c.id));
    setCasesDone(new Set(hist.map((e) => e.caseId).filter((id) => ids.has(id))).size);
  }, []);

  return (
    <div className="screen" style={{ background: "var(--cream)" }}>
      <style>{`
        @media (max-width: 1000px) { .corridor-decor { display: none !important; } }
        @media (prefers-reduced-motion: reduce) { .door-leaf { transition: none !important; transform: none !important; } }
      `}</style>
      <TopBar here={0} showProfile />

      <div style={{ position: "relative", height: "calc(100vh - 67px)", minHeight: 640 }}>
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <pattern id="floortile" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <rect width="80" height="80" fill="#FFE8C9" />
              <path d="M 0 80 L 80 0" stroke="#F4D5A8" strokeWidth="2" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="1200" height="380" fill="#FFF2DC" />
          <rect x="0" y="370" width="1200" height="14" fill="#E8C892" stroke="var(--line)" strokeWidth="3" />
          <path d="M 0 700 L 1200 700 L 900 384 L 300 384 Z" fill="url(#floortile)" stroke="var(--line)" strokeWidth="4" />
          <line x1="600" y1="384" x2="0" y2="700" stroke="#D7B07A" strokeWidth="2" strokeDasharray="6 8" />
          <line x1="600" y1="384" x2="1200" y2="700" stroke="#D7B07A" strokeWidth="2" strokeDasharray="6 8" />
        </svg>

        {/* wall details, hidden on narrow screens */}
        <div className="corridor-decor" style={{ position: "absolute", top: 46, left: "22%" }}><WallClock /></div>
        <div className="corridor-decor" style={{ position: "absolute", top: 110, left: "6%" }}><RoundsBoard goal={goal} done={todayDone} /></div>
        <div className="corridor-decor" style={{ position: "absolute", top: 28, right: "20%" }}><HangingSign /></div>

        <div style={{ position: "absolute", top: 130, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 70, padding: "0 80px" }}>
          <Door
            label="Polyclinics"
            sub="Outpatient — choose a specialty"
            color="var(--mint)"
            doorColor="#5FCFA0"
            available
            tags={["Open now", `${specialties} specialties`]}
            peek={
              <div style={{ background: "rgba(255,255,255,0.85)", border: "3px solid var(--line)", borderRadius: 12, padding: "6px 10px", textAlign: "center", fontSize: 12, fontWeight: 800 }}>
                {casesDone === 0 ? "Your first patient is waiting" : `${casesDone} of ${CASES.length} cases done`}
              </div>
            }
            onOpen={() => store.setScreen("gpRoom")}
          />
        </div>

        <div style={{ position: "absolute", bottom: 30, left: 60 }} className="wobble"><Doodle kind="pill" size={70} /></div>
        <div style={{ position: "absolute", bottom: 60, right: 80 }} className="floaty"><Doodle kind="stetho" size={64} color="var(--mint)" /></div>
        <div style={{ position: "absolute", bottom: 24, left: 200 }}><Plant /></div>
        <div style={{ position: "absolute", bottom: 24, right: 220 }}><Plant flip /></div>
      </div>
    </div>
  );
}