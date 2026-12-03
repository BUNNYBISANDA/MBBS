import React from 'react';

const reEsc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const tokens = (q?: string) => (q ?? '').toLowerCase().replace(/[’']/g, "'").split(/\s+/).filter(Boolean);

export function Hl({ text, q }: { text?: string | null; q?: string }) {
  const t = tokens(q);
  const s = String(text ?? '');
  if (!t.length) return <>{s}</>;
  const re = new RegExp('(' + t.map(reEsc).join('|') + ')', 'ig');
  return <>{s.split(re).map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : <React.Fragment key={i}>{p}</React.Fragment>))}</>;
}

// "- item" -> bullet, "Q: ..." -> question line, other lines -> paragraph. Same rules as the old app.
export function Rich({ text, q }: { text?: string | null; q?: string }) {
  const out: React.ReactNode[] = [];
  let list: string[] = [];
  const flush = () => { if (list.length) { out.push(<ul key={out.length}>{list.map((l, i) => <li key={i}><Hl text={l} q={q} /></li>)}</ul>); list = []; } };
  for (const raw of String(text ?? '').split(/\r?\n/)) {
    const l = raw.trim();
    if (!l) { flush(); continue; }
    const qm = l.match(/^Q:\s*(.*)$/), bm = l.match(/^[-•*]\s*(.*)$/);
    if (qm) { flush(); out.push(<p key={out.length} className="qq"><Hl text={qm[1]} q={q} /></p>); }
    else if (bm) list.push(bm[1]);
    else { flush(); out.push(<p key={out.length}><Hl text={l} q={q} /></p>); }
  }
  flush();
  return <>{out}</>;
}
