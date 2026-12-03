import { notFound } from 'next/navigation';
import Shell from '@/components/Shell';
import Workspace from '@/components/Workspace';
import CardBody from '@/components/CardBody';
import MapPanel from '@/components/map/MapPanel';
import { sb } from '@/lib/supabase/server';
import { getShell } from '@/lib/shell';
import { mapForNote, withMedia } from '@/lib/maps';
import { matchAlias } from '@/lib/search';

export default async function Card({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ q?: string; map?: string; node?: string }> }) {
  const { slug } = await params;
  const { q = '', map: preferred, node } = await searchParams;
  const s = await sb();
  const { data: note } = await s.from('notes').select('*').eq('slug', slug).maybeSingle();
  if (!note) notFound();
  const { cats, editor } = await getShell();
  const found = await mapForNote(s, slug, note.category_id, preferred);
  const map = found ? await withMedia(s, found.map) : null;

  const ql = q.trim().toLowerCase();
  const alias = ql ? matchAlias(note.aliases as string[], q) : undefined;
  const status = ql ? <><b>1 match</b> · {alias ? <>“{q}” is an alias of {note.title}</> : <>found in {note.title}</>}</> : undefined;

  return (
    <Shell q={q} status={status} activeCatId={note.category_id} wide>
      <Workspace
        card={<CardBody note={note} cats={cats} q={q} editor={editor} />}
        map={map && <MapPanel title={map.title} mapSlug={map.slug} trees={map.trees} q={q} focus={node ?? found?.focus} legend={map.legend} abbreviations={map.abbreviations} />}
      />
    </Shell>
  );
}
