import { cache } from 'react';
import { sb } from './supabase/server';
import { loadCats, descendantIds, type Cat } from './data';

export type ShellData = { cats: Cat[]; counts: Record<string, number>; email: string | null; editor: boolean };

// One fetch per request: categories, item counts per category (including descendants), and who is signed in.
export const getShell = cache(async (): Promise<ShellData> => {
  const s = await sb();
  const [cats, { data: u }, { data: n }, { data: m }] = await Promise.all([
    loadCats(s), s.auth.getUser(),
    s.from('notes').select('category_id'), s.from('maps').select('category_id'),
  ]);
  const items = [...(n ?? []), ...(m ?? [])].map(r => r.category_id as string | null);
  const counts: Record<string, number> = {};
  for (const c of cats) { const ids = descendantIds(cats, c.id); counts[c.id] = items.filter(x => x && ids.has(x)).length; }
  let editor = false;
  if (u.user) { const { data } = await s.from('profiles').select('role').eq('id', u.user.id).maybeSingle(); editor = data?.role === 'editor'; }
  return { cats, counts, email: u.user?.email ?? null, editor };
});
