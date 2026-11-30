import { useState, useMemo } from 'react';
import { Doodle, DoodleScatter, PatientFace, TopBar } from './primitives';
import { CASES, getCase } from '../data/cases';
import { CLINIC_IDS, CLINIC_LABELS, type ClinicId } from '../game/clinic';
import { store, useGameState, useTweaks } from '../game/store';
import { listEvalHistory } from '../data/evalHistory';

const CLINIC_ICON: Record<ClinicId, string> = {
  'all-specialties': '🌈',
  'internal-medicine': '🩺',
  cardiology: '❤️',
  neurology: '🧠',
  neurosurgery: '🧠',
  dermatology: '🌿',
  endocrinology: '🍯',
  gastroenterology: '🍽️',
  pulmonology: '🫁',
  nephrology: '💧',
  rheumatology: '🦴',
  hematology: '🩸',
  oncology: '🎗️',
  'infectious-disease': '🦠',
  'allergy-immunology': '🌼',
  psychiatry: '💭',
  obgyn: '🌷',
  urology: '💧',
  ophthalmology: '👁️',
  ent: '👂',
  orthopedics: '🦴',
  pmr: '🏃',
  pediatrics: '🧸',
  'general-surgery': '🔪',
  'cardiothoracic-vascular-surgery': '🫀',
};

/* makes a div behave like a button for keyboard users */
const press = (fn: () => void) => ({
  role: 'button' as const,
  tabIndex: 0,
  onClick: fn,
  onKeyDown: (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fn();
    }
  },
});

