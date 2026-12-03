// Shared by the search box (client) and the results page (server).
export type Hit = { kind: string; id: string; slug: string | null; title: string; snippet: string | null; node_id: string | null };

export const hitHref = (h: Hit, q: string) =>
  h.kind === 'note' ? `/card/${h.slug}?q=${encodeURIComponent(q)}`
  : h.kind === 'map_node' ? `/map/${h.slug}?node=${h.node_id}&q=${encodeURIComponent(q)}`
  : `/past-papers?q=${encodeURIComponent(q)}`;

export const KIND_LABEL: Record<string, string> = { note: 'Card', map_node: 'In map', past_paper: 'Past paper' };

const norm = (s: string) => s.toLowerCase().replace(/[’'`]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
// "bird beak" matches the alias "bird's beak": compare word by word, ignoring apostrophes and punctuation.
export function matchAlias(aliases: string[] | null | undefined, q: string): string | undefined {
  const toks = norm(q).split(' ').filter(Boolean);
  if (!toks.length) return undefined;
  return (aliases ?? []).find(a => { const n = norm(a); return toks.every(t => n.includes(t)); });
}
