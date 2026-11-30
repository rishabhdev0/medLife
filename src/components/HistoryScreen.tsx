import { useMemo } from 'react';
import { TopBar } from './primitives';
import { store } from '../game/store';
import { listEvalHistory, type EvalHistoryEntry } from '../data/evalHistory';
import { getGuideline, getRecommendation } from '../data/guidelines';
import { getRubricFor } from '../data/autoRubric';

type Verdict = EvalHistoryEntry['verdict'];
type DomainKey = 'data_gathering' | 'clinical_management' | 'interpersonal';

const DAY_MS = 24 * 60 * 60 * 1000;

const VERDICT_COLOR: Record<Verdict, string> = {
  excellent: 'var(--mint)',
  good: 'var(--mint)',
  satisfactory: 'var(--butter)',
  borderline: 'var(--peach)',
  'clear-fail': 'var(--rose)',
};

const VERDICT_LABEL: Record<Verdict, string> = {
  excellent: 'Excellent',
  good: 'Good',
  satisfactory: 'Satisfactory',
  borderline: 'Borderline',
  'clear-fail': 'Clear fail',
};

const DOMAINS: Array<{ key: DomainKey; label: string; color: string }> = [
  { key: 'data_gathering', label: 'Data Gathering', color: 'var(--peach-deep)' },
  { key: 'clinical_management', label: 'Clinical Management', color: 'var(--mint-deep)' },
  { key: 'interpersonal', label: 'Interpersonal', color: 'var(--sky-deep)' },
];

/** 0-100 score for one domain of one saved evaluation (null if unusable). */
function domainPct(e: EvalHistoryEntry, key: DomainKey): number | null {
  const d = e.evaluation?.domain_scores?.[key];
  if (!d || !(d.max > 0)) return null;
  return Math.max(0, Math.min(100, (d.raw / d.max) * 100));
}

/** "nice-ng136-htn-2019" -> "NICE NG136"; ids without an NG/CG code -> "GINA 2025". */
function guidelineLabel(gid: string): string {
  const g = getGuideline(gid);
  if (!g) return gid;
  const code = g.id.split('-').find((t) => /^(ng|cg)\d+$/i.test(t));
  return code ? `${g.body} ${code.toUpperCase()}` : `${g.body} ${g.year}`;
}

interface Citation {
  key: string;
  label: string;
  url: string;
  tooltip: string;
}

/** A citation is only returned when "guideline:rec" resolves to a real
 *  recommendation in the registry. Unresolvable refs are never shown as if
 *  they were sources. */
function cite(ref: string | null | undefined): Citation | null {
  if (!ref) return null;
  const hit = getRecommendation(ref);
  if (!hit) return null;
  const { guideline: g, rec } = hit;
  const text = rec.text.length > 220 ? rec.text.slice(0, 220) + '…' : rec.text;
  return {
    key: g.id,
    label: guidelineLabel(g.id),
    url: g.url,
    tooltip: `${g.title} (${g.body} ${g.year}): ${text}`,
  };
}

function CitationChip({ c }: { c: Citation }) {
  return (
    <a
      className="chip"
      href={c.url}
      target="_blank"
      rel="noreferrer"
      title={c.tooltip}
      style={{ fontSize: 11, textDecoration: 'none', color: 'inherit' }}
    >
      📖 {c.label}
    </a>
  );
}

function formatDay(ms: number): string {
  return new Date(ms)
    .toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
    .replace(',', '');
}

