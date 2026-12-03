# import-report.md
Generated 2026-12-03T19:53:52.824Z (dry run: no database access in this run; the live import of batch 2 is described in the last section).

## Summary
- Notes 54/54, maps 19/19
- Assets 189 files -> 187 unique media (2 duplicates collapsed)
- Orphan media (kept, referenced by nothing): 13

## Placement for Ayya to confirm
- map `long-case-rhc-pain` -> surgery/professorial-appointment/surge/lc/obstructive-jaundice: Placed under Obstructive jaundice per Bunny; gallstones/cholecystitis/pancreatitis/RHC pain are not strictly obstructive jaundice. Ayya to confirm.
- map `surgery-long-cases` -> surgery/professorial-appointment/surge/lc: No category given: overview map placed at the Long cases level. Ayya to confirm.
- note `acute-cholecystitis` -> surgery/professorial-appointment/surge/lc/obstructive-jaundice: Placed under Obstructive jaundice per Bunny; gallstones/cholecystitis/pancreatitis/RHC pain are not strictly obstructive jaundice. Ayya to confirm.
- note `gallstones` -> surgery/professorial-appointment/surge/lc/obstructive-jaundice: Placed under Obstructive jaundice per Bunny; gallstones/cholecystitis/pancreatitis/RHC pain are not strictly obstructive jaundice. Ayya to confirm.
- note `long-case-rhc-pain` -> surgery/professorial-appointment/surge/lc/obstructive-jaundice: Placed under Obstructive jaundice per Bunny; gallstones/cholecystitis/pancreatitis/RHC pain are not strictly obstructive jaundice. Ayya to confirm.
- note `pancreatitis` -> surgery/professorial-appointment/surge/lc/obstructive-jaundice: Placed under Obstructive jaundice per Bunny; gallstones/cholecystitis/pancreatitis/RHC pain are not strictly obstructive jaundice. Ayya to confirm.
- note `surgery-long-cases-quick-revision` -> surgery/professorial-appointment/surge/lc: No category given: overview note placed at the Long cases level. Ayya to confirm.

## Not placed (no mapping given)
- none

## Duplicate images (same sha256 -> one media row)
- 2c0cda9ed2ccc71cfbca17da7ed7bb12 = b34553cd88367d6c70b17033dcbefbf7  (ba2e358ac1e6…)
- 63a3e06deda0078892517c81bd347730 = f4ce3b3fcc3e10a1a83cc563fe3f42a8  (a7d4bef38968…)

## Orphan media (imported, unreferenced)
- 00bd43754780f0981449750c8ea4bea1  image/jpeg  40472 bytes
- 3f6bc0e8d8b687a9e5d59995ce742182  image/jpeg  97646 bytes
- 566c440d92a02ffc38824f4f3d7e41cf  image/jpeg  1181937 bytes
- 65d71bf4305700f0b41131440e420915  image/jpeg  11015 bytes
- 92edb186ccbb98eb3616bdd461ab5a64  image/jpeg  8489 bytes
- 948116b3cd611dcad2e95e825892ca99  image/jpeg  104401 bytes
- abb9748a52126be46cdcf8b627daa3f4  application/pdf  112844 bytes
- aed863243f1017965eb84ab6afc2801a  image/jpeg  26096 bytes
- d89bb58eeebe4f80806686b0710236ec  image/jpeg  121311 bytes
- e81732cb7e871e36a73f7d77862975a4  image/jpeg  55714 bytes
- e84ee8adcb7cd03d92c9e6c3d8e692e1  image/jpeg  221465 bytes
- f5d7be03ad69e37052ba1ab947a3544d  image/jpeg  43410 bytes
- f9f7618899729b6803932ad15fa243c0  image/jpeg  8510 bytes

## Credits to fix
- dermoid-cyst image 3: placeholder credit "Uploaded"
- h-pylori image 1: placeholder credit "Uploaded"
- ischemic-ulcer image 1: placeholder credit "Uploaded"
- lipoma image 3: placeholder credit "Uploaded"
- malignant-ulcer image 1: placeholder credit "Uploaded"
- neuropathic-ulcer image 1: placeholder credit "Uploaded"
- peripheral-arterial-disease image 1: no credit
- pr-bleeding image 1: no credit
- pr-bleeding image 2: no credit
- pr-bleeding image 3: no credit
- pr-bleeding image 4: no credit
- pr-bleeding image 5: no credit
- sebaceous-cyst image 1: placeholder credit "Uploaded"
- venous-ulcer image 1: placeholder credit "Uploaded"

