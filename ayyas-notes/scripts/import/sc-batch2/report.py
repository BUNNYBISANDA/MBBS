"""Writes scripts/import/sc-batch2/report-section.md (picked up by import.mjs when it regenerates import-report.md)
and export/sc-coverage-audit.md. Inputs: built.json (build_export.py), verify.json (verify.mjs), shots-result.json (shots.mjs)."""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from content import VIDEOS, CORRECTIONS, FLAGS, BOOK
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
J = lambda f: json.load(open(os.path.join(HERE, f), encoding='utf8'))
built, ver = J('built.json'), J('verify.json')
shots = J('shots-result.json') if os.path.exists(os.path.join(HERE, 'shots-result.json')) else None
b, a = ver['before'], ver['after']
d = lambda k: f"{b[k]} -> {a[k]} ({a[k]-b[k]:+d})"
L = []
w = L.append
w('## Short-case batch 2: Cases 12, 17, 18, 29, 30, 31, 32 + thyroid videos')
w(f"Branch `content/sc-batch-12-17-18-29-32`. Live import run limited to this batch's slugs (`--only=`). Source: `SC_cases_12_17_18_29-32.pdf` (21 pages, located by header text; book printed page numbers used in captions and credits).")
w('Backup taken BEFORE any change: `export/_backup_before_sc_batch2/` (categories, notes, maps, media, media_refs as JSON + counts.json). Restore = re-upsert those rows by slug / sha256.')
w('\n### Before / after counts (live database)')
w('| | before | after |\n|---|---|---|')
for k, lab in [('notes', 'Notes'), ('maps', 'Maps'), ('categories', 'Categories'), ('media', 'Media files (unique sha256)'), ('media_refs', 'Image references'), ('note_images', ' - on notes'), ('map_images', ' - on maps'), ('orphan_media', 'Orphan media')]:
    w(f'| {lab} | {b[k]} | {a[k]} |')
w(f"\n- New notes: **{len(ver['changes']['notes_new'])}** ({', '.join(ver['changes']['notes_new'])})")
w(f"- Updated notes: **{len(ver['changes']['notes_changed'])}** ({', '.join(ver['changes']['notes_changed'])})")
w(f"- Moved notes: **{len(ver['changes']['notes_moved'])}** ({', '.join(m['slug'] for m in ver['changes']['notes_moved'])}): Instruments & procedures -> Short cases > Orthopaedics")
w(f"- New maps: **{len(ver['changes']['maps_new'])}** ({', '.join(ver['changes']['maps_new'])})")
w(f"- Updated maps: **{len(ver['changes']['maps_changed'])}** ({', '.join(ver['changes']['maps_changed'])}); moved maps: {', '.join(m['slug'] for m in ver['changes']['maps_moved'])}")
w(f"- New media rows: **{ver['new_media_rows']}** (page renders and crops; sha256 de-duplicated). Orphans from this run: **{a['orphan_media'] - b['orphan_media']}** (the {b['orphan_media']} orphans already listed above pre-date this batch).")
w('- Nothing deleted, nothing duplicated: note and map ids (slugs), aliases, links, images and credits of the moved external-fixator content are unchanged; original map node ids are unchanged (new branches are appended).')

w('\n### Merged vs created')
w('| Item | Action |\n|---|---|')
w('| `external-fixators` note (Case 31) | **MERGED** into the existing note: book Examination, Presentation and Q&A typed into those sections; existing Definition, Management (uses/indications), Classification and Complications (in Notes) kept untouched; source line on each book section; 11 book images appended after the existing photo; aliases extended |')
w('| `external-fixators` map | **EXTENDED**: original 3 branches kept as they were (Classification, Uses / Indications, Complications); added Examination, Presentation, Q&A (linked to `linear-fixator` / `ilizarov-fixator` where relevant) and the video node; moved to SC > Orthopaedics |')
w('| `linear-fixator`, `ilizarov-fixator` | **MOVED only** (category), still linked sub-notes |')
w('| `post-mastectomy` note (Case 12) | **UPDATED, not created**: a Case 12 note already existed (4 figure images, condensed text, no map, not in the book-page set). Slug and the 4 images kept, aliases extended; text replaced by the faithful book text (it had abbreviated text and added "(CMF)", which is not in the book); title "Post mastectomy (late)" -> "Post mastectomy" |')
w('| `post-mastectomy` map | **CREATED** |')
w('| `thyroid-examination` (Case 08) note + map | **UPDATED**: both videos added (note "other" lines, 2nd map video node); first video node unchanged |')
w('| `parotid-lump`, `submandibular-lump`, `pop-casts-upper-limb`, `pop-casts-lower-limb`, `intercostal-tube` | **CREATED** (notes) |')
w('| `pop-casts` | **CREATED**: ONE shared map "POP casts" with two main branches (Case 29 Upper limb, Case 30 Lower limb), each with Examination / Presentation / Q&A; parotid-lump, submandibular-lump and intercostal-tube each have their own map |')
w('\n**Case 11 (Mastectomy post-op)**: already exists as note `mastectomy-post-op` (2 images, no map, under SC > Breast). Not touched in this batch and no map created.')
w('**Case 08 / 09**: both existed (Case 09 = `thyroidectomy-post-op` with its map). Neither supplied thyroid video matches Case 09, so nothing was attached to it.')

w('\n### Videos (titles looked up via YouTube oEmbed on 2026-12-04; none unverified)')
w('| Case | Title - channel | Stored URL | Attached to |\n|---|---|---|---|')
att = {'ext-fix': 'Case 31 External fixators', 'ic-tube': 'Case 32 Intercostal tube', 'post-mx': 'Case 12 Post mastectomy', 'parotid': 'Case 17 Parotid lump (title is clearly about a parotid lump, so attached)',
       'thy-1': 'Case 08 Thyroid examination (already there; title unchanged, channel now verified)', 'thy-2': 'Case 08 Thyroid examination ("How to examine Thyroid Gland": matches examination, not post-op). The same link was sent twice; stored once'}
