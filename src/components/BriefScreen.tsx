import { DoodleScatter, PatientFace, TopBar } from './primitives';
import { getCase, getPatientCase } from '../data/cases';
import { store, useStore, useTweaks } from '../game/store';

interface VitalCard {
  label: string;
  value: string;
  unit: string;
  color: string;
  icon: string;
}

function buildVitals(p?: { hr: number; bp: string; spo2: number; temp: number; rr: number }): VitalCard[] {
  return [
    { label: 'HR', value: String(p?.hr ?? 88), unit: 'bpm', color: 'var(--rose)', icon: '❤' },
    { label: 'BP', value: p?.bp ?? '120/80', unit: 'mmHg', color: 'var(--peach)', icon: '⌥' },
    { label: 'RR', value: String(p?.rr ?? 16), unit: '/min', color: 'var(--sky)', icon: '~' },
    { label: 'SpO₂', value: String(p?.spo2 ?? 98), unit: '%', color: 'var(--mint)', icon: '○' },
    { label: 'Temp', value: (p?.temp ?? 36.7).toFixed(1), unit: '°C', color: 'var(--butter)', icon: '☼' },
  ];
}

function StopwatchDial() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64">
      <rect x="28" y="2" width="8" height="8" rx="2" fill="var(--ink-2)" />
      <circle cx="32" cy="36" r="26" fill="white" stroke="var(--line)" strokeWidth="4" />
      <circle cx="32" cy="36" r="19" fill="var(--mint)" stroke="var(--line)" strokeWidth="2.5" />
      <line x1="32" y1="36" x2="32" y2="22" stroke="var(--line)" strokeWidth="3" strokeLinecap="round" />
      <line x1="32" y1="36" x2="41" y2="36" stroke="var(--line)" strokeWidth="3" strokeLinecap="round" />
      <circle cx="32" cy="36" r="2.5" fill="var(--line)" />
    </svg>
  );
}

