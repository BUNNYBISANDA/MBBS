import type { MapNode, Tree } from '@/lib/data';
import { nodeSize } from './measure';

export type Orient = 'td' | 'lr' | 'radial';
export type VN = {
  id: string; node: MapNode; depth: number; lvl: number; tree: number; color: string; cls: string;
  w: number; h: number; x: number; y: number; children: VN[]; parent: VN | null; total: number; collapsed: boolean;
};
export type Forest = { nodes: VN[]; roots: VN[]; edges: [VN, VN][]; w: number; h: number };

export const PALETTE = ['var(--amber)', 'var(--blue)', 'var(--purple)', 'var(--red)', 'var(--accent)'];
export const nodeKey = (n: MapNode, ti: number, path: string) => n.id ?? `t${ti}.${path}`;

const countDesc = (n: MapNode): number => (n.children ?? []).reduce((a, c) => a + 1 + countDesc(c), 0);
const treeColor = (sd: number, ti: number) => (sd === 0 ? 'var(--root)' : PALETTE[(ti - 1 + PALETTE.length) % PALETTE.length]);

function build(node: MapNode, ti: number, sd: number, lvl: number, parent: VN | null, color: string, path: string, collapsed: Set<string>): VN {
  const id = nodeKey(node, ti, path);
  const depth = sd + lvl;
  const kids = node.children ?? [];
  const isCollapsed = kids.length > 0 && collapsed.has(id);
  const cls = lvl === 0 && sd === 0 ? 'l0' : depth === 1 ? 'l1' : kids.length ? 'mid' : 'leaf';
  const { w, h } = nodeSize(node, depth, lvl, sd);
  const vn: VN = { id, node, depth, lvl, tree: ti, color, cls, w, h, x: 0, y: 0, children: [], parent, total: countDesc(node), collapsed: isCollapsed };
  if (!isCollapsed) {
    vn.children = kids.map((k, i) => {
      const c = lvl === 0 && sd === 0 ? PALETTE[i % PALETTE.length] : color;
      return build(k, ti, sd, lvl + 1, vn, c, `${path}.${i + 1}`, collapsed);
    });
  }
  return vn;
}

function layoutLinear(root: VN, lr: boolean): { w: number; h: number } {
  const gapB = lr ? 14 : 18, gapD = lr ? 64 : 56;
  const bs = (n: VN) => (lr ? n.h : n.w), ds = (n: VN) => (lr ? n.w : n.h);
  const levelMax: number[] = [];
  (function m(n: VN, l: number) { levelMax[l] = Math.max(levelMax[l] ?? 0, ds(n)); n.children.forEach(c => m(c, l + 1)); })(root, 0);
  const pos: number[] = []; let acc = 0;
  levelMax.forEach((v, i) => { pos[i] = acc; acc += v + gapD; });
  const D = acc - gapD;
  const ext = new Map<VN, number>();
  const calc = (n: VN): number => {
    const tot = n.children.map(calc).reduce((a, b) => a + b, 0) + gapB * Math.max(0, n.children.length - 1);
    const e = Math.max(bs(n), tot); ext.set(n, e); return e;
  };
  calc(root);
  const place = (n: VN, top: number, l: number) => {
    const e = ext.get(n)!, b = top + (e - bs(n)) / 2, d = pos[l];
    if (lr) { n.x = d; n.y = b; } else { n.x = b; n.y = d; }
    const tot = n.children.reduce((a, c) => a + ext.get(c)!, 0) + gapB * Math.max(0, n.children.length - 1);
    let cur = top + (e - tot) / 2;
    for (const c of n.children) { place(c, cur, l + 1); cur += ext.get(c)! + gapB; }
  };
  place(root, 0, 0);
  const B = ext.get(root)!;
  return lr ? { w: D, h: B } : { w: B, h: D };
}

function layoutRadial(root: VN): { w: number; h: number } {
  const leaves: VN[] = [];
  (function f(n: VN) { if (!n.children.length) leaves.push(n); n.children.forEach(f); })(root);
  const L = Math.max(1, leaves.length);
  let maxDepth = 0, maxW = 0, maxH = 0;
  (function f(n: VN, d: number) { maxDepth = Math.max(maxDepth, d); maxW = Math.max(maxW, n.w); maxH = Math.max(maxH, n.h); n.children.forEach(c => f(c, d + 1)); })(root, 0);
  if (maxDepth === 0) { root.x = 0; root.y = 0; return { w: root.w, h: root.h }; }
  const need = (L * (maxH + 10)) / (2 * Math.PI);
  const step = Math.max(maxW + 56, need / maxDepth);
  let idx = 0;
  const ang = new Map<VN, number>();
  (function f(n: VN) {
    if (!n.children.length) { ang.set(n, (2 * Math.PI * (idx++ + 0.5)) / L); return; }
    n.children.forEach(f);
    ang.set(n, (ang.get(n.children[0])! + ang.get(n.children[n.children.length - 1])!) / 2);
  })(root);
  (function f(n: VN, d: number) {
    const a = ang.get(n)!, r = d * step;
    const cx = d === 0 ? 0 : Math.cos(a) * r, cy = d === 0 ? 0 : Math.sin(a) * r;
    n.x = cx - n.w / 2; n.y = cy - n.h / 2;
    n.children.forEach(c => f(c, d + 1));
  })(root, 0);
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  (function f(n: VN) { minX = Math.min(minX, n.x); minY = Math.min(minY, n.y); maxX = Math.max(maxX, n.x + n.w); maxY = Math.max(maxY, n.y + n.h); n.children.forEach(f); })(root);
  (function f(n: VN) { n.x -= minX; n.y -= minY; n.children.forEach(f); })(root);
  return { w: maxX - minX, h: maxY - minY };
}

