'use client';
import { useEffect, useState } from 'react';
import { Rich } from './Rich';
import { Eye } from './icons';

export type Sec = { key: string; label: string; dot: string; text: string };

// Recall mode: everything except the Definition is hidden behind "Tap to reveal". The setting is remembered on this device.
export default function RecallSections({ sections, q, before }: { sections: Sec[]; q?: string; before?: React.ReactNode }) {
  const [recall, setRecall] = useState(false);
  const [shown, setShown] = useState<Set<string>>(new Set());
  useEffect(() => { try { setRecall(localStorage.getItem('ayya-recall') === '1'); } catch { /* ignore */ } }, []);
  const flip = () => {
    const next = !recall;
    setRecall(next); setShown(new Set());
    try { localStorage.setItem('ayya-recall', next ? '1' : '0'); } catch { /* ignore */ }
  };
  return (
    <>
      <div className="recall">
        <div><strong id="recall-l">Recall mode</strong><small>{recall ? 'Sections are hidden until you tap them' : 'Hide the answers and test yourself'}</small></div>
        <button type="button" role="switch" aria-checked={recall} aria-labelledby="recall-l" className="switch" onClick={flip} />
      </div>
      {before}
      <div className="secs">
        {sections.map(s => {
          const hidden = recall && s.key !== 'definition' && !shown.has(s.key);
          return (
            <section key={s.key} className="sec" style={{ ['--dot' as string]: s.dot } as React.CSSProperties} aria-label={s.label}>
              <h2>{s.label}</h2>
              {hidden
                ? <button type="button" className="reveal" onClick={() => setShown(v => new Set(v).add(s.key))} aria-label={`Reveal ${s.label}`}><Eye />Tap to reveal</button>
                : <Rich text={s.text} q={q} />}
            </section>
          );
        })}
      </div>
    </>
  );
}