export function BriefScreen() {
  const tweaks = useTweaks();
  const caseId = useStore((s) => s.selectedCaseId);
  const c = getCase(caseId);
  const patient = getPatientCase(caseId);
  const VITALS = buildVitals(patient?.vitals);
  const chiefComplaint = patient?.chiefComplaint ?? c.complaint;
  const arrivalBlurb = patient?.arrivalBlurb ?? 'Looks well. No acute distress.';
  const severityChip =
    patient?.severity === 'critical'
      ? { label: 'critical · resuscitate', tone: 'rose' }
      : patient?.severity === 'urgent'
        ? { label: 'urgent', tone: 'peach' }
        : { label: 'first presentation', tone: 'rose' };

  return (
    <div className="screen bg-cream-2" style={{ position: 'relative' }}>
      <TopBar here={3} steps={['Polyclinic', 'GP', 'Case', 'Brief']} />

      <DoodleScatter
        items={[
          { kind: 'sparkle', x: 50, y: 110, size: 22, color: '#FFD86B' },
          { kind: 'sparkle', x: '94%', y: 140, size: 20, color: '#5AB7F2' },
          { kind: 'leaf', x: 40, y: '80%', size: 30, color: 'var(--mint)', anim: 'drift' },
        ]}
      />

      <div
        style={{
          maxWidth: 780,
          margin: '0 auto',
          padding: '32px 24px 48px',
        }}
      >
        {/* Folder tab header */}
        <div style={{ display: 'flex', gap: 8, marginLeft: 24 }}>
          <div
            style={{
              background: 'var(--butter)',
              border: '3px solid var(--line)',
              borderBottom: 'none',
              borderRadius: '14px 14px 0 0',
              padding: '8px 20px',
              fontWeight: 900,
              fontSize: 13,
              textTransform: 'uppercase',
              letterSpacing: '.04em',
            }}
          >
            Case File · #07
          </div>
        </div>

        {/* Main folder body */}
        <div
          className="plush-lg"
          style={{
            background: 'white',
            padding: 0,
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          {/* Header strip with polaroid + name */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              padding: '24px 28px',
              background: 'var(--peach)',
              borderBottom: '4px solid var(--line)',
            }}
          >
            <div
              style={{
                background: 'white',
                border: '3px solid var(--line)',
                borderRadius: 8,
                padding: 6,
                transform: 'rotate(-4deg)',
                boxShadow: 'var(--plush-tiny)',
              }}
            >
              <PatientFace style={tweaks.avatarStyle} skin={c.skin} hair={c.hair} size={80} mood={c.mood} accessory={c.accessory} />
            </div>
            <div style={{ flex: 1 }}>
              <h1 style={{ fontSize: 30, lineHeight: 1.05, color: 'var(--ink)' }}>{c.name}</h1>
              <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--ink)', opacity: 0.75, marginTop: 2 }}>
                {c.age} y · {c.sex === 'F' ? 'Female' : 'Male'} · {c.cond}
              </div>
            </div>
            <span className={`chip ${severityChip.tone}`}>{severityChip.label}</span>
          </div>

          <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
            {/* Chief complaint — quote card */}
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div style={{ fontSize: 36, lineHeight: 1, color: 'var(--peach-deep)', fontWeight: 900 }}>“</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 11, color: 'var(--ink-2)', letterSpacing: '.06em', textTransform: 'uppercase' }}>
                  Chief complaint
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.4, marginTop: 2 }}>
                  {chiefComplaint}
                </div>
              </div>
            </div>

            <div style={{ borderTop: '2.5px dashed rgba(43,30,22,0.2)' }} />

            {/* Vitals — horizontal strip */}
            <div>
              <div style={{ fontWeight: 800, fontSize: 11, color: 'var(--ink-2)', letterSpacing: '.06em', textTransform: 'uppercase', marginBottom: 8 }}>
                Triage vitals
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {VITALS.map((v) => (
                  <div
                    key={v.label}
                    style={{
                      flex: '1 1 90px',
                      background: v.color,
                      border: '3px solid var(--line)',
                      borderRadius: 12,
                      padding: '8px 10px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <span style={{ fontSize: 18 }}>{v.icon}</span>
                    <div>
                      <div style={{ fontWeight: 900, fontSize: 15, lineHeight: 1 }}>{v.value}<span style={{ fontSize: 10, fontWeight: 700, opacity: 0.7 }}> {v.unit}</span></div>
                      <div style={{ fontSize: 10, fontWeight: 700 }}>{v.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ borderTop: '2.5px dashed rgba(43,30,22,0.2)' }} />

            {/* Bench note + task, side by side */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div>
                <div style={{ fontWeight: 800, fontSize: 11, color: 'var(--ink-2)', letterSpacing: '.06em', textTransform: 'uppercase' }}>
                  On the bench
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>{arrivalBlurb}</div>
              </div>
              <div
                style={{
                  background: 'var(--butter)',
                  border: '3px solid var(--line)',
                  borderRadius: 'var(--r-md)',
                  padding: 12,
                }}
              >
                <div style={{ fontWeight: 800, fontSize: 11, color: 'var(--ink)', letterSpacing: '.06em', textTransform: 'uppercase', marginBottom: 4 }}>
                  Your task
                </div>
                <ol style={{ margin: 0, paddingLeft: 16, fontSize: 12.5, fontWeight: 700, lineHeight: 1.5 }}>
                  <li>Take a focused history</li>
                  <li>Examine if appropriate</li>
                  <li>Agree a plan</li>
                </ol>
              </div>
            </div>
          </div>
        </div>

        {/* Timer + CTA row, below the folder */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            marginTop: 24,
          }}
        >
          <div
            className="plush"
            style={{
              background: 'white',
              padding: '10px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <StopwatchDial />
            <div>
              <div style={{ fontWeight: 800, fontSize: 10, color: 'var(--ink-2)', textTransform: 'uppercase', letterSpacing: '.06em' }}>
                Your time
              </div>
              <div style={{ fontSize: 22, fontWeight: 900, color: 'var(--peach-deep)' }}>8:00</div>
            </div>
          </div>

          <button
            type="button"
            className="btn-plush primary breathe"
            style={{ fontSize: 20, padding: '18px 0', flex: 1 }}
            onClick={() => store.setScreen('encounter')}
          >
            ✊ Knock and enter
          </button>
        </div>
      </div>
    </div>
  );
}