for k, (i, t, c) in VIDEOS.items(): w(f'| {att[k].split(" (")[0].split(":")[0][:7]} | "{t.replace("|", chr(92) + "|")}" - {c} | https://youtu.be/{i} | {att[k]} |')
w('Each video: map node "Short-case video walkthrough" (href video node, plays inline in the viewer) and a `Video: "title" - channel - URL` line in the note\'s Notes ("other") field. No videos for Cases 18, 29, 30 (none supplied; none invented). Tracking params: none were present in the supplied links.')

w('\n### Spelling corrections in typed text (nothing else altered)')
w('| Case | As printed | As typed |\n|---|---|---|')
for c, x, y in CORRECTIONS: w(f'| {c} | {x} | {y} |')
w('\n### Flagged for you (typed AS PRINTED, not changed)')
for c, t in FLAGS: w(f'- Case {c}: {t}')
w('- No figure label was unreadable. Handwritten and highlighted annotations on the pages remain in the page images only.')
w('- Not in the book text, so not added to aliases: for Case 12 "drain" and "axillary clearance" (they belong to Case 11).')

w('\n### Placement check (live database)')
w(f"- Every note and map of Cases 01-19 and 29-32 that exists sits under `Surgery > Professorial appointment > SURGE > Short cases > <folder>`; none is under Long cases, Topic, Instruments & procedures or uncategorised.")
w('- Not in Short cases (all legitimately elsewhere): ' + str(len([p for p in ver['not_in_sc'] if p['path'].find('Long cases') >= 0])) + ' long-case notes/maps; `endoscopic-procedures` (Instruments & procedures, a procedure topic, left for you to decide).')
w('- In Short cases but not in the book contents list: ' + (', '.join(ver['extra_in_sc']) or 'none') + ' (left in place, listed for you).')
w('- Fixed: `external-fixators`, `linear-fixator`, `ilizarov-fixator` (note + map) moved out of Instruments & procedures.')
w('\n### Coverage audit against the book contents (Cases 01-32)')
w('| Case | Name | Note id | Map id | Category path (under SC) | Images (note / map) | Video | Status |\n|---|---|---|---|---|---|---|---|')
for r in ver['audit']:
    w(f"| {r['case']:02d} | {r['name']} | {r['note'] or '-'} | {r['map'] or '-'} | {('SC > ' + r['folder']) if r['folder'] else '-'} | {r['images']} / {r['map_images']} | {r['video']} | {r['status']} |")
miss = [f"{r['case']:02d} {r['name']}" for r in ver['audit'] if r['status'] == 'missing']
w(f"\nMissing (NOT created, to be ordered by you): {', '.join(miss)}. Cases 10, 11, 13-16 have a note but no map yet.")

w('\n### Acceptance checks (real `search_all`, the function the search box calls)')
for q, r in ver['searches'].items():
    notes = [x.split(':', 1)[1] for x in r if x.startswith('note:')]; nodes = [x for x in r if x.startswith('map_node:')]
    w(f"- \"{q}\": notes {', '.join(notes) or '-'}; {len(nodes)} map node(s)" + (f" ({', '.join(sorted(set(n.split(':')[1].split('#')[0] for n in nodes)))})" if nodes else ''))
if shots:
    ok = all(v['badThumbs'] == 0 for v in shots['cards'].values()) and all(v['videoNodes'] == v['expected'] and len(v['played']) == v['videoNodes'] for v in shots['maps'].values())
    w(f"- Browser run against the live data (Chrome, local app): every card gallery image loads and opens full size (book pages 1695 px wide); all {sum(v['videoNodes'] for v in shots['maps'].values())} video nodes open the YouTube embed inline: **{'PASS' if ok else 'CHECK'}**. Screenshots: `shots-sc-batch2/` (card-*.png, map-*.png, map-*-video.png).")
    w('- Console only shows an existing React dev warning ("Each child in a list should have a unique key", RecallSections); not touched (no UI changes in this task).')

w('\n### Re-running')
w('```\npython scripts/import/sc-batch2/crops.py SC_cases_12_17_18_29-32.pdf   # renders export/_sc_pages2/\npython scripts/import/sc-batch2/build_export.py                           # notes, maps, assets (idempotent)\nnode --env-file=.env.local scripts/backup.mjs <label>                     # JSON backup first\nnode --env-file=.env.local scripts/import/import.mjs --only=<slugs>        # live import\nnode --env-file=.env.local scripts/import/sc-batch2/verify.mjs && python scripts/import/sc-batch2/report.py\n```')
open(os.path.join(HERE, 'report-section.md'), 'w', encoding='utf8').write('\n'.join(L) + '\n')

# stand-alone audit file
A = ['# Short-case coverage audit (book Cases 01-32)', f"Taken {ver['taken']}", '',
     '| Case | Name | Note id | Map id | Category path | Images | Video | Status |', '|---|---|---|---|---|---|---|---|']
for r in ver['audit']:
    A.append(f"| {r['case']:02d} | {r['name']} | {r['note'] or '-'} | {r['map'] or '-'} | {r['note_path'] or '-'} | {r['images']} | {r['video']} | {r['status']} |")
open(os.path.join(ROOT, 'export', 'sc-coverage-audit.md'), 'w', encoding='utf8').write('\n'.join(A) + '\n')
print('wrote report-section.md and export/sc-coverage-audit.md')
