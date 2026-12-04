## Short-case batch 3: Cases 20-28 (scrotal lumps, carpal tunnel, radial / ulnar nerve palsy, trigger finger, Baker's cyst, amputated stump, cellulitis, stomas)
Branch `content/sc-batch-20-28`. Source: `SC book.pdf` (106 pages; Cases 20-28 are printed pages 53-77, located by header text; the printed page number equals the PDF page number). Live import limited to this batch's slugs (`--only=`).
Backup taken BEFORE any change: `export/_backup_before_sc_batch3/` (categories, notes, maps, media, media_refs as JSON + counts.json). Restore = re-upsert those rows by slug / sha256.

### Before / after counts (live database)
| | before | after |
|---|---|---|
| Notes | 54 | 63 |
| Maps | 19 | 28 |
| Categories | 38 | 38 |
| Media files (unique sha256) | 187 | 267 |
| Image references | 178 | 258 |
|  - on notes | 171 | 251 |
|  - on maps | 7 | 7 |
| Orphan media | 13 | 13 |

- New notes: **9** (amputated-stump, bakers-cyst, carpal-tunnel-syndrome, cellulitis, radial-nerve-palsy, scrotal-lumps, stomas, trigger-finger, ulnar-nerve-palsy)
- Updated notes: **0**; moved notes: **0**. New maps: **9** (amputated-stump, bakers-cyst, carpal-tunnel-syndrome, cellulitis, radial-nerve-palsy, scrotal-lumps, stomas, trigger-finger, ulnar-nerve-palsy); updated maps: **0**; moved maps: **0**.
- New media rows: **80** (page renders and crops; sha256 de-duplicated). Orphans from this run: **0** (the 13 orphans already listed above pre-date these batches).
- Nothing existing was changed, moved or deleted: all nine notes and nine maps are new (none of Cases 20-28 existed before, so nothing was merged).

### Placement (created, all under Surgery > Professorial appointment > SURGE > Short cases)
| Case | Note / map id | Folder |
|---|---|---|
| 20 Scrotal lumps | `scrotal-lumps` / `scrotal-lumps` | SC > Scrotal lumps |
| 21 Carpal tunnel | `carpal-tunnel-syndrome` / `carpal-tunnel-syndrome` | SC > Nerve palsies |
| 22 Radial nerve palsy | `radial-nerve-palsy` / `radial-nerve-palsy` | SC > Nerve palsies |
| 23 Ulnar nerve palsy | `ulnar-nerve-palsy` / `ulnar-nerve-palsy` | SC > Nerve palsies |
| 24 Trigger finger | `trigger-finger` / `trigger-finger` | SC > UL & LL |
| 25 Baker's cyst | `bakers-cyst` / `bakers-cyst` | SC > UL & LL |
| 26 Amputated stump | `amputated-stump` / `amputated-stump` | SC > UL & LL |
| 27 Cellulitis | `cellulitis` / `cellulitis` | SC > UL & LL |
| 28 Stomas | `stomas` / `stomas` | SC > Stomas |
Folders used already existed (Scrotal lumps, Nerve palsies, UL & LL, Stomas). Trigger finger, Baker's cyst, amputated stump and cellulitis went to "UL & LL" (the existing upper / lower limb folder, where Varicose veins sits); the three nerve palsies and carpal tunnel to "Nerve palsies". No category was created (no schema change).
Each map is colour-coded like the other short-case maps (Examination teal, Presentation blue, Q&A purple), with stable deterministic node ids, and every branch is linked to its note; a few leaves also link to related notes (inguinal hernia, peripheral arterial disease, ischaemic ulcer).

### Videos
No video was supplied for Cases 20-28 and none was invented; each note's "other" field says "No video supplied for this case."

