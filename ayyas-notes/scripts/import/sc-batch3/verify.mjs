// node --env-file=.env.local scripts/import/sc-batch3/verify.mjs
// Reads the LIVE database: counts (before = JSON backup, after = live), placement, SC coverage audit, acceptance searches.
// Writes scripts/import/sc-batch3/verify.json (consumed by report.py).
import fs from 'node:fs'; import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
const here = import.meta.dirname, ROOT = path.resolve(here, '..', '..', '..');
const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const all = async t => { const o = []; for (let f = 0; ; f += 500) { const r = await sb.from(t).select('*').range(f, f + 499); if (r.error) throw r.error; o.push(...r.data); if (r.data.length < 500) break; } return o; };
const load = dir => Object.fromEntries(['categories', 'notes', 'maps', 'media', 'media_refs'].map(t => [t, JSON.parse(fs.readFileSync(path.join(dir, `${t}.json`), 'utf8'))]));
const snap = async () => Object.fromEntries(await Promise.all(['categories', 'notes', 'maps', 'media', 'media_refs'].map(async t => [t, await all(t)])));
const before = load(path.join(ROOT, 'export', '_backup_before_sc_batch3')), after = await snap();

const catPath = (cats, id) => { const o = []; for (let c = cats.find(x => x.id === id); c; c = cats.find(x => x.id === c.parent_id)) o.unshift(c); return o; };
const pathStr = (cats, id) => catPath(cats, id).map(c => c.name).join(' > ');
const counts = d => {
  const used = new Set(d.media_refs.map(r => r.media_id));
  return { notes: d.notes.length, maps: d.maps.length, categories: d.categories.length, media: d.media.length, media_refs: d.media_refs.length,
           note_images: d.media_refs.filter(r => r.note_id).length, map_images: d.media_refs.filter(r => r.map_id).length,
           orphan_media: d.media.filter(m => !used.has(m.id)).length };
};
const key = d => ({ notes: Object.fromEntries(d.notes.map(n => [n.slug, n])), maps: Object.fromEntries(d.maps.map(m => [m.slug, m])) });
const bk = key(before), ak = key(after);
const changes = { notes_new: [], notes_changed: [], notes_moved: [], maps_new: [], maps_changed: [], maps_moved: [] };
for (const [kind, nk] of [['notes', 'notes'], ['maps', 'maps']]) for (const [slug, row] of Object.entries(ak[nk])) {
  const old = bk[nk][slug];
  if (!old) { changes[`${kind}_new`].push(slug); continue; }
  const moved = pathStr(before.categories, old.category_id) !== pathStr(after.categories, row.category_id);
  if (moved) changes[`${kind}_moved`].push({ slug, from: pathStr(before.categories, old.category_id), to: pathStr(after.categories, row.category_id) });
  const f = kind === 'notes' ? ['title', 'aliases', 'definition', 'examination', 'presentation', 'qa', 'other', 'management'] : ['title', 'subtitle', 'legend', 'trees'];
  if (f.some(k => JSON.stringify(old[k]) !== JSON.stringify(row[k]))) changes[`${kind}_changed`].push(slug);
}
// media: new rows, and refs per slug before/after
const bsha = new Set(before.media.map(m => m.sha256)), newMedia = after.media.filter(m => !bsha.has(m.sha256)).length;
const refCount = (d, slug, kind) => { const row = (kind === 'note' ? key(d).notes : key(d).maps)[slug]; return row ? d.media_refs.filter(r => r[`${kind}_id`] === row.id).length : 0; };

// placement
const SC = 'Surgery > Professorial appointment > SURGE > Short cases';
const placement = [...after.notes.map(n => ({ kind: 'note', slug: n.slug, path: pathStr(after.categories, n.category_id) })),
                   ...after.maps.map(m => ({ kind: 'map', slug: m.slug, path: pathStr(after.categories, m.category_id) }))];
const folderOf = p => p.startsWith(SC + ' > ') ? p.slice(SC.length + 3) : null;