## Videos kept as href type "video"
- external-fixators: "▶ Short-case video walkthrough" -> https://youtu.be/e1YB73IuTDc
- intercostal-tube: "▶ Short-case video walkthrough" -> https://youtu.be/sksE_rug2Es
- parotid-lump: "▶ Short-case video walkthrough" -> https://youtu.be/t1QC5j5HLkI
- post-mastectomy: "▶ Short-case video walkthrough" -> https://youtu.be/fx_P6xYm5so
- thyroid-examination: "▶ Short-case video walkthrough" -> https://youtu.be/1G-FbiD0Trw
- thyroid-examination: "▶ Short-case video walkthrough (2)" -> https://youtu.be/3bfGXmTcQDs
- varicose-veins: "▶ Short-case video walkthrough" -> https://youtu.be/lObyx4jdM2I

## Old "system" values (kept raw as system_tag)
- Long case: 6 notes
- GI: 11 notes
- Surgery: 33 notes
- Rheum: 1 notes
- Ortho: 3 notes
Note: "Long case" and "Surgery" are not body systems; the old field was inconsistent. Tags to be re-assigned by Ayya.

## Broken references / oddities
- none

## Short-case batch 2: Cases 12, 17, 18, 29, 30, 31, 32 + thyroid videos
Branch `content/sc-batch-12-17-18-29-32`. Live import run limited to this batch's slugs (`--only=`). Source: `SC_cases_12_17_18_29-32.pdf` (21 pages, located by header text; book printed page numbers used in captions and credits).
Backup taken BEFORE any change: `export/_backup_before_sc_batch2/` (categories, notes, maps, media, media_refs as JSON + counts.json). Restore = re-upsert those rows by slug / sha256.

### Before / after counts (live database)
| | before | after |
|---|---|---|
| Notes | 49 | 54 |
| Maps | 14 | 19 |
| Categories | 38 | 38 |
| Media files (unique sha256) | 123 | 187 |
| Image references | 114 | 178 |
|  - on notes | 107 | 171 |
|  - on maps | 7 | 7 |
| Orphan media | 13 | 13 |

- New notes: **5** (parotid-lump, pop-casts-lower-limb, pop-casts-upper-limb, submandibular-lump, intercostal-tube)
- Updated notes: **3** (external-fixators, post-mastectomy, thyroid-examination)
- Moved notes: **3** (ilizarov-fixator, linear-fixator, external-fixators): Instruments & procedures -> Short cases > Orthopaedics
- New maps: **5** (intercostal-tube, parotid-lump, pop-casts, post-mastectomy, submandibular-lump)
- Updated maps: **2** (thyroid-examination, external-fixators); moved maps: external-fixators
- New media rows: **64** (page renders and crops; sha256 de-duplicated). Orphans from this run: **0** (the 13 orphans already listed above pre-date this batch).
- Nothing deleted, nothing duplicated: note and map ids (slugs), aliases, links, images and credits of the moved external-fixator content are unchanged; original map node ids are unchanged (new branches are appended).

### Merged vs created
| Item | Action |
|---|---|
| `external-fixators` note (Case 31) | **MERGED** into the existing note: book Examination, Presentation and Q&A typed into those sections; existing Definition, Management (uses/indications), Classification and Complications (in Notes) kept untouched; source line on each book section; 11 book images appended after the existing photo; aliases extended |
| `external-fixators` map | **EXTENDED**: original 3 branches kept as they were (Classification, Uses / Indications, Complications); added Examination, Presentation, Q&A (linked to `linear-fixator` / `ilizarov-fixator` where relevant) and the video node; moved to SC > Orthopaedics |
| `linear-fixator`, `ilizarov-fixator` | **MOVED only** (category), still linked sub-notes |
| `post-mastectomy` note (Case 12) | **UPDATED, not created**: a Case 12 note already existed (4 figure images, condensed text, no map, not in the book-page set). Slug and the 4 images kept, aliases extended; text replaced by the faithful book text (it had abbreviated text and added "(CMF)", which is not in the book); title "Post mastectomy (late)" -> "Post mastectomy" |
| `post-mastectomy` map | **CREATED** |
| `thyroid-examination` (Case 08) note + map | **UPDATED**: both videos added (note "other" lines, 2nd map video node); first video node unchanged |
| `parotid-lump`, `submandibular-lump`, `pop-casts-upper-limb`, `pop-casts-lower-limb`, `intercostal-tube` | **CREATED** (notes) |
| `pop-casts` | **CREATED**: ONE shared map "POP casts" with two main branches (Case 29 Upper limb, Case 30 Lower limb), each with Examination / Presentation / Q&A; parotid-lump, submandibular-lump and intercostal-tube each have their own map |

