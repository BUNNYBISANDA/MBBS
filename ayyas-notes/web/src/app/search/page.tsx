import Link from 'next/link';
import Shell from '@/components/Shell';
import { Hl } from '@/components/Rich';
import { sb } from '@/lib/supabase/server';
import { hitHref, matchAlias, type Hit } from '@/lib/search';

export default async function Search({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = '' } = await searchParams;
  const term = q.trim();
  const s = await sb();
  const { data } = term ? await s.rpc('search_all', { q: term, lim: 60 }) : { data: [] };
  const hits = (data ?? []) as Hit[];
  // which hits matched through an alias (not the title)? shown as "alias of X"
  const noteIds = hits.filter(h => h.kind === 'note').map(h => h.id);
  const { data: al } = noteIds.length ? await s.from('notes').select('id,aliases').in('id', noteIds) : { data: [] };
  const aliasOf = new Map<string, string>();
    (al ?? []).forEach(n => { const a = matchAlias(n.aliases as string[], term); if (a) aliasOf.set(n.id, a); });
  const notes = hits.filter(h => h.kind === 'note'), nodes = hits.filter(h => h.kind === 'map_node'), papers = hits.filter(h => h.kind === 'past_paper');
  const first = notes.find(n => aliasOf.has(n.id));
  const status = <><b>{hits.length} match{hits.length === 1 ? '' : 'es'}</b>{first && <> · alias of {first.title}</>}</>;

  const group = (label: string, list: Hit[]) => list.length > 0 && (
    <section aria-label={label}>
      <h2 className="group-h">{label} · {list.length}</h2>
      <div className="rows" style={{ marginTop: 8 }}>
        {list.map(h => (
          <Link key={h.kind + h.id + (h.node_id ?? '')} href={hitHref(h, term)} className="rowbtn">
            <span className="t">
              <h3><Hl text={h.kind === 'map_node' ? h.snippet : h.title} q={term} />{h.kind === 'map_node' && <small style={{ color: 'var(--muted)', fontWeight: 400 }}> in {h.title}</small>}</h3>
              {h.kind === 'note' && aliasOf.has(h.id) && <span className="snippet">Alias: <b style={{ color: 'var(--ink)' }}><Hl text={aliasOf.get(h.id)} q={term} /></b></span>}
              {h.kind === 'note' && !aliasOf.has(h.id) && h.snippet && <span className="snippet"><Hl text={h.snippet.replace(/<\/?b>/g, '')} q={term} /></span>}
            </span>
          </Link>))}
      </div>
    </section>
  );

  return (
    <Shell q={q} status={term ? status : undefined}>
      <div className="page-h"><h1>Results for “{q}”</h1></div>
      {hits.length === 0 ? <div className="state"><strong>No match</strong>Try a different spelling or a shorter word.</div> : (<>
        {group('Notes', notes)}{group('Map nodes', nodes)}{group('Past papers', papers)}
      </>)}
    </Shell>
  );
}