// coverage audit against the book contents (Cases 01-32)
const CASES = [
 [1, 'Lump', 'examination-of-a-lump', 'lumps'], [2, 'Lipoma', 'lipoma', 'lumps'], [3, 'Sebaceous cyst', 'sebaceous-cyst', 'lumps'], [4, 'Dermoid', 'dermoid-cyst', 'lumps'],
 [5, 'Ganglion', 'ganglion', 'lumps'], [6, 'Ulcer', 'examination-of-an-ulcer', 'ulcers'], [7, 'Melanoma', 'malignant-melanoma', 'ulcers'], [8, 'Thyroid', 'thyroid-examination', 'thyroid-examination'],
 [9, 'Thyroidectomy post-op', 'thyroidectomy-post-op', 'thyroidectomy-post-op'], [10, 'Breast', 'breast-examination', null], [11, 'Mastectomy post-op', 'mastectomy-post-op', null],
 [12, 'Post mastectomy', 'post-mastectomy', 'post-mastectomy'], [13, 'Gynaecomastia', 'gynaecomastia', null], [14, 'Inguinal hernia', 'inguinal-hernia', null],
 [15, 'Femoral hernia', 'femoral-hernia', null], [16, 'Paraumbilical hernia', 'paraumbilical-hernia', null], [17, 'Parotid', 'parotid-lump', 'parotid-lump'],
 [18, 'Submandibular', 'submandibular-lump', 'submandibular-lump'], [19, 'Varicose veins', 'varicose-veins', 'varicose-veins'], [20, 'Scrotal lumps', 'scrotal-lumps', 'scrotal-lumps'],
 [21, 'Carpal tunnel', 'carpal-tunnel-syndrome', 'carpal-tunnel-syndrome'], [22, 'Radial nerve palsy', 'radial-nerve-palsy', 'radial-nerve-palsy'], [23, 'Ulnar nerve palsy', 'ulnar-nerve-palsy', 'ulnar-nerve-palsy'], [24, 'Trigger finger', 'trigger-finger', 'trigger-finger'], [25, "Baker's cyst", 'bakers-cyst', 'bakers-cyst'],
 [26, 'Amputated stump', 'amputated-stump', 'amputated-stump'], [27, 'Cellulitis', 'cellulitis', 'cellulitis'], [28, 'Stomas', 'stomas', 'stomas'], [29, 'POP upper', 'pop-casts-upper-limb', 'pop-casts'],
 [30, 'POP lower', 'pop-casts-lower-limb', 'pop-casts'], [31, 'External fixators', 'external-fixators', 'external-fixators'], [32, 'Intercostal tube', 'intercostal-tube', 'intercostal-tube'],
];
const SHARED_MAPS = new Set(['lumps', 'ulcers', 'pop-casts']);   // one map, several cases: only the note's own video line counts there
const hasVideo = (m, n) => { const vid = t => /youtu\.be\//.test(JSON.stringify(t ?? '')); return (m && !SHARED_MAPS.has(m.slug) && vid(m.trees)) || vid(n?.other); };
const audit = CASES.map(([no, name, ns, ms]) => {
  const n = ns && ak.notes[ns], m = ms && ak.maps[ms];
  const np = n ? pathStr(after.categories, n.category_id) : null, mp = m ? pathStr(after.categories, m.category_id) : null;
  return { case: no, name, note: n ? ns : null, map: m ? ms : null, note_path: np, map_path: mp, folder: folderOf(np ?? mp ?? ''),
           images: n ? refCount(after, ns, 'note') : 0, map_images: m ? refCount(after, ms, 'map') : 0, video: hasVideo(m, n) ? 'Y' : 'N',
           status: n ? 'present' : 'missing', in_sc: n ? !!folderOf(np) && (!m || !!folderOf(mp)) : null };
});
const known = new Set(CASES.flatMap(c => [c[2], c[3]]).filter(Boolean));
const notInSC = placement.filter(p => !folderOf(p.path));
const extraInSC = placement.filter(p => folderOf(p.path) && !known.has(p.slug));

// acceptance searches (real search_all RPC = what the app's search box calls)
const queries = ['hydrocele', 'scrotal', 'carpal tunnel', 'wrist drop', 'claw hand', 'trigger finger', "Baker's cyst", 'amputation', 'gangrene', 'cellulitis', 'colostomy', 'ileostomy', 'Ilizarov', 'parotid'];
const searches = {};
for (const q of queries) {
  const r = await sb.rpc('search_all', { q, lim: 40 }); if (r.error) throw r.error;
  searches[q] = r.data.map(x => `${x.kind}:${x.slug}${x.node_id ? '#' + x.node_id : ''}`);
}
const out = { taken: new Date().toISOString(), before: counts(before), after: counts(after), new_media_rows: newMedia, changes, placement_sc: folderOf,
  audit, not_in_sc: notInSC, extra_in_sc: extraInSC.map(p => `${p.slug} (${folderOf(p.path)})`), searches,
  refs: Object.fromEntries(['scrotal-lumps', 'carpal-tunnel-syndrome', 'radial-nerve-palsy', 'ulnar-nerve-palsy', 'trigger-finger', 'bakers-cyst', 'amputated-stump', 'cellulitis', 'stomas']
        .map(s => [s, { before: refCount(before, s, 'note'), after: refCount(after, s, 'note') }])) };
delete out.placement_sc;
fs.writeFileSync(path.join(here, 'verify.json'), JSON.stringify(out, null, 1));
console.log(JSON.stringify({ before: out.before, after: out.after, new_media_rows: newMedia, changes }, null, 1));
console.log('NOT IN SC:', notInSC.map(p => `${p.kind}:${p.slug} -> ${p.path}`).join('\n  '));
console.log('SEARCHES'); for (const [q, r] of Object.entries(searches)) console.log(' ', q, '->', r.slice(0, 8).join(', '));
console.log('AUDIT'); for (const a of audit) console.log(' ', String(a.case).padStart(2, '0'), a.name.padEnd(22), (a.note ?? '-').padEnd(26), (a.map ?? '-').padEnd(26), (a.folder ?? '-').padEnd(14), a.images, a.video, a.status);
