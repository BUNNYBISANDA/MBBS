import Link from 'next/link';
import Gallery, { type GImage } from './Gallery';
import RecallSections, { type Sec } from './RecallSections';
import TrackLast from './TrackLast';
import { Hl } from './Rich';
import { sb } from '@/lib/supabase/server';
import { catPath, sign, type Cat } from '@/lib/data';
import { FIGS } from '@/lib/figures';

const DOT: Record<string, string> = {
  definition: 'var(--accent)', symptoms: 'var(--blue)', signs: 'var(--amber)', examination: 'var(--blue)', presentation: 'var(--amber)',
  investigations: 'var(--purple)', management: 'var(--red)', qa: 'var(--accent)', other: 'var(--muted)',
};
const LABEL: Record<string, string> = {
  definition: 'Definition', symptoms: 'Symptoms', signs: 'Signs', examination: 'Examination', presentation: 'Presentation',
  investigations: 'Investigations', management: 'Management', qa: 'Questions & answers', other: 'Notes',
};
const ORDER = ['definition', 'symptoms', 'signs', 'examination', 'presentation', 'investigations', 'management', 'qa', 'other'];

export default async function CardBody({ note, cats, q = '', editor }: { note: Record<string, any>; cats: Cat[]; q?: string; editor: boolean }) {
  const s = await sb();
  const { data: refs } = await s.from('media_refs').select('caption,credit,source,sort,media(storage_path,mime)').eq('note_id', note.id).order('sort');
  const rows = (refs ?? []) as unknown as { caption: string; credit: string; source: string; media: { storage_path: string; mime: string } }[];
  const urls = await sign(s, rows.map(r => r.media.storage_path));
  const images: GImage[] = rows.filter(r => urls[r.media.storage_path]).map(r => ({
    url: urls[r.media.storage_path], mime: r.media.mime, caption: r.caption ?? '', credit: r.credit ?? '', source: r.source ?? '',
  }));
  const path = catPath(cats, note.category_id);
  const dept = path[0], caseType = path.find(c => c.kind === 'case_type');
  const fig = note.figure ? FIGS[note.figure as string] : null;
  const sections: Sec[] = ORDER.filter(k => note[k]).map(k => ({ key: k, label: LABEL[k], dot: DOT[k], text: note[k] as string }));
  const figure = images.length > 0 ? <Gallery images={images} title={note.title} />
    : fig ? <figure className="fig"><div dangerouslySetInnerHTML={{ __html: fig }} /><figcaption>{note.figure_caption && <span>{note.figure_caption}</span>}<small>Schematic illustration, not a real radiograph</small></figcaption></figure>
    : null;
  const aliases = (note.aliases ?? []) as string[];
  return (
    <>
      <TrackLast slug={note.slug} title={note.title} />
      <div className="chiprow">
        {dept && <span className="pill dept">{dept.name}</span>}
        {caseType && <span className="pill case">{caseType.name}</span>}
        {note.system_tag && !['surgery', 'long case', 'short case', dept?.name.toLowerCase()].includes(String(note.system_tag).toLowerCase()) && <span className="pill sys">{note.system_tag}</span>}
        {editor && <Link className="btn ghost small" href={`/edit/note/${note.slug}`} style={{ marginLeft: 'auto' }}>Edit</Link>}
      </div>
      <h1 className="title"><Hl text={note.title} q={q} /></h1>
      {aliases.length > 0 && <p className="aliases">Also called: <b><Hl text={aliases.join(', ')} q={q} /></b></p>}
      <RecallSections sections={sections} q={q} before={figure} />
    </>
  );
}
