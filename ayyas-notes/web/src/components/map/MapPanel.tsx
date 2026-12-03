'use client';
import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { MapNode, Tree } from '@/lib/data';
import { tokens } from '../Rich';
import Viewer, { type ViewTarget } from '../Viewer';
import * as Ic from '../icons';
import { badgePos, edgePath, indexTrees, layoutForest, nodeText, PALETTE, type Forest, type Orient, type VN } from './layout';
import Outline from './Outline';

const MINK = 0.03, MAXK = 2.5, READABLE = 0.42;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
type T = { x: number; y: number; k: number };

// ---------- the scene: edges + nodes. Memoised so panning (which only changes a CSS transform) never re-renders it ----------
const Scene = memo(function Scene({ forest, orient, flip, selId, hl, lit }: { forest: Forest; orient: Orient; flip: boolean; selId: string | null; hl: Set<string>; lit: Set<string> | null }) {
  return (
    <>
      <svg className="mm-edges" width={Math.ceil(forest.w) + 2} height={Math.ceil(forest.h) + 2} aria-hidden="true">
        {forest.edges.map(([p, c]) => (
          <path key={c.id} d={edgePath(p, c, orient, flip)} style={{ stroke: c.color }} className={lit && !(lit.has(p.id) && lit.has(c.id)) ? 'dim' : undefined} />
        ))}
      </svg>
      {forest.nodes.map(n => {
        const nd = n.node;
        const isHl = hl.has(n.id);
        const style = { left: n.x, top: n.y, width: n.w, minHeight: n.h, ['--c' as string]: n.color } as React.CSSProperties;
        const cls = ['mmn', n.cls, nd.hot ? 'hot' : '', isHl ? 'match' : '', selId === n.id ? 'sel' : '', lit && !lit.has(n.id) ? 'dim' : ''].filter(Boolean).join(' ');
        const sub = [nd.sub, nd.note].filter(Boolean).join(' · ');
        const bp = n.total > 0 ? badgePos(n, orient, flip) : null;
        return (
          <React.Fragment key={n.id}>
            <div role="button" tabIndex={0} data-node={n.id} className={cls} style={style}>
              {isHl && <span className="matchpill">Match</span>}
              {nd.n != null && nd.n !== '' && <span className="num">{nd.n}</span>}
              <span className="txt">
                {n.cls === 'l0' && nd.eyebrow && <span className="eyebrow">{nd.eyebrow}</span>}
                <span className="lbl">{nd.label}</span>
                {sub && <span className="sub">{sub}</span>}
              </span>
              {nd.link && <span className="lnk"><Ic.Link /></span>}
              {!nd.link && nd.href && <span className="lnk"><Ic.Image /></span>}
            </div>
            {bp && (
              <button type="button" data-toggle={n.id} className={`mmbadge${n.collapsed ? '' : ' open'}`} style={{ left: bp.x, top: bp.y, ['--c' as string]: n.color } as React.CSSProperties}
                aria-label={n.collapsed ? `Expand ${nd.label}, ${n.total} hidden` : `Collapse ${nd.label}`} aria-expanded={!n.collapsed}>
                {n.collapsed ? n.total : '−'}
              </button>
            )}
          </React.Fragment>
        );
      })}
    </>
  );
});

type Props = { title: string; mapSlug: string; trees: Tree[]; q?: string; focus?: string; legend?: string | null; abbreviations?: string | null };

