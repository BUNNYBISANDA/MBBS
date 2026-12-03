import { notFound } from 'next/navigation';
import Shell from '@/components/Shell';
import Workspace from '@/components/Workspace';
import CardBody from '@/components/CardBody';
import MapPanel from '@/components/map/MapPanel';
import { sb } from '@/lib/supabase/server';
import { getShell } from '@/lib/shell';
import { withMedia, type MapRow } from '@/lib/maps';

export default async function MapPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ node?: string; q?: string }> }) {
  const { slug } = await params;
  const { node, q = '' } = await searchParams;
  const s = await sb();
  const { data } = await s.from('maps').select('id,slug,title,subtitle,legend,abbreviations,category_id,trees').eq('slug', slug).maybeSingle();
  if (!data) notFound();
  const map = await withMedia(s, data as MapRow);
  const { cats, editor } = await getShell();
  // the map's own card is the note its root node links to, so the two panels sit side by side
  const rootLink = map.trees[0]?.tree.link;
  const { data: note } = rootLink ? await s.from('notes').select('*').eq('slug', rootLink).maybeSingle() : { data: null };
  const status = q.trim() ? <><b>Match</b> highlighted in {map.title}</> : undefined;
  return (
    <Shell q={q} status={status} activeCatId={map.category_id} wide>
      <Workspace
        card={note ? <CardBody note={note} cats={cats} q={q} editor={editor} /> : undefined}
        map={<MapPanel title={map.title} mapSlug={map.slug} trees={map.trees} q={q} focus={node} legend={map.legend} abbreviations={map.abbreviations} />}
      />
    </Shell>
  );
}
