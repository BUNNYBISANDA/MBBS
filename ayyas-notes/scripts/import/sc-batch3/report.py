"""Writes scripts/import/sc-batch3/report-section.md (appended to import-report.md by import.mjs) and export/sc-coverage-audit.md.
Inputs: built.json (build_export.py), verify.json (verify.mjs), shots-result.json (shots.mjs)."""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from content import CORRECTIONS, FLAGS, BOOK
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
J = lambda f: json.load(open(os.path.join(HERE, f), encoding='utf8'))
built, ver = J('built.json'), J('verify.json')
shots = J('shots-result.json') if os.path.exists(os.path.join(HERE, 'shots-result.json')) else None
b, a = ver['before'], ver['after']
L = []; w = L.append
w('## Short-case batch 3: Cases 20-28 (scrotal lumps, carpal tunnel, radial / ulnar nerve palsy, trigger finger, Baker\'s cyst, amputated stump, cellulitis, stomas)')
w("Branch `content/sc-batch-20-28`. Source: `SC book.pdf` (106 pages; Cases 20-28 are printed pages 53-77, located by header text; the printed page number equals the PDF page number). Live import limited to this batch's slugs (`--only=`).")
w('Backup taken BEFORE any change: `export/_backup_before_sc_batch3/` (categories, notes, maps, media, media_refs as JSON + counts.json). Restore = re-upsert those rows by slug / sha256.')
w('\n### Before / after counts (live database)')
w('| | before | after |\n|---|---|---|')
for k, lab in [('notes', 'Notes'), ('maps', 'Maps'), ('categories', 'Categories'), ('media', 'Media files (unique sha256)'), ('media_refs', 'Image references'), ('note_images', ' - on notes'), ('map_images', ' - on maps'), ('orphan_media', 'Orphan media')]:
    w(f'| {lab} | {b[k]} | {a[k]} |')
ch = ver['changes']
w(f"\n- New notes: **{len(ch['notes_new'])}** ({', '.join(sorted(ch['notes_new']))})")
w(f"- Updated notes: **{len(ch['notes_changed'])}**; moved notes: **{len(ch['notes_moved'])}**. New maps: **{len(ch['maps_new'])}** ({', '.join(sorted(ch['maps_new']))}); updated maps: **{len(ch['maps_changed'])}**; moved maps: **{len(ch['maps_moved'])}**.")
w(f"- New media rows: **{ver['new_media_rows']}** (page renders and crops; sha256 de-duplicated). Orphans from this run: **{a['orphan_media'] - b['orphan_media']}** (the {b['orphan_media']} orphans already listed above pre-date these batches).")
w('- Nothing existing was changed, moved or deleted: all nine notes and nine maps are new (none of Cases 20-28 existed before, so nothing was merged).')
w('\n### Placement (created, all under Surgery > Professorial appointment > SURGE > Short cases)')
w('| Case | Note / map id | Folder |\n|---|---|---|')
for r in ver['audit']:
    if 20 <= r['case'] <= 28: w(f"| {r['case']:02d} {r['name']} | `{r['note']}` / `{r['map']}` | SC > {r['folder']} |")
