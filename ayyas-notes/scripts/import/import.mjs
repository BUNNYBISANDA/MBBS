// Usage:  node scripts/import/import.mjs --dry            (no database; writes import-report.md)
//         node scripts/import/import.mjs                  (needs SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY in env)
// Safe to re-run: media upserts by sha256, notes/maps by slug, node ids are deterministic.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { NOTES, MAPS } from './mapping.mjs';

const DRY = process.argv.includes('--dry');
const ONLY = (process.argv.find(a => a.startsWith('--only=')) ?? '').slice(7).split(',').filter(Boolean); // --only=slug,slug: touch just those notes/maps (+ their media); never rewrites the report or other maps' refs
const ROOT = path.resolve(import.meta.dirname, '..', '..');
const EXP = path.join(ROOT, 'export');
const MIME_EXT = { jpg: 'image/jpeg', png: 'image/png', pdf: 'application/pdf' };

const readDir = d => fs.readdirSync(path.join(EXP, d)).filter(f => f.endsWith('.json') && !f.startsWith('.'))
  .map(f => ({ slug: f.slice(0, -5), data: JSON.parse(fs.readFileSync(path.join(EXP, d, f), 'utf8')) }));
const notes = readDir('notes'), maps = readDir('maps');
const noteSlugs = new Set(notes.map(n => n.slug));
const report = { review: [], unmapped: [], broken: [], oddities: [] };

// ---------- media ----------
const media = new Map();           // sha -> {sha, file, ext, mime, bytes, legacy:[ids]}
const legacyToSha = new Map();
for (const f of fs.readdirSync(path.join(EXP, 'assets'))) {
  const [id, ext] = f.split('.');
  const buf = fs.readFileSync(path.join(EXP, 'assets', f));
  const sha = crypto.createHash('sha256').update(buf).digest('hex');
  const m = media.get(sha) ?? { sha, file: f, ext, mime: MIME_EXT[ext] ?? 'application/octet-stream', bytes: buf.length, legacy: [] };
  m.legacy.push(id); media.set(sha, m); legacyToSha.set(id, sha);
}
const usedSha = new Set();
const useLegacy = (id, where) => {
  const sha = legacyToSha.get(id);
  if (!sha) { report.broken.push(`${where}: references missing asset ${id}`); return null; }
  usedSha.add(sha); return sha;
};

// ---------- maps: normalise trees, stable node ids, href typing ----------
const nodeId = (slug, p) => 'n_' + crypto.createHash('sha1').update(`${slug}|${p}`).digest('hex').slice(0, 10);
const mapRows = [], mapMediaRefs = [], videos = [];
function walk(node, slug, p, out) {
  const n = { ...node };
  n.id = node.id ?? nodeId(slug, p);
  if (n.link && !noteSlugs.has(n.link)) report.broken.push(`map ${slug}: node "${n.label}" links to unknown card "${n.link}"`);
  if (n.href) {
    const m = /\/_blob\/([0-9a-f]{32})/.exec(n.href);
    if (m) { const sha = useLegacy(m[1], `map ${slug}`); n.hrefType = 'image'; n.mediaSha = sha; delete n.href; out.push({ node: n.id, sha }); }
    else if (/youtu\.?be/.test(n.href)) { n.hrefType = 'video'; videos.push(`${slug}: "${n.label}" -> ${n.href}`); }
    else { n.hrefType = 'link'; report.oddities.push(`map ${slug}: node "${n.label}" has unrecognised href ${n.href}`); }
  } else n.hrefType = 'none';
  if (Array.isArray(n.children)) n.children = n.children.map((c, i) => walk(c, slug, `${p}.${i + 1}`, out));
  return n;
}
for (const { slug, data } of maps) {
  const m = MAPS[slug];
  if (!m) { report.unmapped.push(`map ${slug}`); continue; }
  if (m.review) report.review.push(`map \`${slug}\` -> ${m.cat}: ${m.review}`);
  const src = data.trees ?? (data.tree ? [{ tree: data.tree }] : []);
  const refs = [];
  const trees = src.map((t, i) => ({ ...t, tree: walk(t.tree, slug, String(i + 1), refs) }));
  mapRows.push({ slug, title: data.title, subtitle: data.subtitle, legend: data.legend, abbreviations: data.abbreviations,
    system_tag: data.system, sort: data.order ?? 0, trees, cat: m.cat });
  refs.forEach(r => mapMediaRefs.push({ map: slug, ...r }));
}

