import { notFound, redirect } from 'next/navigation';
import Shell from '@/components/Shell';
import NoteForm from './NoteForm';
import { sb } from '@/lib/supabase/server';
import { getShell } from '@/lib/shell';
import { catPath, sign } from '@/lib/data';
import { FIGS } from '@/lib/figures';

export default async function EditNote({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ cat?: string }> }) {
  const { cats, editor } = await getShell();
  if (!editor) redirect('/');
  const { slug } = await params;
  const { cat } = await searchParams;
  const s = await sb();
  const options = cats.filter(c => c.parent_id).map(c => ({ id: c.id, label: catPath(cats, c.id).map(x => x.name).join(' / ') })).sort((a, b) => a.label.localeCompare(b.label));

  let note: Record<string, unknown> | null = null;
  let images: { id: string; url: string; mime: string; caption: string; credit: string; source: string }[] = [];
  if (slug !== 'new') {
    const { data } = await s.from('notes').select('*').eq('slug', slug).maybeSingle();
    if (!data) notFound();
    note = data;
    const { data: refs } = await s.from('media_refs').select('id,caption,credit,source,sort,media(storage_path,mime)').eq('note_id', data.id).order('sort');
    const rows = (refs ?? []) as unknown as { id: string; caption: string; credit: string; source: string; media: { storage_path: string; mime: string } }[];
    const urls = await sign(s, rows.map(r => r.media.storage_path));
    images = rows.map(r => ({ id: r.id, url: urls[r.media.storage_path], mime: r.media.mime, caption: r.caption ?? '', credit: r.credit ?? '', source: r.source ?? '' }));
  }
  return (
    <Shell>
      <div style={{ maxWidth: 820 }}>
        <div className="page-h" style={{ marginBottom: 16 }}><h1>{note ? 'Edit card' : 'New card'}</h1></div>
        <div className="panel" style={{ padding: 20 }}>
          <NoteForm note={note} images={images} options={options} defaultCat={cat} figures={Object.keys(FIGS)} />
        </div>
      </div>
    </Shell>
  );
}