export default function MapPanel({ title, mapSlug, trees, q = '', focus, legend, abbreviations }: Props) {
  const router = useRouter();
  const idx = useMemo(() => indexTrees(trees), [trees]);

  // nodes to highlight: the focused node plus any node whose text contains a search word
  const hl = useMemo(() => {
    const out = new Set<string>();
    const toks = tokens(q);
    if (toks.length) idx.node.forEach((n, id) => { if (toks.some(t => nodeText(n).includes(t))) out.add(id); });
    if (focus && idx.node.has(focus)) out.add(focus);
    return out;
  }, [idx, q, focus]);

  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set());
  const [fitTick, setFitTick] = useState(0);
  const autoDone = useRef(false);
  const [orient, setOrient] = useState<Orient | null>(null);
  const [flip, setFlip] = useState(false);
  const [view, setView] = useState<'map' | 'outline'>('map');
  const [sel, setSel] = useState<string | null>(null);
  const [focusBranch, setFocusBranch] = useState(false);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [fonts, setFonts] = useState(0);
  const [fs, setFs] = useState(false);
  const [menu, setMenu] = useState(false);
  const [media, setMedia] = useState<ViewTarget | null>(null);

  const panel = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const T = useRef<T>({ x: 0, y: 0, k: 1 });
  const first = useRef(true);
  const detailRef = useRef<HTMLDivElement>(null);
  const selRef = useRef<string | null>(null);

  // remembered layout choice; default is top-down on portrait/phone, left-right on landscape
  useEffect(() => {
    let o: Orient = innerWidth < 1024 || innerHeight > innerWidth ? 'td' : 'lr';
    try { const s = localStorage.getItem('ayya-map-layout'); if (s === 'td' || s === 'lr' || s === 'radial') o = s; setFlip(localStorage.getItem('ayya-map-flip') === '1'); } catch { /* ignore */ }
    setOrient(o);
    Promise.all(['500 14px Inter','700 14px Inter','400 12.5px Inter','600 15px "Space Grotesk"','700 17px "Space Grotesk"'].map(f => document.fonts?.load(f))).catch(() => {}).then(() => document.fonts?.ready).then(() => setFonts(n => n + 1));
  }, []);
  const pickOrient = (o: Orient) => { setOrient(o); setMenu(false); try { localStorage.setItem('ayya-map-layout', o); } catch { /* ignore */ } };
  const pickFlip = () => { setFlip(f => { try { localStorage.setItem('ayya-map-flip', f ? '0' : '1'); } catch { /* ignore */ } return !f; }); setMenu(false); };

  useEffect(() => {
    const el = viewport.current; if (!el) return;
    let raf = 0;
    const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setSize({ w: Math.round(el.clientWidth), h: Math.round(el.clientHeight) })); });
    ro.observe(el);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
  }, [view]);

  const aspect = size.h ? Math.round((size.w / size.h) * 5) / 5 : 1.4;
  const forest = useMemo(() => (orient ? layoutForest(trees, collapsed, orient, flip, aspect) : null), [trees, collapsed, orient, flip, aspect, fonts]);
  const forestRef = useRef<Forest | null>(null); forestRef.current = forest;
  const sizeRef = useRef(size); sizeRef.current = size;

  const apply = useCallback((animate: boolean) => {
    const s = scene.current; if (!s) return;
    const { x, y, k } = T.current;
    s.classList.toggle('anim', animate);
    s.style.transform = `translate(${x}px,${y}px) scale(${k})`;
    if (animate) setTimeout(() => s.classList.remove('anim'), 320);
  }, []);

  const fit = useCallback((animate = true) => {
    const f = forestRef.current, { w, h } = sizeRef.current; if (!f || !w || !h || !f.w) return;
    const pad = 20;
    const k = clamp(Math.min((w - 2 * pad) / f.w, (h - 2 * pad) / f.h), MINK, 1.15);
    T.current = { k, x: (w - f.w * k) / 2, y: (h - f.h * k) / 2 };
    apply(animate);
  }, [apply]);

  const zoomTo = useCallback((id: string, animate = true, minK = 0.9) => {
    const f = forestRef.current, { w, h } = sizeRef.current; const n = f?.nodes.find(x => x.id === id);
    if (!f || !n || !w) return false;
    const k = clamp(Math.max(T.current.k, minK), MINK, 1.2);
    T.current = { k, x: w / 2 - (n.x + n.w / 2) * k, y: h / 2 - (n.y + n.h / 2) * k };
    apply(animate); return true;
  }, [apply]);

  // Open at a readable size: collapse the deepest branches until the whole map fits at >= READABLE zoom.
  // Search hits are never hidden; collapsed branches show a count badge and Expand all restores everything.
  useEffect(() => {
    if (autoDone.current || !orient || !size.w || !size.h || fonts === 0) return;
    autoDone.current = true;
    const keep = new Set<string>();
    hl.forEach(id => { let p = idx.parent.get(id) ?? null; while (p) { keep.add(p); p = idx.parent.get(p) ?? null; } });
    let cur = new Set<string>();
    for (let i = 0; i < 10; i++) {
      const f = layoutForest(trees, cur, orient, flip, aspect);
      const k = Math.min((size.w - 40) / f.w, (size.h - 40) / f.h);
      if (k >= READABLE) break;
      let deepest = 0;
      f.nodes.forEach(n => { if (n.children.length && n.lvl > deepest) deepest = n.lvl; });
      const next = new Set(cur);
      if (deepest < 1) {
        // last resort: fold the secondary sub-trees of a multi-tree map into a single node each
        f.roots.forEach((r, ti) => { if (ti > 0 && r.children.length && !keep.has(r.id)) next.add(r.id); });
      } else {
        f.nodes.forEach(n => { if (n.children.length && n.lvl === deepest && !keep.has(n.id)) next.add(n.id); });
      }
      if (next.size === cur.size) break;
      cur = next;
    }
    setCollapsed(cur);
    setFitTick(t => t + 1);
  }, [orient, size.w, size.h, fonts, trees, flip, aspect, hl, idx]);

  // auto-fit when the map opens, the panel resizes, or the layout changes; open on the search hit if there is one
  useEffect(() => {
    if (view !== 'map' || !forest || !size.w) return;
    if (first.current && focus && idx.node.has(focus) && (idx.lvl.get(focus) ?? 0) > 0) { fit(false); setTimeout(() => zoomTo(focus, true, 0.7), 60); }
    else fit(!first.current);
    first.current = false;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, orient, flip, size.w, size.h, fonts, fitTick, !!forest]);

  const zoomBy = (f: number, cx?: number, cy?: number) => {
    const { w, h } = sizeRef.current; const t = T.current; const mx = cx ?? w / 2, my = cy ?? h / 2;
    const k = clamp(t.k * f, MINK, MAXK);
    T.current = { k, x: mx - ((mx - t.x) / t.k) * k, y: my - ((my - t.y) / t.k) * k };
    apply(false);
  };

  // ---------- gestures: drag to pan, pinch / ctrl+wheel to zoom, tap to select, double-tap to zoom ----------
  const pts = useRef(new Map<number, { x: number; y: number }>());
  const g = useRef({ sx: 0, sy: 0, t0: { x: 0, y: 0, k: 1 } as T, moved: false, d0: 1, m0: { x: 0, y: 0 }, target: null as EventTarget | null, lastId: '', lastAt: 0 });

  const rel = (e: { clientX: number; clientY: number }) => { const r = viewport.current!.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const onDown = (e: React.PointerEvent) => {
    // a new primary touch always starts a fresh gesture, so a lost pointer-up can never leave the map stuck
    if (e.isPrimary) { pts.current.clear(); viewport.current?.classList.remove('drag'); }
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const s = g.current; s.t0 = { ...T.current };
    if (pts.current.size === 1) { s.sx = e.clientX; s.sy = e.clientY; s.moved = false; s.target = e.target; }
    else if (pts.current.size === 2) {
      const [a, b] = [...pts.current.values()];
      s.d0 = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      s.m0 = rel({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 }); s.moved = true;
      viewport.current?.classList.add('drag');
    }
  };
  const onMove = (e: React.PointerEvent) => {
    if (!pts.current.has(e.pointerId)) return;
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const s = g.current;
    if (pts.current.size === 1) {
      const dx = e.clientX - s.sx, dy = e.clientY - s.sy;
      if (!s.moved && Math.hypot(dx, dy) > 6) { s.moved = true; viewport.current?.classList.add('drag'); try { viewport.current?.setPointerCapture(e.pointerId); } catch { /* ignore */ } }
      if (s.moved) { T.current = { k: s.t0.k, x: s.t0.x + dx, y: s.t0.y + dy }; apply(false); }
    } else if (pts.current.size === 2) {
      const [a, b] = [...pts.current.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const m = rel({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
      const k = clamp(s.t0.k * (d / s.d0), MINK, MAXK);
      const wx = (s.m0.x - s.t0.x) / s.t0.k, wy = (s.m0.y - s.t0.y) / s.t0.k;
      T.current = { k, x: m.x - wx * k, y: m.y - wy * k }; apply(false);
    }
  };
  const onUp = (e: React.PointerEvent) => {
    const s = g.current;
    const wasSingle = pts.current.size === 1;
    pts.current.delete(e.pointerId);
    if (wasSingle && !s.moved && e.type === 'pointerup') tap(s.target as HTMLElement | null);
    if (pts.current.size === 1) { const [p] = [...pts.current.values()]; s.sx = p.x; s.sy = p.y; s.t0 = { ...T.current }; s.moved = true; }
    if (pts.current.size === 0) viewport.current?.classList.remove('drag');
  };
  const revealRef = useRef<(() => void) | null>(null);
  const toggle = useCallback((id: string) => setCollapsed(c => { const n = new Set(c); if (n.has(id)) n.delete(id); else n.add(id); return n; }), []);
  const tap = (el: HTMLElement | null) => {
    const tg = el?.closest?.('[data-toggle]') as HTMLElement | null;
    if (tg) { toggle(tg.dataset.toggle!); return; }
    const nd = el?.closest?.('[data-node]') as HTMLElement | null;
    if (!nd) { setSel(null); return; }
    const id = nd.dataset.node!, s = g.current, now = Date.now();
    if (s.lastId === id && now - s.lastAt < 320) { zoomTo(id, true, 1.15); s.lastId = ''; setTimeout(() => revealRef.current?.(), 420); return; }
    s.lastId = id; s.lastAt = now; setSel(id);
  };
  const onKey = (e: React.KeyboardEvent) => {
    const el = e.target as HTMLElement;
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (el.dataset.toggle) { e.preventDefault(); toggle(el.dataset.toggle); }
    else if (el.dataset.node) { e.preventDefault(); setSel(el.dataset.node); }
  };

  useEffect(() => {
    const el = viewport.current; if (!el || view !== 'map') return;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.ctrlKey) { const p = rel(e); zoomBy(Math.exp(-e.deltaY * 0.01), p.x, p.y); }
      else { T.current = { ...T.current, x: T.current.x - e.deltaX, y: T.current.y - e.deltaY }; apply(false); }
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, apply]);

  // ---------- toolbar actions ----------
  const rotate = () => pickOrient(orient === 'lr' ? 'td' : 'lr');
  const expandAll = () => setCollapsed(new Set());
  const collapseAll = () => setCollapsed(new Set([...idx.hasKids].filter(id => (idx.lvl.get(id) ?? 0) >= 1)));
  const toggleFs = () => {
    const el = panel.current; if (!el) return;
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    if (!fs && el.requestFullscreen) el.requestFullscreen().catch(() => setFs(true));
    else setFs(v => !v);
  };
  useEffect(() => {
    const h = () => setFs(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', h);
    return () => document.removeEventListener('fullscreenchange', h);
  }, []);
  useEffect(() => { const t = setTimeout(() => window.dispatchEvent(new Event('resize')), 60); return () => clearTimeout(t); }, [fs]);

  // keep the selected node visible: if the detail card would cover it, pan the map up so it sits just above the card
  const reveal = useCallback(() => {
    const d = detailRef.current, v = viewport.current, id = selRef.current;
    if (!d || !v || !id) return;
    const el = scene.current?.querySelector(`[data-node="${CSS.escape(id)}"]`) as HTMLElement | null;
    if (!el) return;
    const vr = v.getBoundingClientRect(), dr = d.getBoundingClientRect(), nr = el.getBoundingClientRect();
    const covered = nr.bottom > dr.top - 8 && nr.top < dr.bottom && nr.right > dr.left && nr.left < dr.right;
    if (!covered) return;
    const targetBottom = Math.max(vr.top + nr.height + 12, dr.top - 16);
    T.current = { ...T.current, y: T.current.y + (targetBottom - nr.bottom) };
    apply(true);
  }, [apply]);
  useEffect(() => { revealRef.current = reveal; });
  useEffect(() => {
    if (!sel || view !== 'map') return;
    const t = setTimeout(reveal, 380); // after the double-tap window, so double-tap-to-zoom still lands on the node
    return () => clearTimeout(t);
  }, [sel, focusBranch, view, reveal]);

  // ---------- selection detail ----------
  selRef.current = sel;
  const selVisible = !!sel && (view === 'outline' || !!forest?.nodes.some(n => n.id === sel));
  const selNode: MapNode | null = sel ? idx.node.get(sel) ?? null : null;
  const crumbs = useMemo(() => {
    if (!sel) return [] as string[];
    const out: string[] = []; let p: string | null = sel;
    while (p) { out.unshift(idx.label.get(p) ?? ''); p = idx.parent.get(p) ?? null; }
    return out;
  }, [sel, idx]);
  const lit = useMemo(() => {
    if (!focusBranch || !sel || !forest) return null;
    const set = new Set<string>(); const n = forest.nodes.find(x => x.id === sel); if (!n) return null;
    let p: VN | null = n; while (p) { set.add(p.id); p = p.parent; }
    (function d(x: VN) { set.add(x.id); x.children.forEach(d); })(n);
    return set;
  }, [focusBranch, sel, forest]);

  const openMedia = (n: MapNode) => {
    const url = n.hrefType === 'image' ? n.mediaUrl : n.href; if (!url) return;
    const kind = n.hrefType === 'image' ? (n.mediaMime === 'application/pdf' ? 'pdf' : 'image') : (n.hrefType === 'video' ? 'video' : 'link');
    setMedia({ url, kind: kind as ViewTarget['kind'], label: n.label });
  };

  const legendDots = (trees[0]?.tree.children ?? []).slice(0, 8).map((c, i) => ({ label: c.label, color: PALETTE[i % PALETTE.length] }));
  const k = (label: string, icon: React.ReactNode, onClick: () => void, extra?: Partial<React.ButtonHTMLAttributes<HTMLButtonElement>>) => (
    <button type="button" className="iconbtn" aria-label={label} title={label} onClick={onClick} {...extra}>{icon}</button>
  );

  return (
    <div ref={panel} className={`mm-panel${fs ? ' fs' : ''}`} style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, background: 'var(--surface)' }}>
      <div className="mm-head">
        <div className="mm-top">
          <h2>{title} <span>· mind map</span></h2>
          <div className="seg" style={{ display: 'inline-flex' }} role="group" aria-label="View">
            <button type="button" aria-pressed={view === 'map'} onClick={() => setView('map')}>Map</button>
            <button type="button" aria-pressed={view === 'outline'} onClick={() => setView('outline')}>Outline</button>
          </div>
        </div>
        <div className="mm-tools" role="toolbar" aria-label="Mind map controls">
          {view === 'map' && <>
            {k('Fit whole map', <Ic.Fit />, () => fit(true))}
            <div style={{ position: 'relative' }}>
              {k('Layout', <Ic.Layout />, () => setMenu(m => !m), { 'aria-haspopup': 'menu', 'aria-expanded': menu })}
              {menu && (
                <div className="menu-pop" role="menu" style={{ top: 50, left: 0 }}>
                  {(['td', 'lr', 'radial'] as Orient[]).map(o => <button key={o} role="menuitemradio" aria-checked={orient === o} onClick={() => pickOrient(o)}>{o === 'td' ? 'Top-down' : o === 'lr' ? 'Left-right' : 'Radial'}</button>)}
                  <button role="menuitemcheckbox" aria-checked={flip} onClick={pickFlip}><Ic.Flip />Flip direction</button>
                </div>
              )}
            </div>
            {k('Rotate layout', <Ic.Rotate />, rotate)}
          </>}
          {k('Expand all branches', <Ic.Expand />, expandAll)}
          {k('Collapse all branches', <Ic.Collapse />, collapseAll)}
          {view === 'map' && <>
            {k('Zoom out', <Ic.Minus />, () => zoomBy(1 / 1.25))}
            {k('Zoom in', <Ic.Plus />, () => zoomBy(1.25))}
          </>}
          {k(fs ? 'Exit full screen' : 'Full screen', fs ? <Ic.ExitFull /> : <Ic.Full />, toggleFs)}
        </div>
      </div>

      {view === 'map' ? (
        <div ref={viewport} className="mm-view" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onKeyDown={onKey}
          role="application" aria-label={`${title} mind map. Drag to pan, pinch or use plus and minus to zoom.`}>
          {forest && orient && (
            <div ref={scene} className="mm-scene" style={{ width: forest.w, height: forest.h }}>
              <Scene forest={forest} orient={orient} flip={flip} selId={sel} hl={hl} lit={lit} />
            </div>
          )}
        </div>
      ) : (
        <Outline trees={trees} idx={idx} collapsed={collapsed} toggle={toggle} sel={sel} onSelect={setSel} hl={hl} />
      )}

      {selVisible && selNode && (
        <div ref={detailRef} className="detail" role="region" aria-label="Selected node">
          <button type="button" className="iconbtn close" aria-label="Close details" onClick={() => { setSel(null); setFocusBranch(false); }}><Ic.Close /></button>
          <p className="crumb">{crumbs.slice(0, -1).join(' › ') || 'Top of map'}</p>
          <h3 style={{ paddingRight: 48 }}>{selNode.label}</h3>
          {(selNode.sub || selNode.note) && <p style={{ margin: 0, color: 'var(--muted)' }}>{[selNode.sub, selNode.note].filter(Boolean).join(' · ')}</p>}
          <div className="acts">
            {selNode.link && <button type="button" className="btn small" onClick={() => router.push(`/card/${selNode.link}?map=${mapSlug}`)}>Open card</button>}
            {(selNode.hrefType === 'image' || selNode.hrefType === 'video' || selNode.hrefType === 'link') && (selNode.mediaUrl || selNode.href) && (
              <button type="button" className="btn small ghost" onClick={() => openMedia(selNode)}>{selNode.hrefType === 'video' ? 'Watch video' : 'View image'}</button>
            )}
            {view === 'map' && (idx.hasKids.has(sel!) || (idx.parent.get(sel!) ?? null) !== null) && (
              <button type="button" className="btn small ghost" aria-pressed={focusBranch} onClick={() => setFocusBranch(f => !f)}>{focusBranch ? 'Show everything' : 'Focus branch'}</button>
            )}
          </div>
        </div>
      )}

      <div className="mm-foot">
        <div className="mm-dots" tabIndex={0} role="group" aria-label="Branch colours">{legendDots.map(d => <span className="dot" key={d.label} style={{ ['--c' as string]: d.color } as React.CSSProperties}><i />{d.label}</span>)}</div>
        {(legend || abbreviations) && (
          <details className="mm-key">
            <summary>Key</summary>
            <div>{legend && <p>{legend}</p>}{abbreviations && <p>{abbreviations}</p>}</div>
          </details>
        )}
      </div>
      {media && <Viewer target={media} onClose={() => setMedia(null)} />}
    </div>
  );
}