**Case 11 (Mastectomy post-op)**: already exists as note `mastectomy-post-op` (2 images, no map, under SC > Breast). Not touched in this batch and no map created.
**Case 08 / 09**: both existed (Case 09 = `thyroidectomy-post-op` with its map). Neither supplied thyroid video matches Case 09, so nothing was attached to it.

### Videos (titles looked up via YouTube oEmbed on 2026-12-04; none unverified)
| Case | Title - channel | Stored URL | Attached to |
|---|---|---|---|
| Case 31 | "External fixation in orthopaedics - Indication \| Types \| Working principle \| Complications" - Medigac | https://youtu.be/e1YB73IuTDc | Case 31 External fixators |
| Case 32 | "IC tube surgery short case in 10 minutes" - Dinusha Kodikara | https://youtu.be/sksE_rug2Es | Case 32 Intercostal tube |
| Case 12 | "Post mastectomy management in 7 minutes - Surery short case" - Dinusha Kodikara | https://youtu.be/fx_P6xYm5so | Case 12 Post mastectomy |
| Case 17 | "How To Examine A Parotid Lump In 8 Minutes - Surgery Short Case" - Dinusha Kodikara | https://youtu.be/t1QC5j5HLkI | Case 17 Parotid lump (title is clearly about a parotid lump, so attached) |
| Case 08 | "Thyroid Examination - Short Case Guide - Dr. Priyantha Maduranga" - Incision - Surgical Companion | https://youtu.be/1G-FbiD0Trw | Case 08 Thyroid examination (already there; title unchanged, channel now verified) |
| Case 08 | "How to examine Thyroid Gland By Dr Dinusha Surgey short case" - Dinusha Kodikara | https://youtu.be/3bfGXmTcQDs | Case 08 Thyroid examination ("How to examine Thyroid Gland": matches examination, not post-op). The same link was sent twice; stored once |
Each video: map node "Short-case video walkthrough" (href video node, plays inline in the viewer) and a `Video: "title" - channel - URL` line in the note's Notes ("other") field. No videos for Cases 18, 29, 30 (none supplied; none invented). Tracking params: none were present in the supplied links.

### Spelling corrections in typed text (nothing else altered)
| Case | As printed | As typed |
|---|---|---|
| 12 | lymphoedma (x2: examination step 4, presentation) | lymphoedema |
| 12 | lymphnodes (x2) | lymph nodes |
| 12 | dugs | drugs |
| 12 | adjuant | adjuvant |
| 12 | Cyclophosphomide | Cyclophosphamide |
| 12 | 5-Flurouracil | 5-Fluorouracil |
| 12 | Radiatio proctitis | Radiation proctitis |
| 12 | Abdomins | Abdominis |
| 12 | Buttok | Buttock |
| 12 | Silicon Prosthesis | Silicone Prosthesis |
| 12 | Fig 12.1 caption: Lymphoedmea | Lymphoedema |
| 17 | Sabaseaus cyst | Sebaceous cyst |
| 17 | Frey’s / Warthin’s (curly apostrophes) | Frey's / Warthin's |
| 18 | Myelohyoid (x3) | Mylohyoid |
| 18 | frenulum lingulae | frenulum linguae |
| 18 | lymphnode (x3) | lymph node |
| 18 | sialedenitis | sialadenitis |
| 18 | dialatation | dilatation |
| 29 | immbolization | immobilization |
| 29 | Colle's / Colles’ (mixed spellings, incl. Fig 29.3 and 29.6 captions) | Colles' |
| 30 | (300) and 900 (degree sign lost in print) | 30° and 90° |
| 30 | planter flexion | plantar flexion |
| 30 | Achilis | Achilles |
| 30 | Austin Moor | Austin Moore |
| 31 | Llizarov / Llizravo (x4, incl. Fig 31.6 caption) | Ilizarov |
| 32 | heamothorax | haemothorax |
| 32 | thorocotomy | thoracotomy |