export function GPRoomScreen() {
  const tweaks = useTweaks();
  const state = useGameState();
  const activeClinic = state.polyclinic.clinic;
  const [query, setQuery] = useState('');

  /* cases finished before, matched by case id from your saved reviews */
  const doneIds = useMemo(() => new Set(listEvalHistory().map((e) => e.caseId)), []);

  /* per-specialty totals and finished counts, built once */
  const stats = useMemo(() => {
    const m = new Map<string, { total: number; done: number }>();
    m.set('all-specialties', { total: CASES.length, done: CASES.filter((c) => doneIds.has(c.id)).length });
    for (const c of CASES) {
      const s = m.get(c.clinic) ?? { total: 0, done: 0 };
      s.total += 1;
      if (doneIds.has(c.id)) s.done += 1;
      m.set(c.clinic, s);
    }
    return m;
  }, [doneIds]);

  const availableClinics = useMemo(
    () => CLINIC_IDS.filter((id) => id === 'all-specialties' || (stats.get(id)?.total ?? 0) > 0),
    [stats],
  );
  const visibleClinics = availableClinics.filter((id) =>
    CLINIC_LABELS[id].toLowerCase().includes(query.trim().toLowerCase()),
  );

  const active = stats.get(activeClinic) ?? { total: 0, done: 0 };
  const nextId =
    store.pickNextCaseId() ??
    (activeClinic === 'all-specialties' ? CASES : CASES.filter((c) => c.clinic === activeClinic))[0]?.id;
  const next = nextId ? getCase(nextId) : null;
  const pct = active.total ? Math.round((active.done / active.total) * 100) : 0;

  const surprise = () => {
    const pool = availableClinics.filter((id) => id !== 'all-specialties' && id !== activeClinic);
    if (pool.length) store.setPolyclinicClinic(pool[Math.floor(Math.random() * pool.length)]);
  };

  return (
    <div className="screen bg-peach-soft" style={{ position: 'relative' }}>
      <TopBar here={1} steps={['Polyclinic', 'GP']} />

      <DoodleScatter
        items={[
          { kind: 'cloud', x: 40, y: 90, size: 90, color: '#fff' },
          { kind: 'cloud', x: '88%', y: 110, size: 110, color: '#fff' },
          { kind: 'sparkle', x: '12%', y: 330, size: 24, color: '#FFD86B' },
          { kind: 'star', x: 70, y: 640, size: 30, color: '#FFD86B', anim: 'wobble' },
          { kind: 'pill', x: '90%', y: 700, size: 56, anim: 'wobble' },
        ]}
      />

      <main style={{ position: 'relative', zIndex: 1, maxWidth: 1080, margin: '0 auto', padding: '30px 24px 40px' }}>
        <header style={{ textAlign: 'center' }}>
          <span className="chip butter">🏥 General practice</span>
          <h1 style={{ fontSize: 42, lineHeight: 1.05, marginTop: 14 }}>How would you like to start?</h1>
          <div style={{ fontSize: 16, color: 'var(--ink-2)', fontWeight: 600, margin: '8px auto 0', maxWidth: 620 }}>
            Choose a specialty and the next patient walks straight in, or open the case folder and pick one yourself.
          </div>
        </header>

        {/* specialty picker: all 24 visible, searchable */}
        <section className="plush" style={{ marginTop: 24, padding: 18, background: 'white' }} aria-label="Choose a specialty">
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginBottom: 14 }}>
            <div style={{ fontWeight: 800, fontSize: 16, marginRight: 'auto' }}>
              Specialty: {CLINIC_ICON[activeClinic]} {CLINIC_LABELS[activeClinic]}
            </div>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search specialties"
              aria-label="Search specialties"
              style={{ fontFamily: 'inherit', fontWeight: 700, fontSize: 14, padding: '8px 14px', border: '2.5px solid var(--line)', borderRadius: 'var(--r-pill)', outline: 'none', minWidth: 180 }}
            />
            <button type="button" className="chip tap" onClick={surprise} style={{ background: 'var(--rose)', cursor: 'pointer', fontFamily: 'inherit' }}>
              🎲 Surprise me
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 10 }}>
            {visibleClinics.map((id) => {
              const on = id === activeClinic;
              const s = stats.get(id) ?? { total: 0, done: 0 };
              return (
                <button
                  key={id}
                  type="button"
                  className="tap"
                  aria-pressed={on}
                  onClick={() => store.setPolyclinicClinic(id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10, textAlign: 'left',
                    fontFamily: 'inherit', cursor: 'pointer', padding: '10px 12px',
                    background: on ? 'var(--butter)' : 'var(--cream)',
                    border: `${on ? 3.5 : 2.5}px solid var(--line)`,
                    borderRadius: 16, boxShadow: on ? 'var(--plush-tiny)' : 'none', color: 'var(--ink)',
                  }}
                >
                  <span style={{ fontSize: 22 }}>{CLINIC_ICON[id]}</span>
                  <span style={{ minWidth: 0 }}>
                    <span style={{ display: 'block', fontWeight: 800, fontSize: 13, lineHeight: 1.15 }}>{CLINIC_LABELS[id]}</span>
                    <span style={{ display: 'block', fontWeight: 700, fontSize: 11, color: 'var(--ink-2)' }}>
                      {s.done > 0 ? `${s.done} of ${s.total} done` : `${s.total} cases`}
                    </span>
                  </span>
                </button>
              );
            })}
            {visibleClinics.length === 0 && (
              <div style={{ gridColumn: '1 / -1', fontWeight: 700, color: 'var(--ink-2)', padding: 8 }}>
                No specialty matches “{query}”. Clear the search to see all {availableClinics.length - 1}.
              </div>
            )}
          </div>
        </section>

        {/* the two ways in */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 28, padding: '34px 0 10px' }}>
          <div
            key={next?.id ?? 'none'}
            className={`tap plush-lg popin ${next ? 'breathe' : ''}`}
            {...(next ? press(() => store.acceptNextPatient()) : {})}
            aria-disabled={!next}
            aria-label={next ? `Accept the next patient, ${next.name}` : 'No patient queued'}
            style={{ background: 'var(--mint)', padding: 32, position: 'relative', transform: 'rotate(-0.8deg)', opacity: next ? 1 : 0.55, cursor: next ? 'pointer' : 'not-allowed' }}
          >
            <div style={{ position: 'absolute', top: -14, left: 24 }} className="chip rose">1 · Accept</div>
            <div className="floaty" style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
              <div className="plush" style={{ width: 160, height: 160, background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                {next ? (
                  <PatientFace style={tweaks.avatarStyle} skin={next.skin} hair={next.hair} size={130} mood={next.mood} accessory={next.accessory} />
                ) : (
                  <span style={{ fontSize: 42 }}>{CLINIC_ICON[activeClinic]}</span>
                )}
                <span style={{ position: 'absolute', top: 8, right: 8 }}><Doodle kind="sparkle" size={22} color="#FFD86B" /></span>
              </div>
            </div>
            <h2 style={{ fontSize: 28, lineHeight: 1.1, textAlign: 'center', marginBottom: 8 }}>Accept the next patient</h2>
            <div style={{ fontSize: 14, color: 'var(--ink-2)', fontWeight: 600, textAlign: 'center', marginBottom: 14, minHeight: 42 }}>
              {next ? `${next.name} walks in next, straight into the consultation.` : `No cases queued for ${CLINIC_LABELS[activeClinic]} yet.`}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
              {next && (
                <>
                  <span className="chip" style={{ background: 'white' }}>{next.name.split(' ')[0]} · {next.age}</span>
                  <span className="chip rose">{next.cond}</span>
                </>
              )}
            </div>
            <div style={{ marginTop: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 800, marginBottom: 4 }}>
                <span>{CLINIC_ICON[activeClinic]} {CLINIC_LABELS[activeClinic]}</span>
                <span>{active.done} of {active.total} done</span>
              </div>
              <div style={{ height: 10, background: 'white', border: '2px solid var(--line)', borderRadius: 10, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${pct}%`, background: 'var(--mint-deep)', transition: 'width 500ms ease' }} />
              </div>
            </div>
          </div>

          <div
            className="tap plush-lg popin"
            {...press(() => store.setScreen('library'))}
            aria-label="Pick from the charts"
            style={{ background: 'var(--sky)', padding: 32, position: 'relative', transform: 'rotate(0.8deg)', animationDelay: '.1s' }}
          >
            <div style={{ position: 'absolute', top: -14, left: 24 }} className="chip butter">2 · Browse</div>
            <div className="floaty" style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
              <div className="plush" style={{ width: 160, height: 160, background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ChartFolder />
              </div>
            </div>
            <h2 style={{ fontSize: 28, lineHeight: 1.1, textAlign: 'center', marginBottom: 8 }}>Pick from the charts</h2>
            <div style={{ fontSize: 14, color: 'var(--ink-2)', fontWeight: 600, textAlign: 'center', marginBottom: 14, minHeight: 42 }}>
              Open the case folder, filter by specialty or red flag. Finished cases get a ribbon.
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className="chip" style={{ background: 'white' }}>📁 {CASES.length} cases</span>
              <span className="chip butter">filterable</span>
            </div>
          </div>
        </section>

        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 26 }}>
          <button type="button" className="btn-plush ghost" style={{ fontSize: 14, padding: '10px 18px' }} onClick={() => store.setScreen('mode')}>
            ← Back to corridor
          </button>
        </div>
      </main>
    </div>
  );
}

function ChartFolder() {
  const stroke = 'var(--line)';
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden="true">
      <rect x="14" y="22" width="92" height="14" rx="4" fill="#FFD86B" stroke={stroke} strokeWidth="3.5" />
      <rect x="10" y="30" width="100" height="78" rx="10" fill="#FFB68A" stroke={stroke} strokeWidth="4" />
      <rect x="20" y="42" width="80" height="60" rx="6" fill="white" stroke={stroke} strokeWidth="3" />
      <line x1="30" y1="56" x2="86" y2="56" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
      <line x1="30" y1="68" x2="78" y2="68" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
      <line x1="30" y1="80" x2="70" y2="80" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
      <circle cx="92" cy="84" r="9" fill="#F47A92" stroke={stroke} strokeWidth="3" />
      <text x="92" y="88" textAnchor="middle" fontFamily="Nunito" fontWeight="900" fontSize="11" fill="white">+</text>
    </svg>
  );
}