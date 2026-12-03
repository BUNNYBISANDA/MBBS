import type { Sb } from './supabase/server';

export type Cat = { id: string; parent_id: string | null; slug: string; name: string; kind: string; sort: number };
export type MapNode = {
  id?: string; label: string; note?: string; sub?: string; eyebrow?: string; link?: string; href?: string;
  hrefType?: 'image' | 'video' | 'link' | 'none'; mediaId?: string; mediaUrl?: string; mediaMime?: string;
  hot?: boolean; n?: number | string; color?: string; children?: MapNode[];
};
export type Tree = { tree: MapNode; color?: string; startDepth?: number };

export const SIGNED_URL_SECONDS = 60 * 60 * 24 * 365; // long expiry: phase 2 (offline PWA) will cache images

export async function loadCats(s: Sb): Promise<Cat[]> {
  const { data } = await s.from('categories').select('id,parent_id,slug,name,kind,sort').order('sort').order('name');
  return (data ?? []) as Cat[];
}

export function catPath(cats: Cat[], id: string | null): Cat[] {
  const out: Cat[] = [];
  let cur = cats.find(c => c.id === id);
  while (cur) { out.unshift(cur); cur = cats.find(c => c.id === cur!.parent_id); }
  return out;
}
export const catHref = (cats: Cat[], id: string) => '/c/' + catPath(cats, id).map(c => c.slug).join('/');

export function resolveCat(cats: Cat[], segs: string[]): Cat | null {
  let pid: string | null = null, found: Cat | null = null;
  for (const seg of segs) {
    found = cats.find(c => c.slug === seg && c.parent_id === pid) ?? null;
    if (!found) return null;
    pid = found.id;
  }
  return found;
}

export function descendantIds(cats: Cat[], id: string): Set<string> {
  const out = new Set([id]);
  let grew = true;
  while (grew) { grew = false; for (const c of cats) if (c.parent_id && out.has(c.parent_id) && !out.has(c.id)) { out.add(c.id); grew = true; } }
  return out;
}

export async function sign(s: Sb, paths: string[]): Promise<Record<string, string>> {
  const uniq = [...new Set(paths)];
  if (!uniq.length) return {};
  const { data } = await s.storage.from('media').createSignedUrls(uniq, SIGNED_URL_SECONDS);
  const out: Record<string, string> = {};
  (data ?? []).forEach(d => { if (d.path && d.signedUrl) out[d.path] = d.signedUrl; });
  return out;
}

export function walkTree(n: MapNode, fn: (n: MapNode, depth: number) => void, depth = 0) {
  fn(n, depth);
  (n.children ?? []).forEach(c => walkTree(c, fn, depth + 1));
}

export const nodeId = () => 'n_' + Math.random().toString(16).slice(2, 12);
export function ensureNodeIds(trees: Tree[]): Tree[] {
  trees.forEach(t => walkTree(t.tree, n => { if (!n.id) n.id = nodeId(); }));
  return trees;
}

export const SECTIONS: [string, string, string][] = [
  ['definition', 'Definition', '--s-def'], ['symptoms', 'Symptoms', '--s-sym'], ['signs', 'Signs', '--s-sig'],
  ['examination', 'Examination', '--s-sym'], ['presentation', 'Presentation', '--s-sig'],
  ['investigations', 'Investigations', '--s-inv'], ['management', 'Management', '--s-mgt'],
  ['qa', 'Questions & answers', '--s-mgt'], ['other', 'Notes', '--s-oth'],
];