### Spelling corrections in typed text (nothing else altered)
| Case | As printed | As typed |
|---|---|---|
| 20 | coexsisting (x3), vericocele / vericocle | coexisting, varicocele |
| 20 | Fig 20.2 caption: Transillumiation | Transillumination |
| 21 | Shawn neck deformity | Swan neck deformity |
| 21 | Boutnier's deformity | Boutonniere's deformity |
| 21 | Hypothyrodism | Hypothyroidism |
| 21 | Name one investigationto confirm | Name one investigation to confirm |
| 22 | metacarphalangeal | metacarpophalangeal |
| 22 | 1stinterdigital | 1st interdigital |
| 22 | Lubricals | Lumbricals |
| 23 | Dosrsal | Dorsal |
| 23 | depigemented | depigmented |
| 23 | Forment's | Froment's |
| 23 | epicodyle | epicondyle |
| 23 | Tardae Ulna nerve palsy | Tardy ulnar nerve palsy |
| 23 | Fig 23.3 caption: neve | nerve |
| 24 | tenosinovitis (x3) | tenosynovitis |
| 25 | trasilluminant | transilluminant |
| 25 | boundries | boundaries |
| 25 | Gastrcnemius / Gastracnemius | Gastrocnemius |
| 25 | Semimembranoses | Semimembranosus |
| 25 | Sabeceous | Sebaceous |
| 25 | articulate surfaces | articular surfaces |
| 26 | nicotin (x3) | nicotine |
| 26 | Aneurism | Aneurysm |
| 26 | Beurger's / Berger's disease | Buerger's |
| 26 | amupatations | amputations |
| 26 | Bleow knee | Below knee |
| 26 | celluilitis | cellulitis |
| 26 | Osteomelitis | Osteomyelitis |
| 26 | Paralyisis | Paralysis |
| 26 | Intermitant | Intermittent |
| 26 | Thomboangitis / Thromboangitis | Thromboangiitis |
| 26 | aetological | aetiological |
| 26 | Sympathetectomy | Sympathectomy |
| 26 | comorbiditiesassociated | comorbidities associated |
| 26 | Fig 26.4 caption: ressection | resection |
| 27 | cellulites | cellulitis |
| 27 | lymphnodes | lymph nodes |
| 27 | lymphoedma | lymphoedema |
| 27 | aeitiological | aetiological |
| 27 | oedma | oedema |
| 27 | pyogens | pyogenes |
| 27 | evidenceof | evidence of |
| 27 | antibiotic resistant has been reported | antibiotic resistance has been reported |
| 27 | Paniculitis | Panniculitis |
| 27 | Fascitis | Fasciitis |
| 27 | nessasary | necessary |
| 27 | Immunodeficinecy | Immunodeficiency |
| 28 | Illiac | Iliac |
| 28 | laparatomy | laparotomy |
| 28 | pervious Hartman's procedure | previous Hartman's procedure |
| 28 | Ceacostomy | Caecostomy |
| 28 | proceure | procedure |
| 28 | anastamosis | anastomosis |
| 28 | Parastormal | Parastomal |
| 28 | Fig 28.6 caption: seperation | separation |

