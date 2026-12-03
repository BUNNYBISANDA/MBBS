'use server';
import crypto from 'node:crypto';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { sb, isEditor, type Sb } from '@/lib/supabase/server';
import { ensureNodeIds, type Tree } from '@/lib/data';

export type FormState = { error?: string } | undefined;
const EXT: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'application/pdf': 'pdf' };
const MAX = 10 * 1024 * 1024;

const str = (f: FormData, k: string) => String(f.get(k) ?? '').trim();
const nul = (v: string) => (v === '' ? null : v);
const slugify = (t: string) => t.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'untitled';

async function guard() {
  if (!(await isEditor())) throw new Error('Only editors can change notes.');
  return sb();
}

// Upload one file, deduped by sha256. Returns the media id.
async function putMedia(s: Sb, file: File): Promise<string> {
  const ext = EXT[file.type];
  if (!ext) throw new Error(`Unsupported file type ${file.type || '(unknown)'}. Use JPG, PNG, WebP, GIF or PDF.`);
  if (file.size > MAX) throw new Error('That file is over 10 MB.');
  const buf = Buffer.from(await file.arrayBuffer());
  const sha = crypto.createHash('sha256').update(buf).digest('hex');
  const { data: have } = await s.from('media').select('id').eq('sha256', sha).maybeSingle();
  if (have) return have.id;
  const key = `${sha}.${ext}`;
  const up = await s.storage.from('media').upload(key, buf, { contentType: file.type, upsert: true });
  if (up.error) throw new Error(up.error.message);
  const { data, error } = await s.from('media').insert({ sha256: sha, storage_path: key, mime: file.type, bytes: buf.length }).select('id').single();
  if (error) throw new Error(error.message);
  return data.id;
}

// Remove a media row and its file once nothing references it.
async function gcMedia(s: Sb, mediaId: string) {
  const [a, b] = await Promise.all([
    s.from('media_refs').select('id', { count: 'exact', head: true }).eq('media_id', mediaId),
    s.from('past_papers').select('id', { count: 'exact', head: true }).eq('media_id', mediaId),
  ]);
  if ((a.count ?? 0) + (b.count ?? 0) > 0) return;
  const { data: m } = await s.from('media').select('storage_path').eq('id', mediaId).maybeSingle();
  if (!m) return;
  await s.from('media').delete().eq('id', mediaId);
  await s.storage.from('media').remove([m.storage_path]);
}

const fail = (e: unknown): FormState => ({ error: e instanceof Error ? e.message : 'Something went wrong.' });

export async function saveNote(_: FormState, f: FormData): Promise<FormState> {
  let slug: string;
  try {
    const s = await guard();
    const orig = str(f, 'orig_slug');
    const title = str(f, 'title');
    if (!title) return { error: 'Title is required.' };
    const row = {
      title, category_id: nul(str(f, 'category_id')), system_tag: nul(str(f, 'system_tag')), figure: nul(str(f, 'figure')),
      aliases: str(f, 'aliases').split(',').map(x => x.trim()).filter(Boolean),
      definition: nul(str(f, 'definition')), symptoms: nul(str(f, 'symptoms')), signs: nul(str(f, 'signs')),
      investigations: nul(str(f, 'investigations')), management: nul(str(f, 'management')), presentation: nul(str(f, 'presentation')),
      examination: nul(str(f, 'examination')), qa: nul(str(f, 'qa')), other: nul(str(f, 'other')), updated_at: new Date().toISOString(),
    };
    let id: string;
    if (orig) {
      const { data, error } = await s.from('notes').update(row).eq('slug', orig).select('id,slug').single();
      if (error) throw new Error(error.message);
      id = data.id; slug = data.slug;
    } else {
      let cand = slugify(title), n = 2;
      while ((await s.from('notes').select('id', { head: true, count: 'exact' }).eq('slug', cand)).count) cand = `${slugify(title)}-${n++}`;
      const { data, error } = await s.from('notes').insert({ ...row, slug: cand }).select('id,slug').single();
      if (error) throw new Error(error.message);
      id = data.id; slug = data.slug;
    }

    // existing images: edit caption/credit/source, replace file, or delete
    const { data: refs } = await s.from('media_refs').select('id,media_id').eq('note_id', id);
    for (const r of refs ?? []) {
      if (f.get(`del_${r.id}`)) {
        await s.from('media_refs').delete().eq('id', r.id);
        await gcMedia(s, r.media_id);
        continue;
      }
      const upd: Record<string, unknown> = { caption: str(f, `cap_${r.id}`), credit: str(f, `cred_${r.id}`), source: str(f, `src_${r.id}`) };
      const rep = f.get(`rep_${r.id}`);
      if (rep instanceof File && rep.size > 0) {
        if (!upd.credit) return { error: 'Every image needs a credit. Add one for the replaced image.' };
        upd.media_id = await putMedia(s, rep);
      }
      await s.from('media_refs').update(upd).eq('id', r.id);
      if (upd.media_id && upd.media_id !== r.media_id) await gcMedia(s, r.media_id);
    }
    // new images
    const newFiles = f.getAll('new_file').filter((x): x is File => x instanceof File && x.size > 0);
    const caps = f.getAll('new_caption').map(String), creds = f.getAll('new_credit').map(x => String(x).trim()), srcs = f.getAll('new_source').map(String);
    const base = (refs ?? []).length;
    for (let i = 0; i < newFiles.length; i++) {
      if (!creds[i]) return { error: `Image “${newFiles[i].name}” needs a credit (use “Own photo”, a book name, or the source).` };
      const mediaId = await putMedia(s, newFiles[i]);
      const { error } = await s.from('media_refs').insert({ media_id: mediaId, note_id: id, caption: caps[i] ?? '', credit: creds[i], source: srcs[i] ?? '', sort: base + i });
      if (error) throw new Error(error.message);
    }
  } catch (e) { return fail(e); }
  revalidatePath('/', 'layout');
  redirect(`/card/${slug}`);
}

