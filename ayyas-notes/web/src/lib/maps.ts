import type { Sb } from './supabase/server';
import { sign, walkTree, type MapNode, type Tree } from './data';

export type MapRow = {
  id: string; slug: string; title: string; subtitle: string | null; legend: string | null; abbreviations: string | null;
  category_id: string | null; trees: Tree[];
};

const firstLink = (trees: Tree[], slug: string): MapNode | null => {
  let found: MapNode | null = null;
  trees.forEach(t => walkTree(t.tree, n => { if (!found && n.link === slug) found = n; }));
  return found;
};

// The map that belongs with a card: the one the visitor came from, else a map whose nodes link to it
// (preferring one whose root is that card), else a map in the same category.
export async function mapForNote(s: Sb, noteSlug: string, categoryId: string | null, preferred?: string): Promise<{ map: MapRow; focus?: string } | null> {
  const { data } = await s.from('maps').select('id,slug,title,subtitle,legend,abbreviations,category_id,trees').order('sort');
  const maps = (data ?? []) as MapRow[];
  const linking = maps.filter(m => firstLink(m.trees, noteSlug));
  const pick = (preferred && maps.find(m => m.slug === preferred)) || linking.find(m => m.trees[0]?.tree.link === noteSlug) || linking[0]
    || (categoryId ? maps.find(m => m.category_id === categoryId) : undefined) || null;
  if (!pick) return null;
  const n = firstLink(pick.trees, noteSlug);
  return { map: pick, focus: n?.id };
}

// Replace each image node's mediaId with a signed URL so the browser never sees storage paths.
export async function withMedia(s: Sb, map: MapRow): Promise<MapRow> {
  const ids = new Set<string>();
  map.trees.forEach(t => walkTree(t.tree, n => { if (n.mediaId) ids.add(n.mediaId); }));
  if (!ids.size) return map;
  const { data: media } = await s.from('media').select('id,storage_path,mime').in('id', [...ids]);
  const urls = await sign(s, (media ?? []).map(x => x.storage_path));
  const by = new Map((media ?? []).map(x => [x.id, x]));
  map.trees.forEach(t => walkTree(t.tree, n => {
    const md = n.mediaId ? by.get(n.mediaId) : null;
    if (md) { n.mediaUrl = urls[md.storage_path]; n.mediaMime = md.mime; }
  }));
  return map;
}
