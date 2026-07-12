import { useEffect, useState } from "react";
import { PatientFace, TopBar } from "./primitives";
import { store, useTweaks } from "../game/store";
import {
  listEvalHistory,
  deleteEvalHistory,
  type EvalHistoryEntry,
} from "../data/evalHistory";

const VERDICT_COLOR: Record<EvalHistoryEntry["verdict"], string> = {
  excellent: "var(--mint)",
  good: "var(--mint)",
  satisfactory: "var(--butter)",
  borderline: "var(--peach)",
  "clear-fail": "var(--rose)",
};

const VERDICT_LABEL: Record<EvalHistoryEntry["verdict"], string> = {
  excellent: "Excellent",
  good: "Good",
  satisfactory: "Satisfactory",
  borderline: "Borderline",
  "clear-fail": "Clear fail",
};

function relativeDate(ms: number): string {
  const diffMs = Date.now() - ms;
  const minutes = Math.round(diffMs / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(ms).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

const VERDICT_SCORE: Record<EvalHistoryEntry["verdict"], number> = {
  "clear-fail": 1,
  borderline: 2,
  satisfactory: 3,
  good: 4,
  excellent: 5,
};

const DOMAIN_META = [
  {
    key: "data_gathering" as const,
    label: "Data Gathering",
    color: "var(--peach-deep)",
  },
  {
    key: "clinical_management" as const,
    label: "Clinical Management",
    color: "var(--mint-deep)",
  },
  {
    key: "interpersonal" as const,
    label: "Interpersonal",
    color: "var(--sky-deep)",
  },
];

interface TrainingStats {
  count: number;
  avgRating: number;
  domains: {
    key: "data_gathering" | "clinical_management" | "interpersonal";
    label: string;
    pct: number;
    color: string;
  }[];
  weakest: { label: string; pct: number } | null;
  streakDays: number;
}

function computeStats(history: EvalHistoryEntry[]): TrainingStats {
  const count = history.length;
  if (count === 0) {
    return {
      count: 0,
      avgRating: 0,
      domains: DOMAIN_META.map((d) => ({ ...d, pct: 0 })),
      weakest: null,
      streakDays: 0,
    };
  }

  const avgRating =
    history.reduce((sum, e) => sum + (VERDICT_SCORE[e.verdict] ?? 0), 0) /
    count;

  const domains = DOMAIN_META.map((d) => {
    const ratios = history
      .map((e) => {
        const ds = e.evaluation.domain_scores[d.key];
        return ds && ds.max > 0 ? ds.raw / ds.max : null;
      })
      .filter((r): r is number => r !== null);
    const pct =
      ratios.length > 0
        ? Math.round((ratios.reduce((a, b) => a + b, 0) / ratios.length) * 100)
        : 0;
    return { ...d, pct };
  });

  const weakestDomain = domains.reduce(
    (min, d) => (d.pct < min.pct ? d : min),
    domains[0],
  );
  const weakest = { label: weakestDomain.label, pct: weakestDomain.pct };

  const days = new Set(
    history.map((e) => new Date(e.savedAt).toISOString().slice(0, 10)),
  );
  let streakDays = 0;
  const cursor = new Date();
  for (;;) {
    const key = cursor.toISOString().slice(0, 10);
    if (days.has(key)) {
      streakDays += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }

  return { count, avgRating, domains, weakest, streakDays };
}

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div
      style={{
        background: "white",
        border: "2.5px solid var(--line)",
        borderRadius: 14,
        padding: "18px 20px",
        flex: 1,
      }}
    >
      <div
        style={{
          fontSize: 11,
          fontWeight: 800,
          color: "var(--ink-2)",
          textTransform: "uppercase",
          letterSpacing: ".06em",
        }}
      >
        {label}
      </div>
      <div
        style={{ fontSize: 30, fontWeight: 900, marginTop: 6, lineHeight: 1 }}
      >
        {value}
        {sub && (
          <span
            style={{ fontSize: 14, fontWeight: 700, color: "var(--ink-2)" }}
          >
            {" "}
            {sub}
          </span>
        )}
      </div>
    </div>
  );
}

export function HomeScreen() {
  const tweaks = useTweaks();
  const [history, setHistory] = useState<EvalHistoryEntry[]>([]);

  useEffect(() => {
    setHistory(listEvalHistory());
  }, []);

  const refresh = () => setHistory(listEvalHistory());
  const onDelete = (id: string) => {
    deleteEvalHistory(id);
    refresh();
  };

  const stats = computeStats(history);

  return (
    <div className="screen" style={{ background: "var(--cream)" }}>
      <TopBar here={1} steps={["Polyclinic", "Profile"]} />

      <div
        style={{
          maxWidth: 900,
          margin: "0 auto",
          padding: "40px 24px 60px",
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {/* Header */}
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "var(--ink-2)" }}>
            {stats.count === 0 ? "Day one" : "Welcome back"}
          </div>
          <h1 style={{ fontSize: 36, marginTop: 4 }}>
            {stats.count === 0
              ? "Ready when you are."
              : "Welcome back, doctor."}
          </h1>
          <div
            style={{
              fontSize: 15,
              color: "var(--ink-2)",
              fontWeight: 600,
              marginTop: 4,
            }}
          >
            {stats.count === 0
              ? "Pick a specialty and your first case walks in."
              : "Your training log updates with every case you finish."}
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", gap: 14 }}>
          <StatCard
            label="Cases done"
            value={stats.count > 0 ? String(stats.count) : "—"}
          />
          <StatCard
            label="Avg rating"
            value={stats.count > 0 ? stats.avgRating.toFixed(1) : "—"}
            sub={stats.count > 0 ? "/ 5" : ""}
          />
          <StatCard
            label="Day streak"
            value={stats.streakDays > 0 ? String(stats.streakDays) : "—"}
          />
        </div>

        {/* Continue / start card */}
        <div
          style={{
            background: "white",
            border: "2.5px solid var(--line)",
            borderRadius: 16,
            padding: 20,
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <PatientFace
            style={tweaks.avatarStyle}
            skin={
              stats.count > 0 && history[0].caseGender === "F"
                ? "#F0C4A8"
                : "#E8B68F"
            }
            hair="#3B2A1F"
            size={72}
            mood="neutral"
          />
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                color: "var(--ink-2)",
                textTransform: "uppercase",
                letterSpacing: ".06em",
              }}
            >
              {stats.count === 0 ? "Get started" : "Continue"}
            </div>
            <div style={{ fontWeight: 900, fontSize: 19, marginTop: 2 }}>
              {stats.count === 0
                ? "No case picked yet"
                : `${history[0].caseName}, ${history[0].caseAge}`}
            </div>
            <div
              style={{ fontSize: 13, fontWeight: 600, color: "var(--ink-2)" }}
            >
              {stats.count === 0
                ? "Choose a specialty to bring in your first patient."
                : history[0].diagnosisLabel}
            </div>
          </div>
          <button
            type="button"
            className="btn-plush primary"
            style={{ fontSize: 15, padding: "12px 20px" }}
            onClick={() =>
              stats.count === 0
                ? store.setScreen("mode")
                : store.viewEvalHistory(history[0].id)
            }
          >
            {stats.count === 0 ? "Start →" : "Review →"}
          </button>
        </div>

        <button
          type="button"
          className="btn-plush mint"
          style={{ fontSize: 18, padding: "16px 0" }}
          onClick={() => store.setScreen("mode")}
        >
          ▶ Start a new session
        </button>

        {/* Domain progress */}
        <div
          style={{
            background: "white",
            border: "2.5px solid var(--line)",
            borderRadius: 16,
            padding: 20,
          }}
        >
          <div
            style={{
              fontWeight: 800,
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: ".06em",
              color: "var(--ink-2)",
              marginBottom: 14,
            }}
          >
            Domain progress
          </div>
          {stats.count === 0 ? (
            <div
              style={{ fontSize: 13, fontWeight: 600, color: "var(--ink-2)" }}
            >
              Unlocks after your first AI review.
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {stats.domains.map((d) => (
                <div key={d.label}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 13,
                      fontWeight: 700,
                      marginBottom: 5,
                    }}
                  >
                    <span>{d.label}</span>
                    <span>{d.pct}%</span>
                  </div>
                  <div
                    style={{
                      height: 8,
                      background: "var(--cream-2)",
                      borderRadius: 8,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${d.pct}%`,
                        background: d.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent cases */}
        <div
          style={{
            background: "white",
            border: "2.5px solid var(--line)",
            borderRadius: 16,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "16px 20px",
              borderBottom: "2px solid var(--cream-2)",
            }}
          >
            <div
              style={{
                fontWeight: 800,
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: ".06em",
                color: "var(--ink-2)",
              }}
            >
              Recent cases
            </div>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "var(--ink-2)",
                cursor: "pointer",
              }}
              onClick={() => store.setScreen("history")}
            >
              see all →
            </span>
          </div>

          {history.length === 0 ? (
            <div
              style={{
                padding: "24px 20px",
                fontSize: 13,
                fontWeight: 600,
                color: "var(--ink-2)",
                textAlign: "center",
              }}
            >
              No reviews yet — finish an encounter to see it here.
            </div>
          ) : (
            history.slice(0, 6).map((r, i) => {
              const color = VERDICT_COLOR[r.verdict];
              return (
                <div
                  key={r.id}
                  className="tap"
                  onClick={() => store.viewEvalHistory(r.id)}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "36px 1fr auto auto 28px",
                    gap: 14,
                    alignItems: "center",
                    padding: "12px 20px",
                    borderBottom:
                      i === Math.min(history.length, 6) - 1
                        ? "none"
                        : "1.5px solid var(--cream-2)",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      background: color,
                      border: "2px solid var(--line)",
                    }}
                  />
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 14 }}>
                      {r.caseName}{" "}
                      <span style={{ fontWeight: 600, color: "var(--ink-2)" }}>
                        · {r.caseAge}
                        {r.caseGender}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: "var(--ink-2)",
                        fontWeight: 700,
                      }}
                    >
                      {r.diagnosisLabel}
                    </div>
                  </div>
                  <span
                    className="chip"
                    style={{ background: color, fontSize: 11 }}
                  >
                    {VERDICT_LABEL[r.verdict]}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      color: "var(--ink-2)",
                      fontWeight: 700,
                    }}
                  >
                    {relativeDate(r.savedAt)}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (window.confirm(`Delete review for ${r.caseName}?`))
                        onDelete(r.id);
                    }}
                    style={{
                      background: "transparent",
                      border: "none",
                      fontSize: 16,
                      fontWeight: 800,
                      color: "var(--ink-2)",
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    ✕
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Secondary links */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <button
            type="button"
            className="btn-plush ghost"
            style={{
              fontSize: 14,
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
            onClick={() => {
              if (typeof window !== "undefined")
                window.history.pushState({}, "", "/agentic-rounds");
              store.setScreen("agenticRounds");
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span className="chip butter" style={{ fontSize: 10 }}>
                NEW
              </span>
              <span style={{ fontWeight: 800 }}>Agentic rounds</span>
            </span>
            <span style={{ fontWeight: 800, color: "var(--ink-2)" }}>→</span>
          </button>

          <button
            type="button"
            className="btn-plush ghost"
            style={{
              fontSize: 14,
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
            onClick={() => {
              if (typeof window !== "undefined")
                window.history.pushState({}, "", "/agent-topology");
              store.setScreen("agentTopology");
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span className="chip peach" style={{ fontSize: 10 }}>
                LIVE
              </span>
              <span style={{ fontWeight: 800 }}>Agent topology</span>
            </span>
            <span style={{ fontWeight: 800, color: "var(--ink-2)" }}>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