function shift(n: VN, dx: number, dy: number) { n.x += dx; n.y += dy; n.children.forEach(c => shift(c, dx, dy)); }
function mirror(n: VN, axis: 'x' | 'y', total: number) {
  if (axis === 'x') n.x = total - n.x - n.w; else n.y = total - n.y - n.h;
  n.children.forEach(c => mirror(c, axis, total));
}

export function layoutForest(trees: Tree[], collapsed: Set<string>, orient: Orient, flip: boolean, aspect: number): Forest {
  const roots = trees.map((t, ti) => build(t.tree, ti, t.startDepth ?? 0, 0, null, treeColor(t.startDepth ?? 0, ti), '1', collapsed));
  const dims = roots.map(r => {
    const d = orient === 'radial' ? layoutRadial(r) : layoutLinear(r, orient === 'lr');
    if (flip) { if (orient === 'td') mirror(r, 'y', d.h); else mirror(r, 'x', d.w); }
    return d;
  });
  // shelf-pack the trees so the whole map approaches the panel's aspect ratio (keeps Fit readable for multi-tree maps)
  const gap = 56;
  const area = dims.reduce((a, d) => a + (d.w + gap) * (d.h + gap), 0);
  const limit = Math.max(Math.max(...dims.map(d => d.w)), Math.sqrt(area * Math.max(0.4, Math.min(2.5, aspect))));
  let x = 0, y = 0, rowH = 0, W = 0;
  roots.forEach((r, i) => {
    const d = dims[i];
    if (x > 0 && x + d.w > limit) { x = 0; y += rowH + gap; rowH = 0; }
    shift(r, x, y);
    x += d.w + gap; rowH = Math.max(rowH, d.h); W = Math.max(W, x - gap);
  });
  const H = y + rowH;
  const nodes: VN[] = [], edges: [VN, VN][] = [];
  const walk = (n: VN) => { nodes.push(n); n.children.forEach(c => { edges.push([n, c]); walk(c); }); };
  roots.forEach(walk);
  return { nodes, roots, edges, w: W, h: H };
}

export function edgePath(p: VN, c: VN, orient: Orient, flip: boolean): string {
  if (orient === 'radial') return `M${p.x + p.w / 2} ${p.y + p.h / 2} L${c.x + c.w / 2} ${c.y + c.h / 2}`;
  if (orient === 'lr') {
    const ax = flip ? p.x : p.x + p.w, ay = p.y + p.h / 2, bx = flip ? c.x + c.w : c.x, by = c.y + c.h / 2, dx = (bx - ax) / 2;
    return `M${ax} ${ay} C${ax + dx} ${ay} ${bx - dx} ${by} ${bx} ${by}`;
  }
  const ax = p.x + p.w / 2, ay = flip ? p.y : p.y + p.h, bx = c.x + c.w / 2, by = flip ? c.y + c.h : c.y, dy = (by - ay) / 2;
  return `M${ax} ${ay} C${ax} ${ay + dy} ${bx} ${by - dy} ${bx} ${by}`;
}

// where the collapse badge sits: on the side the children leave from
export function badgePos(n: VN, orient: Orient, flip: boolean): { x: number; y: number } {
  // fully outside the node, on the connector, so a tap on the node body never lands on the badge
  if (orient === 'td') return { x: n.x + n.w / 2 - 14, y: flip ? n.y - 30 : n.y + n.h + 2 };
  return { x: flip && orient === 'lr' ? n.x - 30 : n.x + n.w + 2, y: n.y + n.h / 2 - 14 };
}

// ---- helpers over the full (uncollapsed) tree ----
export function indexTrees(trees: Tree[]) {
  const parent = new Map<string, string | null>(), label = new Map<string, string>(), node = new Map<string, MapNode>();
  const colors = new Map<string, string>(), lvl = new Map<string, number>();
  const hasKids = new Set<string>(); const order: string[] = [];
  trees.forEach((t, ti) => {
    const sd = t.startDepth ?? 0;
    const walk = (n: MapNode, p: string | null, path: string, color: string, l: number) => {
      const id = nodeKey(n, ti, path);
      parent.set(id, p); label.set(id, n.label); node.set(id, n); colors.set(id, color); lvl.set(id, l); order.push(id);
      const kids = n.children ?? [];
      if (kids.length) hasKids.add(id);
      kids.forEach((k, i) => walk(k, id, `${path}.${i + 1}`, l === 0 && sd === 0 ? PALETTE[i % PALETTE.length] : color, l + 1));
    };
    walk(t.tree, null, '1', treeColor(sd, ti), 0);
  });
  return { parent, label, node, colors, lvl, hasKids, order };
}

export const nodeText = (n: MapNode) => [n.eyebrow, n.label, n.sub, n.note].filter(Boolean).join(' ').toLowerCase().replace(/[’']/g, "'");
