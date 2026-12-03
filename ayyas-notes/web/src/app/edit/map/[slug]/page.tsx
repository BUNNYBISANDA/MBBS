import { notFound, redirect } from 'next/navigation';
import Shell from '@/components/Shell';
import MapForm from './MapForm';
import { sb } from '@/lib/supabase/server';
import { getShell } from '@/lib/shell';
import { catPath } from '@/lib/data';

export default async function EditMap({ params }: { params: Promise<{ slug: string }> }) {
  const { cats, editor } = await getShell();
  if (!editor) redirect('/');
  const { slug } = await params;
  const s = await sb();
  const options = cats.filter(c => c.parent_id).map(c => ({ id: c.id, label: catPath(cats, c.id).map(x => x.name).join(' / ') })).sort((a, b) => a.label.localeCompare(b.label));
  let map: Record<string, unknown> | null = null;
  if (slug !== 'new') {
    const { data } = await s.from('maps').select('*').eq('slug', slug).maybeSingle();
    if (!data) notFound();
    map = data;
  }
  return (
    <Shell>
      <div style={{ maxWidth: 820 }}>
        <div className="page-h" style={{ marginBottom: 16 }}><h1>{map ? 'Edit map' : 'New map'}</h1></div>
        <div className="panel" style={{ padding: 20 }}><MapForm map={map} options={options} /></div>
      </div>
    </Shell>
  );
}
