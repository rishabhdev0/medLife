import { useEffect, useRef, useState } from 'react';
import { DoodleScatter, PatientFace, TopBar } from './primitives';
import { getCase, getPatientCase } from '../data/cases';
import { store, useStore, useTweaks } from '../game/store';

/* Hints OFF by default: the condition name and abnormal-vital flags stay hidden, so the
   trainee works the problem out from the history. Set to true to show them by default. */
const DEFAULT_HINTS = false;

interface VitalCard {
  label: string;
  value: string;
  unit: string;
  color: string;
  icon: string;
  flag: { text: string; level: 'warn' | 'alert' } | null;
}

/* General adult reference ranges. Not applied to children. */
function flagFor(label: string, raw: string): VitalCard['flag'] {
  if (label === 'BP') {
    const [s, d] = raw.split('/').map(Number);
    if (Number.isNaN(s) || Number.isNaN(d)) return null;
    if (s >= 180 || d >= 120) return { text: 'very high', level: 'alert' };
    if (s >= 140 || d >= 90) return { text: 'high', level: 'warn' };
    if (s < 90 || d < 60) return { text: 'low', level: 'warn' };
    return null;
  }
  const n = Number(raw);
  if (Number.isNaN(n)) return null;
  if (label === 'HR') return n > 130 ? { text: 'very high', level: 'alert' } : n > 100 ? { text: 'high', level: 'warn' } : n < 60 ? { text: 'low', level: 'warn' } : null;
  if (label === 'RR') return n > 24 ? { text: 'very high', level: 'alert' } : n > 20 ? { text: 'high', level: 'warn' } : n < 12 ? { text: 'low', level: 'warn' } : null;
  if (label === 'SpO₂') return n < 90 ? { text: 'very low', level: 'alert' } : n < 95 ? { text: 'low', level: 'warn' } : null;
  if (label === 'Temp') return n >= 39.5 ? { text: 'very high', level: 'alert' } : n >= 38 ? { text: 'fever', level: 'warn' } : n < 36 ? { text: 'low', level: 'warn' } : null;
  return null;
}

function buildVitals(p?: { hr: number; bp: string; spo2: number; temp: number; rr: number }): VitalCard[] {
  const base = [
    { label: 'HR', value: String(p?.hr ?? 88), unit: 'bpm', color: 'var(--rose)', icon: '❤' },
    { label: 'BP', value: p?.bp ?? '120/80', unit: 'mmHg', color: 'var(--peach)', icon: '⌥' },
    { label: 'RR', value: String(p?.rr ?? 16), unit: '/min', color: 'var(--sky)', icon: '~' },
    { label: 'SpO₂', value: String(p?.spo2 ?? 98), unit: '%', color: 'var(--mint)', icon: '○' },
    { label: 'Temp', value: (p?.temp ?? 36.7).toFixed(1), unit: '°C', color: 'var(--butter)', icon: '☼' },
  ];
  return base.map((v) => ({ ...v, flag: flagFor(v.label, v.value) }));
}

function StopwatchDial() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
      <rect x="28" y="2" width="8" height="8" rx="2" fill="var(--ink-2)" />
      <circle cx="32" cy="36" r="26" fill="white" stroke="var(--line)" strokeWidth="4" />
      <circle cx="32" cy="36" r="19" fill="var(--mint)" stroke="var(--line)" strokeWidth="2.5" />
      <line x1="32" y1="36" x2="32" y2="22" stroke="var(--line)" strokeWidth="3" strokeLinecap="round" />
      <line x1="32" y1="36" x2="41" y2="36" stroke="var(--line)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="36" r="2.5" fill="var(--line)" />
    </svg>
  );
}

const heading = { fontWeight: 800, fontSize: 14, marginBottom: 8 } as const;
const TASKS = ['Take a focused history', 'Examine if appropriate', 'Agree a plan'];

