'use client';
import React from 'react';
import type { MapNode, Tree } from '@/lib/data';
import { nodeKey, type indexTrees } from './layout';
import { Chevron, Link } from '../icons';

type Idx = ReturnType<typeof indexTrees>;

// The same tree as a collapsible indented list: better on phones, shares collapse state and search highlight with the map.
export default function Outline({ trees, idx, collapsed, toggle, sel, onSelect, hl }: {
  trees: Tree[]; idx: Idx; collapsed: Set<string>; toggle: (id: string) => void; sel: string | null; onSelect: (id: string) => void; hl: Set<string>;
}) {
  const row = (n: MapNode, ti: number, path: string): React.ReactNode => {
    const id = nodeKey(n, ti, path);
    const kids = n.children ?? [];
    const open = !collapsed.has(id);
    const color = idx.colors.get(id) ?? 'var(--muted)';
    const isHl = hl.has(id);
    return (
      <li key={id}>
        <div className={`orow${isHl ? ' match' : ''}${sel === id ? ' sel' : ''}`} style={{ ['--c' as string]: color } as React.CSSProperties}>
          {kids.length ? (
            <button type="button" className="twist" aria-expanded={open} aria-label={`${open ? 'Collapse' : 'Expand'} ${n.label}`} onClick={() => toggle(id)}><Chevron /></button>
          ) : <span style={{ width: 44, flex: 'none' }} />}
          <button type="button" className="ol" onClick={() => onSelect(id)} data-node={id}>
            <i aria-hidden="true" />
            <span>{n.label}{(n.note || n.sub) && <small>{n.sub ?? n.note}</small>}</span>
            {n.link && <Link />}
            {isHl && <span className="mpill">Match</span>}
          </button>
        </div>
        {kids.length > 0 && open && <ul>{kids.map((k, i) => row(k, ti, `${path}.${i + 1}`))}</ul>}
      </li>
    );
  };
  return (
    <div className="outline">
      {trees.map((t, ti) => <ul key={ti} style={ti ? { marginTop: 16 } : undefined}>{row(t.tree, ti, '1')}</ul>)}
    </div>
  );
}