### Flagged for you (typed AS PRINTED, not changed)
- Case 17: Q3 lists Oncocytoma under malignant parotid tumours; it is usually classed as a benign neoplasm. Typed as printed.
- Case 29: Q9/Q10: the definitions of Monteggia and Galeazzi appear swapped relative to standard texts (Monteggia = proximal ulnar shaft fracture + radial head dislocation; Galeazzi = distal radial shaft fracture + distal radioulnar joint dislocation). Typed as printed.
- Case 29: Examination step 4 says the fracture is "in radius or ulnar" (ulna). Typed as printed.
- Case 30: Q2 Gustilo grading is given by skin-defect size only (IIIa/IIIb by ability to close primarily); standard texts grade by wound size plus soft-tissue damage/contamination. Typed as printed.
- Case 32: Q7 thoracotomy criteria (1000 ml initial, 1500 ml in first hour, 200 ml for four hours) differ from commonly quoted ATLS figures (1500 ml initial or 200 ml/h for 2-4 h). Typed as printed.
- Case 32: Figure label on book p. 90 reads "Fig 33.4 - IC tube placement"; by sequence it is Fig 32.4. Caption on the image says "Fig 32.4 (printed as Fig 33.4)".
- Case 31: Handwritten margin notes on pp. 86-88 (e.g. "Pin loosening", "NV bundle", "Fixator rings") are part of the page images only; they are NOT typed into the note text.
- No figure label was unreadable. Handwritten and highlighted annotations on the pages remain in the page images only.
- Not in the book text, so not added to aliases: for Case 12 "drain" and "axillary clearance" (they belong to Case 11).

### Placement check (live database)
- Every note and map of Cases 01-19 and 29-32 that exists sits under `Surgery > Professorial appointment > SURGE > Short cases > <folder>`; none is under Long cases, Topic, Instruments & procedures or uncategorised.
- Not in Short cases (all legitimately elsewhere): 30 long-case notes/maps; `endoscopic-procedures` (Instruments & procedures, a procedure topic, left for you to decide).
- In Short cases but not in the book contents list: ischemic-ulcer (Ulcers), ilizarov-fixator (Orthopaedics), linear-fixator (Orthopaedics), malignant-ulcer (Ulcers), neuropathic-ulcer (Ulcers), venous-ulcer (Ulcers), lumbar-hernia (Hernia) (left in place, listed for you).
- Fixed: `external-fixators`, `linear-fixator`, `ilizarov-fixator` (note + map) moved out of Instruments & procedures.

