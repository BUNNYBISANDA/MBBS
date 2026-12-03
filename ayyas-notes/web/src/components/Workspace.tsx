'use client';
import { useState } from 'react';

// Laptop / iPad landscape: card panel + map panel side by side. iPad portrait / phone: one at a time with a Card | Map switch.
export default function Workspace({ card, map }: { card?: React.ReactNode; map?: React.ReactNode }) {
  const [tab, setTab] = useState<'card' | 'map'>(card ? 'card' : 'map');
  return (
    <div className={`workspace${card ? '' : ' nocard'}${map ? '' : ' nomap'}`} data-tab={tab}>
      {card && map && (
        <div className="seg" role="group" aria-label="Show">
          <button type="button" aria-pressed={tab === 'card'} onClick={() => setTab('card')}>Card</button>
          <button type="button" aria-pressed={tab === 'map'} onClick={() => setTab('map')}>Mind map</button>
        </div>
      )}
      {card && (
        <section className="panel card-panel" aria-label="Card">
          {map && <button type="button" className="btn ghost only-narrow" onClick={() => setTab('map')}>Open mind map</button>}
          {card}
        </section>
      )}
      {map && <section className="panel map-panel" aria-label="Mind map">{map}</section>}
    </div>
  );
}
