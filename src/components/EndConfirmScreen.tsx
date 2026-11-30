import { useEffect, useState } from 'react';
import { DoodleScatter, PatientFace, TopBar } from './primitives';
import { getCase } from '../data/cases';
import { store, useStore, useTweaks } from '../game/store';
import type { EndConfirmChecks } from '../game/types';

interface Item {
  id: keyof EndConfirmChecks;
  label: string;
  sub: string;
  why: string;
}

const ITEMS: Item[] = [
  {
    id: 'sum',
    label: 'Have you summarised back to the patient?',
    sub: 'A short read-back of the story.',
    why: 'It shows you understood, and it lets the patient correct anything you got wrong.',
  },
  {
    id: 'safe',
    label: 'Have you safety-netted?',
    sub: 'What to look for, when to come back.',
    why: 'The patient leaves knowing which warning signs matter and when to return.',
  },
  {
    id: 'ice',
    label: 'Have you addressed their ideas, concerns, expectations?',
    sub: 'Did the patient feel heard?',
    why: 'What they think is wrong, what worries them, and what they hoped to get from the visit.',
  },
];

export function EndConfirmScreen() {
  const tweaks = useTweaks();
  const checked = useStore((s) => s.endConfirm);
  const caseId = useStore((s) => s.selectedCaseId);
  const c = getCase(caseId);
  const [whyOpen, setWhyOpen] = useState<string | null>(null);

  const done = ITEMS.filter((it) => checked[it.id]).length;
  const all = done === ITEMS.length;

  const bubble =
    done === 0 ? 'Is there anything else I should know?' : all ? 'Thank you, that was really helpful.' : 'Did we cover everything?';

  /* keys 1, 2, 3 tick the matching check */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (['INPUT', 'TEXTAREA'].includes(t.tagName)) return;
      const i = ['1', '2', '3'].indexOf(e.key);
      if (i >= 0) store.toggleEndConfirm(ITEMS[i].id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="screen" style={{ background: 'var(--cream)', position: 'relative' }}>
      <style>{`@media (max-width: 760px) { .wrap-patient { display: none !important; } }`}</style>
      <TopBar here={5} steps={['Polyclinic', 'GP', 'Case', 'Brief', 'Encounter', 'Wrap']} />

      <DoodleScatter
        items={[
          { kind: 'sparkle', x: 60, y: 90, size: 22, color: '#FFD86B' },
          { kind: 'sparkle', x: '88%', y: 130, size: 20, color: '#5AB7F2' },
          { kind: 'leaf', x: 50, y: '78%', size: 30, color: 'var(--mint)', anim: 'drift' },
        ]}
      />

      <main style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'center', padding: '84px 24px 48px' }}>
        <div className="plush-lg" style={{ width: '100%', maxWidth: 720, background: '#FFFCF3', padding: 36, position: 'relative', transform: 'rotate(-0.8deg)' }}>
          {/* patient and speech bubble */}
          <div className="wrap-patient" style={{ position: 'absolute', right: -38, top: -50 }} aria-hidden="true">
            <div className="floaty">
              <PatientFace style={tweaks.avatarStyle} skin={c.skin} hair={c.hair} size={110} mood={all ? 'happy' : 'neutral'} />
            </div>
            <div style={{ position: 'absolute', left: -156, top: 16, width: 160 }}>
              <div key={bubble} className="popin" style={{ position: 'relative', background: 'white', border: '3.5px solid var(--line)', borderRadius: 'var(--r-md)', padding: '8px 12px', fontWeight: 700, fontSize: 12, boxShadow: 'var(--plush-sm)' }}>
                “{bubble}”
                <svg style={{ position: 'absolute', right: -14, top: 14 }} width="20" height="22" viewBox="0 0 20 22">
                  <path d="M 0 4 L 18 12 L 0 18 Z" fill="white" stroke="var(--line)" strokeWidth="3.5" strokeLinejoin="round" />
                  <line x1="0" y1="4" x2="0" y2="18" stroke="white" strokeWidth="4" />
                </svg>
              </div>
            </div>
          </div>

          <div className="chip butter" style={{ marginBottom: 16 }}>Before you finish</div>
          <h1 style={{ fontSize: 32, lineHeight: 1.1, marginBottom: 8 }}>Take a breath.</h1>
          <div style={{ fontSize: 15, color: 'var(--ink-2)', fontWeight: 600, marginBottom: 14, maxWidth: 460 }}>
            One last check. Your ticks go to the debrief, so tick only what you actually did.
          </div>

          {/* progress */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }} role="status" aria-live="polite">
            {ITEMS.map((it) => (
              <span key={it.id} aria-hidden="true" style={{ width: 14, height: 14, borderRadius: '50%', border: '2.5px solid var(--line)', background: checked[it.id] ? 'var(--mint-deep)' : 'white', transition: 'background 200ms' }} />
            ))}
            <span style={{ fontWeight: 800, fontSize: 13, marginLeft: 4 }}>
              {done} of {ITEMS.length} ticked
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
            {ITEMS.map((it, i) => {
              const on = checked[it.id];
              return (
                <div key={it.id}>
                  <div
                    className="tap"
                    role="checkbox"
                    aria-checked={on}
                    tabIndex={0}
                    onClick={() => store.toggleEndConfirm(it.id)}
                    onKeyDown={(e) => {
                      if (e.key === ' ' || e.key === 'Enter') {
                        e.preventDefault();
                        store.toggleEndConfirm(it.id);
                      }
                    }}
                    style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 14px', background: on ? 'var(--mint)' : 'white', border: '3px solid var(--line)', borderRadius: 16, boxShadow: 'var(--plush-tiny)', transition: 'background 200ms' }}
                  >
                    <div style={{ width: 32, height: 32, flexShrink: 0, borderRadius: 8, background: on ? 'white' : 'var(--cream)', border: '3px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 18, color: 'var(--mint-deep)' }}>
                      {on && <span key="tick" className="popin">✓</span>}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 900, fontSize: 15 }}>{it.label}</div>
                      <div style={{ fontWeight: 600, fontSize: 12, color: 'var(--ink-2)' }}>{it.sub}</div>
                    </div>
                    <button
                      type="button"
                      aria-expanded={whyOpen === it.id}
                      aria-label={`Why: ${it.label}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setWhyOpen(whyOpen === it.id ? null : it.id);
                      }}
                      style={{ width: 28, height: 28, flexShrink: 0, borderRadius: '50%', border: '2.5px solid var(--line)', background: whyOpen === it.id ? 'var(--butter)' : 'white', fontFamily: 'inherit', fontWeight: 900, fontSize: 14, cursor: 'pointer' }}
                    >
                      ?
                    </button>
                    <span aria-hidden="true" style={{ fontSize: 11, fontWeight: 800, color: 'var(--ink-2)', minWidth: 14, textAlign: 'center' }}>{i + 1}</span>
                  </div>
                  {whyOpen === it.id && (
                    <div className="popin" style={{ margin: '6px 8px 0 46px', padding: '8px 12px', background: 'var(--butter)', border: '2.5px solid var(--line)', borderRadius: 12, fontSize: 13, fontWeight: 700 }}>
                      {it.why}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-2)', marginBottom: 18 }}>
            Tip: press 1, 2 or 3 to tick a check.
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button type="button" className="btn-plush ghost" style={{ flex: 1, minWidth: 160 }} onClick={() => store.setScreen('encounter')}>
              ← Back to the room
            </button>
            <button type="button" className={`btn-plush primary ${all ? 'breathe' : ''}`} style={{ flex: 1.4, minWidth: 200 }} onClick={() => store.setScreen('debrief')}>
              End consultation →
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}