export async function deleteNote(slug: string) {
  const s = await guard();
  const { data: n } = await s.from('notes').select('id').eq('slug', slug).maybeSingle();
  if (n) {
    const { data: refs } = await s.from('media_refs').select('media_id').eq('note_id', n.id);
    await s.from('notes').delete().eq('id', n.id);
    for (const r of refs ?? []) await gcMedia(s, r.media_id);
  }
  revalidatePath('/', 'layout');
  redirect('/');
}

export async function saveMap(_: FormState, f: FormData): Promise<FormState> {
  let slug: string;
  try {
    const s = await guard();
    const orig = str(f, 'orig_slug');
    const title = str(f, 'title');
    if (!title) return { error: 'Title is required.' };
    let trees: Tree[];
    try { trees = JSON.parse(str(f, 'trees')); } catch { return { error: 'The tree JSON is not valid JSON.' }; }
    if (!Array.isArray(trees) || trees.some(t => !t || typeof t.tree !== 'object' || !t.tree.label)) return { error: 'trees must be a list of {tree:{label,children…}} objects.' };
    ensureNodeIds(trees); // new nodes get a stable id; existing ids are kept so ?node= links keep working
    const row = { title, subtitle: nul(str(f, 'subtitle')), legend: nul(str(f, 'legend')), abbreviations: nul(str(f, 'abbreviations')),
      category_id: nul(str(f, 'category_id')), system_tag: nul(str(f, 'system_tag')), sort: Number(str(f, 'sort')) || 0, trees, updated_at: new Date().toISOString() };
    if (orig) {
      const { error } = await s.from('maps').update(row).eq('slug', orig);
      if (error) throw new Error(error.message);
      slug = orig;
    } else {
      slug = slugify(title);
      const { error } = await s.from('maps').insert({ ...row, slug });
      if (error) throw new Error(error.message);
    }
  } catch (e) { return fail(e); }
  revalidatePath('/', 'layout');
  redirect(`/map/${slug}`);
}

export async function deleteMap(slug: string) {
  const s = await guard();
  await s.from('maps').delete().eq('slug', slug);
  revalidatePath('/', 'layout');
  redirect('/');
}

export async function savePaper(_: FormState, f: FormData): Promise<FormState> {
  let dept: string;
  try {
    const s = await guard();
    const title = str(f, 'title');
    if (!title) return { error: 'Title is required.' };
    const { data: d } = await s.from('categories').select('id,slug').eq('id', str(f, 'department_id')).is('parent_id', null).maybeSingle();
    if (!d) return { error: 'Choose a department.' };
    dept = d.slug;
    const file = f.get('file');
    const media_id = file instanceof File && file.size > 0 ? await putMedia(s, file) : null;
    const { error } = await s.from('past_papers').insert({ department_id: d.id, title, year: Number(str(f, 'year')) || null, body_text: nul(str(f, 'body_text')), media_id });
    if (error) throw new Error(error.message);
  } catch (e) { return fail(e); }
  revalidatePath('/past-papers');
  redirect(`/past-papers?dept=${dept}`);
}