### Coverage audit against the book contents (Cases 01-32)
| Case | Name | Note id | Map id | Category path (under SC) | Images (note / map) | Video | Status |
|---|---|---|---|---|---|---|---|
| 01 | Lump | examination-of-a-lump | lumps | SC > Lumps | 0 / 0 | N | present |
| 02 | Lipoma | lipoma | lumps | SC > Lumps | 3 / 0 | Y | present |
| 03 | Sebaceous cyst | sebaceous-cyst | lumps | SC > Lumps | 1 / 0 | Y | present |
| 04 | Dermoid | dermoid-cyst | lumps | SC > Lumps | 3 / 0 | N | present |
| 05 | Ganglion | ganglion | lumps | SC > Lumps | 4 / 0 | N | present |
| 06 | Ulcer | examination-of-an-ulcer | ulcers | SC > Ulcers | 0 / 0 | N | present |
| 07 | Melanoma | malignant-melanoma | ulcers | SC > Ulcers | 3 / 0 | N | present |
| 08 | Thyroid | thyroid-examination | thyroid-examination | SC > Thyroid | 19 / 0 | Y | present |
| 09 | Thyroidectomy post-op | thyroidectomy-post-op | thyroidectomy-post-op | SC > Thyroid | 8 / 0 | N | present |
| 10 | Breast | breast-examination | - | SC > Breast | 20 / 0 | N | present |
| 11 | Mastectomy post-op | mastectomy-post-op | - | SC > Breast | 2 / 0 | N | present |
| 12 | Post mastectomy | post-mastectomy | post-mastectomy | SC > Breast | 14 / 0 | Y | present |
| 13 | Gynaecomastia | gynaecomastia | - | SC > Breast | 3 / 0 | N | present |
| 14 | Inguinal hernia | inguinal-hernia | - | SC > Hernia | 2 / 0 | N | present |
| 15 | Femoral hernia | femoral-hernia | - | SC > Hernia | 2 / 0 | N | present |
| 16 | Paraumbilical hernia | paraumbilical-hernia | - | SC > Hernia | 7 / 0 | N | present |
| 17 | Parotid | parotid-lump | parotid-lump | SC > Head & Neck | 6 / 0 | Y | present |
| 18 | Submandibular | submandibular-lump | submandibular-lump | SC > Head & Neck | 6 / 0 | N | present |
| 19 | Varicose veins | varicose-veins | varicose-veins | SC > UL & LL | 4 / 0 | Y | present |
| 20 | Scrotal lumps | - | - | - | 0 / 0 | N | missing |
| 21 | Carpal tunnel | - | - | - | 0 / 0 | N | missing |
| 22 | Radial nerve palsy | - | - | - | 0 / 0 | N | missing |
| 23 | Ulnar nerve palsy | - | - | - | 0 / 0 | N | missing |
| 24 | Trigger finger | - | - | - | 0 / 0 | N | missing |
| 25 | Baker's cyst | - | - | - | 0 / 0 | N | missing |
| 26 | Amputated stump | - | - | - | 0 / 0 | N | missing |
| 27 | Cellulitis | - | - | - | 0 / 0 | N | missing |
| 28 | Stomas | - | - | - | 0 / 0 | N | missing |
| 29 | POP upper | pop-casts-upper-limb | pop-casts | SC > Orthopaedics | 12 / 0 | N | present |
| 30 | POP lower | pop-casts-lower-limb | pop-casts | SC > Orthopaedics | 10 / 0 | N | present |
| 31 | External fixators | external-fixators | external-fixators | SC > Orthopaedics | 12 / 0 | Y | present |
| 32 | Intercostal tube | intercostal-tube | intercostal-tube | SC > Thorax | 9 / 0 | Y | present |

Missing (NOT created, to be ordered by you): 20 Scrotal lumps, 21 Carpal tunnel, 22 Radial nerve palsy, 23 Ulnar nerve palsy, 24 Trigger finger, 25 Baker's cyst, 26 Amputated stump, 27 Cellulitis, 28 Stomas. Cases 10, 11, 13-16 have a note but no map yet.

### Acceptance checks (real `search_all`, the function the search box calls)
- "Ilizarov": notes ilizarov-fixator, external-fixators; 5 map node(s) (external-fixators)
- "POP slab": notes pop-casts-lower-limb, pop-casts-upper-limb; 2 map node(s) (pop-casts)
- "intercostal": notes intercostal-tube; 1 map node(s) (intercostal-tube)
- "chest drain": notes intercostal-tube; 2 map node(s) (intercostal-tube)
- "parotid": notes parotid-lump, submandibular-lump, gynaecomastia; 8 map node(s) (parotid-lump, submandibular-lump)
- "submandibular": notes submandibular-lump; 10 map node(s) (submandibular-lump)
- "post mastectomy": notes post-mastectomy, mastectomy-post-op; 1 map node(s) (post-mastectomy)
- "goitre": notes thyroid-examination; 1 map node(s) (thyroid-examination)
- Browser run against the live data (Chrome, local app): every card gallery image loads and opens full size (book pages 1695 px wide); all 6 video nodes open the YouTube embed inline: **PASS**. Screenshots: `shots-sc-batch2/` (card-*.png, map-*.png, map-*-video.png).
- Console only shows an existing React dev warning ("Each child in a list should have a unique key", RecallSections); not touched (no UI changes in this task).

### Re-running
```
python scripts/import/sc-batch2/crops.py SC_cases_12_17_18_29-32.pdf   # renders export/_sc_pages2/
python scripts/import/sc-batch2/build_export.py                           # notes, maps, assets (idempotent)
node --env-file=.env.local scripts/backup.mjs <label>                     # JSON backup first
node --env-file=.env.local scripts/import/import.mjs --only=<slugs>        # live import
node --env-file=.env.local scripts/import/sc-batch2/verify.mjs && python scripts/import/sc-batch2/report.py
```
