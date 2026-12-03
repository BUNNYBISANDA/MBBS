import type { MapNode } from '@/lib/data';

let ctx: CanvasRenderingContext2D | null = null;
const cache = new Map<string, { lines: number; width: number }>();

function wrapText(text: string, font: string, maxW: number): { lines: number; width: number } {
  const key = `${font}|${maxW}|${text}`;
  const hit = cache.get(key);
  if (hit) return hit;
  if (!ctx && typeof document !== 'undefined') ctx = document.createElement('canvas').getContext('2d');
  let res: { lines: number; width: number };
  if (!ctx) {
    const w = text.length * 7.6;
    res = { lines: Math.max(1, Math.ceil(w / maxW)), width: Math.min(w, maxW) };
  } else {
    ctx.font = font;
    let lines = 1, cur = 0, widest = 0;
    const space = ctx.measureText(' ').width;
    for (const word of text.split(/\s+/)) {
      const ww = ctx.measureText(word).width;
      if (cur > 0 && cur + space + ww > maxW) { lines++; widest = Math.max(widest, cur); cur = ww; }
      else cur = cur > 0 ? cur + space + ww : ww;
      if (ww > maxW) { lines += Math.floor(ww / maxW); cur = ww % maxW; widest = maxW; }
    }
    res = { lines, width: Math.max(widest, cur) };
  }
  cache.set(key, res);
  return res;
}

// Exact pixel size for a node, measured with the real fonts so boxes never overlap their neighbours.
export function nodeSize(node: MapNode, depth: number, lvl: number, startDepth: number): { w: number; h: number } {
  const l0 = lvl === 0 && startDepth === 0;
  const l1 = depth === 1 || (lvl === 0 && startDepth >= 1);
  const labelFont = l0 ? '700 17px "Space Grotesk"' : l1 ? '600 15px "Space Grotesk"' : node.hot ? '700 14px Inter' : '500 14px Inter';
  const labelLH = l0 ? 24 : l1 ? 21 : 19;
  const maxText = l0 ? 260 : l1 ? 250 : 230;
  const extra = (node.n ? 30 : 0) + (node.link || node.href ? 24 : 0);
  const textMax = maxText - extra;
  const lab = wrapText(node.label, labelFont, textMax);
  const secText = [node.sub, node.note].filter(Boolean).join(' · ');
  const sec = secText ? wrapText(secText, '400 12.5px Inter', textMax) : null;
  const eyebrow = l0 && node.eyebrow ? 16 : 0;
  const w = Math.max(l0 ? 140 : l1 ? 120 : 72, Math.ceil(Math.max(lab.width, sec?.width ?? 0)) + extra + 38);
  const h = Math.max(44, 16 + eyebrow + lab.lines * labelLH + (sec ? sec.lines * 17 + 2 : 0) + 4);
  return { w, h };
}