### Flagged for you (typed AS PRINTED, not changed)
- Case 20: Handwritten and highlighted annotations on pp. 53-54 (e.g. "spermatic cord", "cross fluctuation", "transillumination") are in the page images only; not typed.
- Case 21: The figure label "Fig 21.1" is printed twice on p. 57 (wasting of thenar eminence and severe wasting of bilateral thenar muscles); the second is presumably Fig 21.2. Typed as printed.
- Case 21: Q2 lists "Scaphoid and Trapezius" as the lateral boundary (the bone is the trapezium) and Q3 lists the tendon of Flexor Carpi Ulnaris in the carpal tunnel (it does not run in it; Flexor Carpi Radialis runs in its own sheath). Typed as printed.
- Case 22: Q6 recommends "Immediate nerve suturing and tendon transfer" for radial nerve palsy; most closed injuries are neurapraxias managed by observation and splinting, with suturing for lacerations and tendon transfer later. Typed as printed.
- Case 22: Q5 gives "Compression at axilla - Crutch palsy (Saturday night Palsy)"; Saturday night palsy is compression of the radial nerve in the arm, not the axilla. Typed as printed.
- Case 25: Examination step 1 places the cyst "below the joint line"; Q5 lists "above the joint line, towards the medial side" as the features of the popliteal (semimembranosus bursa) cyst. Typed as printed.
- Case 26: Q12 expands ABPI as "Ankle Brachial Pulse Index"; the usual term is Ankle Brachial Pressure Index. Typed as printed.
- Case 27: Examination step 4a refers to the "QHT chart" (probably BHT = bed head ticket). Typed as printed.
- Case 28: The model presentation (p. 75) describes an end colostomy at the Right Iliac Fossa, while Q4 (p. 77) says a colostomy is usually in the LIF and an ileostomy in the RIF. Typed as printed.
- Case 28: Fig 28.1 (p. 75) is labelled "End ileostomy" although the model presentation describes an end colostomy. Typed as printed.
- Case 28: Heavy handwritten annotations on pp. 75-77 (stoma types, Hartmann's, "B N S", etc.) are in the page images only; not typed.
- No figure label was unreadable. Cases 22 (apart from the flag above), 23 and 24 contain no doubtful clinical statements that needed flagging.

### Placement check (live database)
- Every note and map of Cases 01-32 sits under `Surgery > Professorial appointment > SURGE > Short cases > <folder>`; none is under Long cases, Topic, Instruments & procedures or uncategorised.
- Not in Short cases (all legitimately elsewhere): 30 long-case notes/maps; `endoscopic-procedures` (Instruments & procedures, a procedure topic, left for you to decide).
- In Short cases but not in the book contents list: ischemic-ulcer (Ulcers), ilizarov-fixator (Orthopaedics), linear-fixator (Orthopaedics), malignant-ulcer (Ulcers), neuropathic-ulcer (Ulcers), venous-ulcer (Ulcers), lumbar-hernia (Hernia) (left in place, listed for you).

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
| 20 | Scrotal lumps | scrotal-lumps | scrotal-lumps | SC > Scrotal lumps | 9 / 0 | N | present |
| 21 | Carpal tunnel | carpal-tunnel-syndrome | carpal-tunnel-syndrome | SC > Nerve palsies | 9 / 0 | N | present |
| 22 | Radial nerve palsy | radial-nerve-palsy | radial-nerve-palsy | SC > Nerve palsies | 7 / 0 | N | present |
| 23 | Ulnar nerve palsy | ulnar-nerve-palsy | ulnar-nerve-palsy | SC > Nerve palsies | 9 / 0 | N | present |
| 24 | Trigger finger | trigger-finger | trigger-finger | SC > UL & LL | 7 / 0 | N | present |
| 25 | Baker's cyst | bakers-cyst | bakers-cyst | SC > UL & LL | 6 / 0 | N | present |
| 26 | Amputated stump | amputated-stump | amputated-stump | SC > UL & LL | 12 / 0 | N | present |
| 27 | Cellulitis | cellulitis | cellulitis | SC > UL & LL | 9 / 0 | N | present |
| 28 | Stomas | stomas | stomas | SC > Stomas | 12 / 0 | N | present |
| 29 | POP upper | pop-casts-upper-limb | pop-casts | SC > Orthopaedics | 12 / 0 | N | present |
| 30 | POP lower | pop-casts-lower-limb | pop-casts | SC > Orthopaedics | 10 / 0 | N | present |
| 31 | External fixators | external-fixators | external-fixators | SC > Orthopaedics | 12 / 0 | Y | present |
| 32 | Intercostal tube | intercostal-tube | intercostal-tube | SC > Thorax | 9 / 0 | Y | present |

Missing: none - all 32 book cases now exist. Cases without a map yet: 10, 11, 13, 14, 15, 16 (notes exist; maps not created in this run).

### Acceptance checks (real `search_all`, the function the search box calls)
- "hydrocele": notes scrotal-lumps; 6 map node(s) (scrotal-lumps)
- "scrotal": notes scrotal-lumps, inguinal-hernia; 3 map node(s) (scrotal-lumps)
- "carpal tunnel": notes carpal-tunnel-syndrome, pop-casts-upper-limb, ganglion; 3 map node(s) (carpal-tunnel-syndrome)
- "wrist drop": notes radial-nerve-palsy; 2 map node(s) (radial-nerve-palsy)
- "claw hand": notes ulnar-nerve-palsy; 2 map node(s) (ulnar-nerve-palsy)
- "trigger finger": notes trigger-finger; 1 map node(s) (trigger-finger)
- "Baker's cyst": notes bakers-cyst; 6 map node(s) (bakers-cyst)
- "amputation": notes amputated-stump, peripheral-arterial-disease, cellulitis; 8 map node(s) (amputated-stump, cellulitis, peripheral-arterial-disease)
- "gangrene": notes amputated-stump, peripheral-arterial-disease, surgery-long-cases-quick-revision, cellulitis, acute-cholecystitis; 9 map node(s) (amputated-stump, peripheral-arterial-disease, surgery-long-cases)
- "cellulitis": notes cellulitis, amputated-stump; 5 map node(s) (amputated-stump, cellulitis)
- "colostomy": notes stomas; 8 map node(s) (stomas)
- "ileostomy": notes stomas; 2 map node(s) (stomas)
- "Ilizarov": notes ilizarov-fixator, external-fixators; 5 map node(s) (external-fixators)
- "parotid": notes parotid-lump, submandibular-lump, gynaecomastia; 8 map node(s) (parotid-lump, submandibular-lump)
- Browser run against the live data (Chrome, local app): every card gallery image loads and opens full size (book pages 1695 px wide or more) on all 9 cards: **PASS**. Screenshots: `shots-sc-batch3/` (card-*.png, map-*.png).
- Console: only: Each child in a list should have a unique "key" prop.%s%s See https://react.dev/link/warni.

### Re-running
```
python scripts/import/sc-batch3/crops.py "SC book.pdf"                    # renders export/_sc_pages3/
python scripts/import/sc-batch3/build_export.py                           # notes, maps, assets (idempotent)
node --env-file=.env.local scripts/backup.mjs <label>                     # JSON backup first
node --env-file=.env.local scripts/import/import.mjs --only=<slugs>        # live import
node --env-file=.env.local scripts/import/sc-batch3/verify.mjs && python scripts/import/sc-batch3/report.py
```