function TrendChart({ series }: { series: Array<{ color: string; pts: Array<number | null> }> }) {
  const W = 980;
  const H = 180;
  const P = 16;
  const n = Math.max(1, ...series.map((s) => s.pts.length));
  const x = (i: number) => (n === 1 ? W / 2 : P + (i / (n - 1)) * (W - 2 * P));
  const y = (v: number) => H - P - (v / 100) * (H - 2 * P);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 180 }}>
      {[0, 25, 50, 75, 100].map((g) => (
        <g key={g}>
          <line
            x1={P}
            y1={y(g)}
            x2={W - P}
            y2={y(g)}
            stroke="rgba(43,30,22,0.08)"
            strokeWidth="1.5"
            strokeDasharray="3 5"
          />
          <text x={4} y={y(g) + 4} fontSize="9" fontFamily="Nunito" fontWeight="800" fill="var(--ink-2)">
            {g}
          </text>
        </g>
      ))}
      {series.map((s, si) => {
        // Skip null points but keep their x position so dates stay aligned.
        let d = '';
        s.pts.forEach((v, i) => {
          if (v === null) return;
          d += `${d === '' ? 'M' : 'L'} ${x(i)} ${y(v)} `;
        });
        return (
          <g key={si}>
            {d.includes('L') && (
              <path
                d={d.trim()}
                fill="none"
                stroke={s.color}
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            {s.pts.map((v, i) =>
              v === null ? null : (
                <circle key={i} cx={x(i)} cy={y(v)} r="4" fill="white" stroke={s.color} strokeWidth="2.5" />
              ),
            )}
          </g>
        );
      })}
    </svg>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
      <span style={{ width: 14, height: 14, borderRadius: 4, background: color, border: '2px solid var(--line)' }} />
      {label}
    </span>
  );
}

const sectionLabel = {
  fontWeight: 800,
  fontSize: 11,
  color: 'var(--ink-2)',
  letterSpacing: '.06em',
  textTransform: 'uppercase' as const,
  marginBottom: 12,
};