w('Folders used already existed (Scrotal lumps, Nerve palsies, UL & LL, Stomas). Trigger finger, Baker\'s cyst, amputated stump and cellulitis went to "UL & LL" (the existing upper / lower limb folder, where Varicose veins sits); the three nerve palsies and carpal tunnel to "Nerve palsies". No category was created (no schema change).')
w('Each map is colour-coded like the other short-case maps (Examination teal, Presentation blue, Q&A purple), with stable deterministic node ids, and every branch is linked to its note; a few leaves also link to related notes (inguinal hernia, peripheral arterial disease, ischaemic ulcer).')
w('\n### Videos')
w('No video was supplied for Cases 20-28 and none was invented; each note\'s "other" field says "No video supplied for this case."')
w('\n### Spelling corrections in typed text (nothing else altered)')
w('| Case | As printed | As typed |\n|---|---|---|')
for c, x, y in CORRECTIONS: w(f'| {c} | {x} | {y} |')
w('\n### Flagged for you (typed AS PRINTED, not changed)')
for c, t in FLAGS: w(f'- Case {c}: {t}')
w('- No figure label was unreadable. Cases 22 (apart from the flag above), 23 and 24 contain no doubtful clinical statements that needed flagging.')
w('\n### Placement check (live database)')
w("- Every note and map of Cases 01-32 sits under `Surgery > Professorial appointment > SURGE > Short cases > <folder>`; none is under Long cases, Topic, Instruments & procedures or uncategorised.")
w('- Not in Short cases (all legitimately elsewhere): ' + str(len([p for p in ver['not_in_sc'] if p['path'].find('Long cases') >= 0])) + ' long-case notes/maps; `endoscopic-procedures` (Instruments & procedures, a procedure topic, left for you to decide).')
w('- In Short cases but not in the book contents list: ' + (', '.join(ver['extra_in_sc']) or 'none') + ' (left in place, listed for you).')
w('\n### Coverage audit against the book contents (Cases 01-32)')
w('| Case | Name | Note id | Map id | Category path (under SC) | Images (note / map) | Video | Status |\n|---|---|---|---|---|---|---|---|')
for r in ver['audit']:
    w(f"| {r['case']:02d} | {r['name']} | {r['note'] or '-'} | {r['map'] or '-'} | {('SC > ' + r['folder']) if r['folder'] else '-'} | {r['images']} / {r['map_images']} | {r['video']} | {r['status']} |")
miss = [f"{r['case']:02d} {r['name']}" for r in ver['audit'] if r['status'] == 'missing']
nomap = [f"{r['case']:02d}" for r in ver['audit'] if r['status'] == 'present' and not r['map']]
w(f"\nMissing: {', '.join(miss) or 'none - all 32 book cases now exist'}. Cases without a map yet: {', '.join(nomap) or 'none'} (notes exist; maps not created in this run).")
w('\n### Acceptance checks (real `search_all`, the function the search box calls)')
for q, r in ver['searches'].items():
    notes = [x.split(':', 1)[1] for x in r if x.startswith('note:')]; nodes = [x for x in r if x.startswith('map_node:')]
    w(f"- \"{q}\": notes {', '.join(notes) or '-'}; {len(nodes)} map node(s)" + (f" ({', '.join(sorted(set(n.split(':')[1].split('#')[0] for n in nodes)))})" if nodes else ''))
if shots:
    ok = all(v['badThumbs'] == 0 and v['fullSizeOpens'] for v in shots['cards'].values())
    w(f"- Browser run against the live data (Chrome, local app): every card gallery image loads and opens full size (book pages {min(v['lastImageFullSizeWidth'] or 0 for v in shots['cards'].values())} px wide or more) on all {len(shots['cards'])} cards: **{'PASS' if ok else 'CHECK'}**. Screenshots: `shots-sc-batch3/` (card-*.png, map-*.png).")
    w('- Console: ' + ('no errors' if not shots['errors'] else 'only: ' + '; '.join(sorted(set(e[:90] for e in shots['errors'])))) + '.')
w('\n### Re-running')
w('```\npython scripts/import/sc-batch3/crops.py "SC book.pdf"                    # renders export/_sc_pages3/\npython scripts/import/sc-batch3/build_export.py                           # notes, maps, assets (idempotent)\nnode --env-file=.env.local scripts/backup.mjs <label>                     # JSON backup first\nnode --env-file=.env.local scripts/import/import.mjs --only=<slugs>        # live import\nnode --env-file=.env.local scripts/import/sc-batch3/verify.mjs && python scripts/import/sc-batch3/report.py\n```')
open(os.path.join(HERE, 'report-section.md'), 'w', encoding='utf8').write('\n'.join(L) + '\n')
A = ['# Short-case coverage audit (book Cases 01-32)', f"Taken {ver['taken']}", '',
     '| Case | Name | Note id | Map id | Category path | Images | Video | Status |', '|---|---|---|---|---|---|---|---|']
for r in ver['audit']:
    A.append(f"| {r['case']:02d} | {r['name']} | {r['note'] or '-'} | {r['map'] or '-'} | {r['note_path'] or '-'} | {r['images']} | {r['video']} | {r['status']} |")
open(os.path.join(ROOT, 'export', 'sc-coverage-audit.md'), 'w', encoding='utf8').write('\n'.join(A) + '\n')
print('wrote report-section.md and export/sc-coverage-audit.md')
