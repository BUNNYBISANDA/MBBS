import Link from 'next/link';
import Shell from '@/components/Shell';
import PaperLink from './PaperLink';
import { sb } from '@/lib/supabase/server';
import { getShell } from '@/lib/shell';
import { sign } from '@/lib/data';

// One section per department; searchable by title and extracted text.
export default async function PastPapers({ searchParams }: { searchParams: Promise<{ dept?: string; q?: string }> }) {
  const { dept, q = '' } = await searchParams;
  const s = await sb();
  const { cats, editor } = await getShell();
  const depts = cats.filter(c => !c.parent_id);
  const cur = depts.find(d => d.slug === dept);
  let query = s.from('past_papers').select('id,title,year,department_id,media(storage_path,mime)').order('year', { ascending: false, nullsFirst: false });
  if (cur) query = query.eq('department_id', cur.id);
  if (q.trim()) query = query.textSearch('tsv', q.trim(), { type: 'websearch', config: 'english' });
  const { data } = await query;
  const papers = (data ?? []) as unknown as { id: string; title: string; year: number | null; department_id: string; media: { storage_path: string; mime: string } | null }[];
  const urls = await sign(s, papers.flatMap(p => (p.media ? [p.media.storage_path] : [])));
  return (
    <Shell>
      <div className="page-h">
        <h1>Past papers{cur && <span>{cur.name}</span>}</h1>
        {editor && <Link className="btn small" href={`/edit/paper/new${cur ? `?dept=${cur.slug}` : ''}`}>Add paper</Link>}
      </div>
      <nav className="chips" aria-label="Department">
        <Link className="chip" aria-current={!cur ? 'page' : undefined} href="/past-papers">All</Link>
        {depts.map(d => <Link key={d.id} className="chip" aria-current={cur?.id === d.id ? 'page' : undefined} href={`/past-papers?dept=${d.slug}`}>{d.name}</Link>)}
      </nav>
      <form action="/past-papers" role="search" style={{ maxWidth: 520 }}>
        {cur && <input type="hidden" name="dept" value={cur.slug} />}
        <input type="search" name="q" defaultValue={q} placeholder="Search past papers" aria-label="Search past papers" />
      </form>
      {papers.length === 0
        ? <div className="state"><strong>{q ? 'No paper matches' : 'No past papers yet'}</strong>{q ? 'Try another word.' : editor ? 'Use “Add paper” to upload the first one.' : 'They will appear here once added.'}</div>
        : <div className="rows">{papers.map(p => (
            <div key={p.id} className="rowbtn">
              <span className="t"><h3>{p.title}</h3><span className="meta">{depts.find(d => d.id === p.department_id)?.name}{p.year ? ` · ${p.year}` : ''}</span></span>
              {p.media && urls[p.media.storage_path] && <PaperLink url={urls[p.media.storage_path]} mime={p.media.mime} label={p.title} />}
            </div>))}</div>}
    </Shell>
  );
}