export function HistoryScreen() {
  // listEvalHistory is newest-first. Only graded evaluations are ever saved.
  const recent = useMemo(() => {
    const cutoff = Date.now() - 30 * DAY_MS;
    return listEvalHistory().filter((e) => e.savedAt >= cutoff);
  }, []);

  const chronological = useMemo(() => [...recent].reverse(), [recent]);

  const series = DOMAINS.map((d) => ({
    color: d.color,
    pts: chronological.map((e) => domainPct(e, d.key)),
  }));

  // Focus area = weakest domain across the 10 most recent cases.
  const focus = useMemo(() => {
    const last10 = recent.slice(0, 10);
    let worst: { label: string; avg: number; missed: number } | null = null;
    for (const d of DOMAINS) {
      const vals = last10.map((e) => domainPct(e, d.key)).filter((v): v is number => v !== null);
      if (vals.length === 0) continue;
      const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
      if (worst === null || avg < worst.avg) {
        const missed = last10.reduce(
          (n, e) =>
            n + (e.evaluation?.criteria ?? []).filter((c) => c.domain === d.key && c.verdict === 'missed').length,
          0,
        );
        worst = { label: d.label, avg, missed };
      }
    }
    return worst ? { ...worst, n: last10.length } : null;
  }, [recent]);

  // Only citations that resolve to a real recommendation, most-cited first.
  const guidelines = useMemo(() => {
    const counts = new Map<string, { c: Citation; n: number }>();
    for (const e of recent) {
      const refs = [
        ...(e.evaluation?.criteria ?? []).map((cr) => cr.guideline_ref),
        e.evaluation?.safety_breach?.guideline_ref,
      ];
      for (const ref of refs) {
        const c = cite(ref);
        if (!c) continue;
        const cur = counts.get(c.key);
        if (cur) cur.n += 1;
        else counts.set(c.key, { c, n: 1 });
      }
    }
    return [...counts.values()].sort((a, b) => b.n - a.n).map((x) => x.c);
  }, [recent]);

  // Recurring gaps: criteria that were missed or only partly met, counted over
  // the criteria's own applicable cases (not over every case).
  const gaps = useMemo(() => {
    type Gap = { label: string; applied: number; gap: number; missed: number; ref: string | null };
    const byKey = new Map<string, Gap>();
    for (const e of recent.slice(0, 10)) {
      const labels = new Map<string, string>();
      try {
        const c = e.patientSnapshot?.case;
        if (c) {
          const r = getRubricFor(c);
          for (const cr of [...r.data_gathering, ...r.clinical_management, ...r.interpersonal]) {
            labels.set(cr.criterion_id, cr.label);
          }
        }
      } catch {
        /* rubric unavailable: fall back to the criterion id */
      }
      const seen = new Set<string>();
      for (const cr of e.evaluation?.criteria ?? []) {
        const label = labels.get(cr.criterion_id) ?? cr.criterion_id;
        // Group by label only: the same criterion can sit under different
        // domains in different cases' rubrics.
        const key = label;
        if (seen.has(key)) continue;
        seen.add(key);
        const g = byKey.get(key) ?? { label, applied: 0, gap: 0, missed: 0, ref: null };
        g.applied += 1;
        if (cr.verdict !== 'met') {
          g.gap += 1;
          if (cr.verdict === 'missed') g.missed += 1;
        }
        if (!g.ref && cite(cr.guideline_ref)) g.ref = cr.guideline_ref ?? null;
        byKey.set(key, g);
      }
    }
    return [...byKey.values()]
      .filter((g) => g.gap > 0)
      .sort((a, b) => b.gap - a.gap || b.gap / b.applied - a.gap / a.applied)
      .slice(0, 3);
  }, [recent]);

  const attendingNote = recent[0]?.evaluation?.improvements?.[0]?.trim() ?? null;

  // Red-flag cases = urgent/critical presentations the trainee was graded on.
  const redFlagCases = recent.filter((e) => {
    const sev = e.patientSnapshot?.case?.severity;
    return sev === 'critical' || sev === 'urgent';
  }).length;
  const breaches = recent.filter((e) => !!e.evaluation?.safety_breach);
  const latestBreach = breaches[0]?.evaluation?.safety_breach ?? null;
  const latestBreachCite = cite(latestBreach?.guideline_ref);

  return (
    <div className="screen" style={{ background: 'var(--cream)', overflowY: 'auto' }}>
      <TopBar here={1} steps={['Profile', 'History']} />
      <div style={{ padding: '28px 36px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 18 }}>
          <div>
            <h1 style={{ fontSize: 36 }}>Your training log</h1>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-2)', marginTop: 4 }}>
              The story is the trend, not any single case.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <span className="chip butter">last 30 days</span>
            <button
              type="button"
              className="btn-plush ghost"
              style={{ fontSize: 13, padding: '8px 14px' }}
              onClick={() => store.setScreen('home')}
            >
              ← Profile
            </button>
          </div>
        </div>

        {recent.length === 0 ? (
          <div className="plush" style={{ padding: 28, background: 'white', textAlign: 'center' }}>
            <div style={{ fontSize: 22, fontWeight: 900 }}>No graded cases yet</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-2)', margin: '8px 0 18px' }}>
              Finish an encounter and let the attending grade it. It will show up here.
            </div>
            <button type="button" className="btn-plush primary" onClick={() => store.setScreen('library')}>
              Start a case →
            </button>
          </div>
        ) : (
          <>
            <div className="plush" style={{ padding: 16, marginBottom: 18, background: 'white' }}>
              <div style={sectionLabel}>DOMAIN TRENDS · last 30 days</div>
              <TrendChart series={series} />
              <div
                style={{
                  display: 'flex',
                  gap: 14,
                  marginTop: 12,
                  justifyContent: 'center',
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                {DOMAINS.map((d) => (
                  <Legend key={d.key} color={d.color} label={d.label} />
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 18 }}>
              <div className="plush" style={{ padding: 16 }}>
                <div style={sectionLabel}>CASE TIMELINE</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {recent.map((e, i) => (
                    <div
                      key={e.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => store.viewEvalHistory(e.id)}
                      onKeyDown={(ev) => {
                        if (ev.key === 'Enter' || ev.key === ' ') store.viewEvalHistory(e.id);
                      }}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '90px 28px 1fr 110px 30px',
                        gap: 10,
                        alignItems: 'center',
                        padding: '8px 8px',
                        cursor: 'pointer',
                        borderBottom: i < recent.length - 1 ? '2px dashed rgba(43,30,22,0.15)' : 'none',
                      }}
                    >
                      <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--ink-2)' }}>
                        {formatDay(e.savedAt)}
                      </span>
                      <div
                        style={{
                          width: 22,
                          height: 22,
                          borderRadius: '50%',
                          background: VERDICT_COLOR[e.verdict],
                          border: '2.5px solid var(--line)',
                          boxShadow: '0 2px 0 var(--line)',
                        }}
                      />
                      <div>
                        <div style={{ fontWeight: 800, fontSize: 14 }}>{e.caseName}</div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ink-2)' }}>{e.diagnosisLabel}</div>
                      </div>
                      <span className="chip" style={{ background: VERDICT_COLOR[e.verdict], fontSize: 11 }}>
                        {VERDICT_LABEL[e.verdict]}
                      </span>
                      <span style={{ fontSize: 16, fontWeight: 900, color: 'var(--ink-2)' }}>›</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {(focus || gaps.length > 0) && (
                  <div className="plush" style={{ padding: 16, background: 'var(--peach)' }}>
                    <div className="chip" style={{ background: 'white', marginBottom: 10 }}>
                      🎯 AREA TO IMPROVE
                    </div>
                    {focus && (
                      <div style={{ fontSize: 22, fontWeight: 900, lineHeight: 1.1 }}>
                        {focus.label}{' '}
                        <span style={{ fontSize: 13, fontWeight: 700 }}>
                          · avg {Math.round(focus.avg)}% over your last {focus.n} case{focus.n === 1 ? '' : 's'}
                        </span>
                      </div>
                    )}
                    {gaps.map((g) => {
                      const c = cite(g.ref);
                      return (
                        <div key={g.label} style={{ marginTop: 10, fontSize: 13, fontWeight: 600 }}>
                          <div style={{ fontWeight: 800 }}>{g.label}</div>
                          <div style={{ fontSize: 12 }}>
                            {g.missed === g.gap ? 'missed' : 'missed or only partly met'} in {g.gap} of {g.applied}{' '}
                            case{g.applied === 1 ? '' : 's'}
                          </div>
                          {c && (
                            <div style={{ marginTop: 4 }}>
                              <CitationChip c={c} />
                            </div>
                          )}
                        </div>
                      );
                    })}
                    {attendingNote && (
                      <div style={{ fontSize: 12, fontWeight: 600, marginTop: 10, fontStyle: 'italic' }}>
                        Attending, latest case: {attendingNote}
                      </div>
                    )}
                  </div>
                )}

                <div className="plush" style={{ padding: 16 }}>
                  <div style={{ ...sectionLabel, marginBottom: 10 }}>GUIDELINES YOU'VE TOUCHED</div>
                  {guidelines.length === 0 ? (
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-2)' }}>
                      No verified citations in your graded cases yet.
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {guidelines.map((c) => (
                        <CitationChip key={c.key} c={c} />
                      ))}
                    </div>
                  )}
                </div>

                <div className="plush" style={{ padding: 16, background: 'var(--rose)' }}>
                  <div className="chip" style={{ background: 'white', marginBottom: 10 }}>
                    🚩 RED-FLAG CASES
                  </div>
                  <div style={{ fontSize: 32, fontWeight: 900, lineHeight: 1 }}>
                    {redFlagCases} / {recent.length}
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 700, marginTop: 4 }}>
                    graded cases were red-flag (urgent or critical) presentations
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 700, marginTop: 10 }}>
                    Safety breaches flagged: {breaches.length}
                  </div>
                  {latestBreach && (
                    <div style={{ fontSize: 12, fontWeight: 600, marginTop: 4 }}>
                      Latest: {latestBreach.what}
                      {latestBreachCite && (
                        <div style={{ marginTop: 4 }}>
                          <CitationChip c={latestBreachCite} />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}