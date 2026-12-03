import Link from 'next/link';
import { notFound } from 'next/navigation';
import Shell from '@/components/Shell';
import { sb } from '@/lib/supabase/server';
import { getShell } from '@/lib/shell';
import { resolveCat, catPath, catHref } from '@/lib/data';

// One generic route serves Department and every deeper category: the tree lives in the database.
export default async function CategoryPage({ params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params;
  const { cats, counts, editor } = await getShell();
  const cat = resolveCat(cats, path.map(decodeURIComponent));
  if (!cat) notFound();
  const s = await sb();
  const crumbs = catPath(cats, cat.id);
  const kids = cats.filter(c => c.parent_id === cat.id);
  const [{ data: notes }, { data: maps }] = await Promise.all([
    s.from('notes').select('slug,title,definition').eq('category_id', cat.id).order('title'),
    s.from('maps').select('slug,title,subtitle,sort').eq('category_id', cat.id).order('sort'),
  ]);
  const empty = !kids.length && !notes?.length && !maps?.length;
  return (
    <Shell activeCatId={cat.id}>
      <nav aria-label="Breadcrumb"><p className="meta">
        <Link href="/">Home</Link>{crumbs.map((c, i) => <span key={c.id}> / {i === crumbs.length - 1 ? <span aria-current="page">{c.name}</span> : <Link href={catHref(cats, c.id)}>{c.name}</Link>}</span>)}
      </p></nav>
      <div className="page-h">
        <h1>{cat.name}<span>{cat.kind.replace('_', ' ')}</span></h1>
        <div className="maptools">
          {!cat.parent_id && <Link className="btn ghost small" href={`/past-papers?dept=${cat.slug}`}>Past papers</Link>}
          {editor && <Link className="btn small" href={`/edit/note/new?cat=${cat.id}`}>Add card here</Link>}
        </div>
      </div>

      {kids.length > 0 && (<>
        <h2 className="sect">Sections <span>{kids.length}</span></h2>
        <div className="maps">
          {kids.map(k => { const n = counts[k.id] ?? 0; return (
            <Link key={k.id} href={catHref(cats, k.id)} className="mapcard"><div className="mc"><h3>{k.name}</h3><p>{n ? `${n} item${n > 1 ? 's' : ''}` : 'Empty'}</p></div></Link>); })}
        </div>
      </>)}

      {!!maps?.length && (<>
        <h2 className="sect">Mind maps <span>{maps.length}</span></h2>
        <div className="maps">
          {maps.map(m => <Link key={m.slug} href={`/map/${m.slug}`} className="mapcard"><div className="mc"><h3>{m.title}</h3>{m.subtitle && <p>{m.subtitle}</p>}</div></Link>)}
        </div>
      </>)}

      {!!notes?.length && (<>
        <h2 className="sect">Cards <span>{notes.length}</span></h2>
        <div className="rows">
          {notes.map(n => (
            <Link key={n.slug} href={`/card/${n.slug}`} className="rowbtn">
              <span className="t"><h3>{n.title}</h3>{n.definition && <span className="snippet">{n.definition.slice(0, 140)}{n.definition.length > 140 ? '…' : ''}</span>}</span>
            </Link>))}
        </div>
      </>)}

      {empty && <div className="state"><strong>Nothing here yet</strong>Cards and maps added to this section will show up here.</div>}
    </Shell>
  );
}