// ---------- notes ----------
const noteRows = [];
const TEXT = ['definition', 'symptoms', 'signs', 'investigations', 'management', 'presentation', 'examination', 'qa', 'other'];
const creditIssues = [], systemCounts = {};
for (const { slug, data } of notes) {
  const m = NOTES[slug];
  if (!m) { report.unmapped.push(`note ${slug}`); continue; }
  if (m.review) report.review.push(`note \`${slug}\` -> ${m.cat}: ${m.review}`);
  const row = { slug, title: data.title, cat: m.cat, system_tag: data.system ?? null,
    aliases: (data.aliases ?? '').split(',').map(s => s.trim()).filter(Boolean),
    figure: data.figure ?? null, figure_caption: data.caption ?? null,
    updated_at: data.updatedAt ?? null, images: [] };
  for (const k of TEXT) {
    const v = data[k];
    if (v != null && typeof v !== 'string') { report.oddities.push(`note ${slug}: field ${k} is ${typeof v}, stored as JSON text`); row[k] = JSON.stringify(v); }
    else row[k] = v ?? null;
  }
  if (/\/_blob\//.test(JSON.stringify({ ...data, images: undefined }))) report.oddities.push(`note ${slug}: text contains a /_blob/ link that was NOT rewritten`);
  (data.images ?? []).forEach((im, i) => {
    const sha = useLegacy(im.id, `note ${slug}`);
    if (!sha) return;
    if (!im.credit) creditIssues.push(`${slug} image ${i + 1}: no credit`);
    else if (im.credit === 'Uploaded') creditIssues.push(`${slug} image ${i + 1}: placeholder credit "Uploaded"`);
    row.images.push({ sha, caption: im.caption ?? '', credit: im.credit ?? '', source: im.source ?? '', sort: i });
  });
  systemCounts[data.system ?? '(none)'] = (systemCounts[data.system ?? '(none)'] ?? 0) + 1;
  noteRows.push(row);
}

// ---------- report ----------
const orphans = [...media.values()].filter(m => !usedSha.has(m.sha));
const dupes = [...media.values()].filter(m => m.legacy.length > 1);
const L = a => a.length ? a.map(x => `- ${x}`).join('\n') : '- none';
const md = `# import-report.md
Generated ${new Date().toISOString()} (${DRY ? 'dry run: no database access in this run; the live imports of the short-case batches are described in the last sections' : 'live import'}).

## Summary
- Notes ${noteRows.length}/${notes.length}, maps ${mapRows.length}/${maps.length}
- Assets ${legacyToSha.size} files -> ${media.size} unique media (${legacyToSha.size - media.size} duplicates collapsed)
- Orphan media (kept, referenced by nothing): ${orphans.length}

## Placement for Ayya to confirm
${L(report.review)}

## Not placed (no mapping given)
${L(report.unmapped)}

## Duplicate images (same sha256 -> one media row)
${L(dupes.map(m => m.legacy.join(' = ') + `  (${m.sha.slice(0, 12)}…)`))}

## Orphan media (imported, unreferenced)
${L(orphans.map(m => `${m.legacy.join(',')}  ${m.mime}  ${m.bytes} bytes`))}

## Credits to fix
${L(creditIssues)}

## Videos kept as href type "video"
${L(videos)}

## Old "system" values (kept raw as system_tag)
${L(Object.entries(systemCounts).map(([k, v]) => `${k}: ${v} notes`))}
Note: "Long case" and "Surgery" are not body systems; the old field was inconsistent. Tags to be re-assigned by Ayya.

## Broken references / oddities
${L([...report.broken, ...report.oddities])}
`;
// optional hand-off section written by scripts/import/sc-batch2/report.py (batch details, before/after counts, audit)
const extras = fs.readdirSync(import.meta.dirname).filter(d => /^sc-batch\d+$/.test(d)).sort()
  .map(d => path.join(import.meta.dirname, d, 'report-section.md')).filter(f => fs.existsSync(f));
const mdFull = md + extras.map(f => '\n' + fs.readFileSync(f, 'utf8')).join('');
if (!ONLY.length) fs.writeFileSync(path.join(ROOT, 'import-report.md'), mdFull);
console.log(md.split('\n').slice(0, 12).join('\n'));
if (DRY) process.exit(0);

// ---------- live import ----------
const { createClient } = await import('@supabase/supabase-js');
const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const ok = (r, what) => { if (r.error) throw new Error(`${what}: ${r.error.message}`); return r.data; };

const cats = ok(await sb.from('categories').select('id,parent_id,slug'), 'categories');
const catId = p => { let pid = null; for (const s of p.split('/')) { const c = cats.find(c => c.slug === s && c.parent_id === pid); if (!c) throw new Error(`category ${p} missing`); pid = c.id; } return pid; };

const keep = s => !ONLY.length || ONLY.includes(s);
const onlyMedia = new Set();
if (ONLY.length) {
  for (const r of noteRows) if (keep(r.slug)) r.images.forEach(i => onlyMedia.add(i.sha));
  for (const r of mapMediaRefs) if (keep(r.map)) onlyMedia.add(r.sha);
}
const mediaId = new Map();
for (const m of media.values()) {
  if (ONLY.length && !onlyMedia.has(m.sha)) continue;
  const key = `${m.sha}.${m.ext}`;
  ok(await sb.storage.from('media').upload(key, fs.readFileSync(path.join(EXP, 'assets', m.file)), { contentType: m.mime, upsert: true }), `upload ${key}`);
  const r = ok(await sb.from('media').upsert({ sha256: m.sha, storage_path: key, mime: m.mime, bytes: m.bytes, legacy_ids: m.legacy }, { onConflict: 'sha256' }).select('id').single(), 'media');
  mediaId.set(m.sha, r.id);
}
const fixTree = n => { if (n.mediaSha) { n.mediaId = mediaId.get(n.mediaSha); delete n.mediaSha; } (n.children ?? []).forEach(fixTree); };

const noteId = new Map();
for (const r of noteRows) {
  if (!keep(r.slug)) continue;
  const { cat, images, ...cols } = r;
  const row = ok(await sb.from('notes').upsert({ ...cols, category_id: catId(cat), updated_at: cols.updated_at ?? new Date().toISOString() }, { onConflict: 'slug' }).select('id').single(), `note ${r.slug}`);
  noteId.set(r.slug, row.id);
  ok(await sb.from('media_refs').delete().eq('note_id', row.id), 'clear refs');
  if (images.length) ok(await sb.from('media_refs').insert(images.map(i => ({ media_id: mediaId.get(i.sha), note_id: row.id, caption: i.caption, credit: i.credit, source: i.source, sort: i.sort }))), `refs ${r.slug}`);
}
const mapId = new Map();
for (const r of mapRows) {
  if (!keep(r.slug)) continue;
  const { cat, trees, ...cols } = r;
  trees.forEach(t => fixTree(t.tree));
  const row = ok(await sb.from('maps').upsert({ ...cols, trees, category_id: catId(cat) }, { onConflict: 'slug' }).select('id').single(), `map ${r.slug}`);
  mapId.set(r.slug, row.id);
}
if (ONLY.length) { const ids = [...mapId.values()]; if (ids.length) ok(await sb.from('media_refs').delete().in('map_id', ids), 'clear map refs'); }
else ok(await sb.from('media_refs').delete().not('map_id', 'is', null), 'clear map refs');
const mapRefsToWrite = mapMediaRefs.filter(r => mapId.has(r.map));
if (mapRefsToWrite.length) ok(await sb.from('media_refs').insert(mapRefsToWrite.map(r => ({ media_id: mediaId.get(r.sha), map_id: mapId.get(r.map), node_id: r.node }))), 'map refs');
console.log(`imported ${noteId.size} notes, ${mapId.size} maps, ${mediaId.size} media`);