export function BriefScreen() {
  const tweaks = useTweaks();
  const caseId = useStore((s) => s.selectedCaseId);
  const c = getCase(caseId);
  const patient = getPatientCase(caseId);

  const [hints, setHints] = useState(DEFAULT_HINTS);
  const [ticked, setTicked] = useState<boolean[]>([false, false, false]);
  const [knocking, setKnocking] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    try {
      const v = localStorage.getItem('ml_hints');
      if (v !== null) setHints(v === '1');
    } catch { /* storage blocked */ }
    return () => window.clearTimeout(timer.current);
  }, []);

  const toggleHints = () => {
    const next = !hints;
    setHints(next);
    try { localStorage.setItem('ml_hints', next ? '1' : '0'); } catch { /* storage blocked */ }
  };

  const knock = () => {
    if (knocking) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return store.setScreen('encounter');
    setKnocking(true);
    timer.current = window.setTimeout(() => store.setScreen('encounter'), 650);
  };
  const knockRef = useRef(knock);
  knockRef.current = knock;

  /* Enter anywhere except on a control knocks */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === 'Enter' && !['BUTTON', 'INPUT', 'TEXTAREA', 'A'].includes(t.tagName)) knockRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const VITALS = buildVitals(patient?.vitals);
  const showFlags = hints && c.age >= 18;
  const chiefComplaint = patient?.chiefComplaint ?? c.complaint;
  const arrivalBlurb = patient?.arrivalBlurb ?? 'Looks well. No acute distress.';
  const severityChip =
    patient?.severity === 'critical'
      ? { label: 'critical · resuscitate', tone: 'rose' }
      : patient?.severity === 'urgent'
        ? { label: 'urgent', tone: 'peach' }
        : { label: 'first presentation', tone: 'rose' };
  const fileNo = String(caseId).match(/(\d+)$/)?.[1];
  const tasksDone = ticked.filter(Boolean).length;

  return (
    <div className="screen bg-cream-2" style={{ position: 'relative' }}>
      <style>{`
        .brief-grid { display: grid; grid-template-columns: 5fr 7fr; gap: 22px; }
        @media (max-width: 820px) { .brief-grid { grid-template-columns: 1fr; } }
        @keyframes knock { 0%,100% { transform: rotate(0) } 15% { transform: rotate(-5deg) translateX(-6px) } 30% { transform: rotate(4deg) translateX(5px) }
          45% { transform: rotate(-4deg) translateX(-4px) } 60% { transform: rotate(3deg) translateX(3px) } 80% { transform: rotate(0) } }
        .knocking { animation: knock 650ms ease-in-out; }
        @media (prefers-reduced-motion: reduce) { .knocking { animation: none; } }
      `}</style>
      <TopBar here={3} steps={['Polyclinic', 'GP', 'Case', 'Brief']} />

      <DoodleScatter
        items={[
          { kind: 'sparkle', x: 50, y: 110, size: 22, color: '#FFD86B' },
          { kind: 'sparkle', x: '94%', y: 140, size: 20, color: '#5AB7F2' },
          { kind: 'leaf', x: 40, y: '80%', size: 30, color: 'var(--mint)', anim: 'drift' },
          { kind: 'pill', x: '92%', y: '78%', size: 44, anim: 'wobble' },
        ]}
      />

      <main style={{ position: 'relative', zIndex: 1, maxWidth: 980, margin: '0 auto', padding: '28px 24px 48px' }}>
        {/* tab row: file number and the hints switch */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12, flexWrap: 'wrap', padding: '0 12px' }}>
          <div style={{ background: 'var(--butter)', border: '3px solid var(--line)', borderBottom: 'none', borderRadius: '14px 14px 0 0', padding: '8px 22px', fontWeight: 900, fontSize: 14 }}>
            Case file{fileNo ? ` #${fileNo}` : ''}
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={hints}
            onClick={toggleHints}
            title="Hints show the condition name and flag abnormal vitals"
            style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'white', border: '3px solid var(--line)', borderRadius: 999, padding: '5px 14px 5px 6px', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 800, fontSize: 13, marginBottom: 6, boxShadow: 'var(--plush-tiny)' }}
          >
            <span style={{ width: 42, height: 24, borderRadius: 999, border: '2.5px solid var(--line)', background: hints ? 'var(--mint-deep)' : 'var(--cream-2)', position: 'relative', transition: 'background 200ms' }}>
              <span style={{ position: 'absolute', top: 1.5, left: hints ? 19 : 1.5, width: 17, height: 17, borderRadius: '50%', background: 'white', border: '2.5px solid var(--line)', transition: 'left 200ms cubic-bezier(.5,1.6,.4,1)' }} />
            </span>
            Hints {hints ? 'on' : 'off'}
          </button>
        </div>

        <div className="plush-lg paper" style={{ padding: 24 }}>
          <div className="brief-grid">
            {/* LEFT: who is in the room */}
            <section style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ background: 'var(--peach)', border: '3.5px solid var(--line)', borderRadius: 20, padding: '20px 18px', textAlign: 'center', position: 'relative' }}>
                <span className={`chip ${severityChip.tone}`} style={{ position: 'absolute', top: -14, right: 14, transform: 'rotate(4deg)' }}>{severityChip.label}</span>
                <div style={{ display: 'inline-block', background: 'white', border: '3px solid var(--line)', borderRadius: 10, padding: 8, transform: 'rotate(-3deg)', boxShadow: 'var(--plush-tiny)' }}>
                  <PatientFace style={tweaks.avatarStyle} skin={c.skin} hair={c.hair} size={104} mood={c.mood} accessory={c.accessory} />
                </div>
                <h1 style={{ fontSize: 28, lineHeight: 1.05, marginTop: 14 }}>{c.name}</h1>
                <div style={{ fontWeight: 700, fontSize: 14, opacity: 0.8, marginTop: 4 }}>
                  {c.age} y · {c.sex === 'F' ? 'Female' : 'Male'}
                </div>
                {hints && (
                  <span key={c.cond} className="chip popin" style={{ marginTop: 10, background: 'white' }}>{c.cond}</span>
                )}
              </div>

              {/* the chief complaint, in the patient's own words */}
              <div style={{ position: 'relative' }}>
                <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 14 }}>In their words</div>
                <div style={{ position: 'relative', background: 'white', border: '3.5px solid var(--line)', borderRadius: 18, padding: '14px 16px', fontSize: 17, fontWeight: 700, lineHeight: 1.4, boxShadow: 'var(--plush-sm)' }}>
                  <span aria-hidden="true" style={{ color: 'var(--peach-deep)', fontWeight: 900, fontSize: 28, lineHeight: 0, marginRight: 4, verticalAlign: '-8px' }}>“</span>
                  {chiefComplaint}
                  <svg aria-hidden="true" style={{ position: 'absolute', top: -17, left: 36 }} width="26" height="18" viewBox="0 0 26 18">
                    <path d="M 2 18 L 13 3 L 24 18 Z" fill="white" stroke="var(--line)" strokeWidth="3.5" strokeLinejoin="round" />
                    <line x1="2" y1="18" x2="24" y2="18" stroke="white" strokeWidth="5" />
                  </svg>
                </div>
              </div>
            </section>

            {/* RIGHT: what you know and what to do */}
            <section style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div>
                <div style={heading}>
                  Triage vitals {showFlags && <span style={{ fontWeight: 700, color: 'var(--ink-2)' }}>· adult reference ranges</span>}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(118px, 1fr))', gap: 10 }}>
                  {VITALS.map((v) => {
                    const f = showFlags ? v.flag : null;
                    return (
                      <div
                        key={v.label}
                        aria-label={`${v.label} ${v.value} ${v.unit}${f ? `, ${f.text}` : ''}`}
                        style={{ background: v.color, border: `${f ? 4 : 3}px solid var(--line)`, borderRadius: 14, padding: '10px 12px', boxShadow: f ? 'var(--plush-tiny)' : 'none' }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, fontWeight: 800 }}>
                          <span>{v.label}</span>
                          <span aria-hidden="true" style={{ fontSize: 16 }}>{v.icon}</span>
                        </div>
                        <div style={{ fontWeight: 900, fontSize: 22, lineHeight: 1.1, marginTop: 4 }}>
                          {v.value}<span style={{ fontSize: 11, fontWeight: 700, opacity: 0.7 }}> {v.unit}</span>
                        </div>
                        {f && (
                          <div className="popin" style={{ display: 'inline-block', marginTop: 6, fontSize: 11, fontWeight: 900, padding: '1px 8px', border: '2px solid var(--line)', borderRadius: 999, background: f.level === 'alert' ? 'var(--rose-deep)' : 'white', color: f.level === 'alert' ? 'white' : 'var(--ink)' }}>
                            {f.text}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <div style={heading}>On the bench</div>
                <div style={{ background: 'white', border: '3px solid var(--line)', borderRadius: 14, padding: '10px 14px', fontSize: 14, fontWeight: 600 }}>
                  {arrivalBlurb}
                </div>
              </div>

              <div style={{ background: 'var(--butter)', border: '3.5px solid var(--line)', borderRadius: 18, padding: '14px 16px', boxShadow: 'var(--plush-tiny)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontWeight: 800, fontSize: 14 }}>Your task</span>
                  <span style={{ fontWeight: 800, fontSize: 12 }}>{tasksDone} of {TASKS.length}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {TASKS.map((t, i) => (
                    <label key={t} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={ticked[i]}
                        onChange={() => setTicked((p) => p.map((x, j) => (j === i ? !x : x)))}
                        style={{ width: 20, height: 20, accentColor: 'var(--mint-deep)', cursor: 'pointer' }}
                      />
                      <span style={{ textDecoration: ticked[i] ? 'line-through' : 'none', opacity: ticked[i] ? 0.6 : 1 }}>{t}</span>
                    </label>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 20, marginTop: 24 }}>
          <div className="plush" style={{ background: 'white', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <StopwatchDial />
            <div>
              <div style={{ fontWeight: 800, fontSize: 12, color: 'var(--ink-2)' }}>Your time</div>
              <div style={{ fontSize: 22, fontWeight: 900, color: 'var(--peach-deep)' }}>8:00</div>
            </div>
          </div>

          <button
            type="button"
            className={`btn-plush primary ${knocking ? 'knocking' : 'breathe'}`}
            style={{ fontSize: 20, padding: '18px 0', flex: 1, minWidth: 220 }}
            onClick={knock}
            disabled={knocking}
          >
            {knocking ? 'Knock knock…' : '✊ Knock and enter'}
          </button>
        </div>
        <div style={{ textAlign: 'center', marginTop: 10, fontSize: 12, fontWeight: 700, color: 'var(--ink-2)' }}>
          Press Enter to knock
        </div>
      </main>
    </div>
  );
}