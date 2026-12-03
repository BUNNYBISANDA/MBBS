"""Re-runnable builder for the short-case batch: Cases 12, 17, 18, 29, 30, 31, 32 + thyroid videos.
  python scripts/import/sc-batch2/crops.py      <SC_cases_12_17_18_29-32.pdf>     # renders export/_sc_pages2/
  python scripts/import/sc-batch2/build_export.py                                   # writes export/notes, maps, assets
Idempotent: new notes/maps are regenerated; edits to EXISTING notes/maps (external-fixators, post-mastectomy,
thyroid-examination) first strip what this script added on an earlier run, then re-add it, so nothing is duplicated."""
import json, hashlib, shutil, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from content import *

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
EXP = os.path.join(ROOT, 'export'); PG = os.path.join(EXP, '_sc_pages2')
TEAL, BLUE, PURPLE, ORANGE, PINK, VID, RED = '#0b7a75', '#2563c9', '#7a3fd1', '#d4570f', '#be2f5d', '#147a8a', '#c0392b'
BATCH_MARK = 'sc-batch2'


def rd(p): return json.load(open(os.path.join(EXP, p), encoding='utf8'))
def w(p, d): json.dump(d, open(os.path.join(EXP, p), 'w', encoding='utf8'), ensure_ascii=False, indent=2, sort_keys=True)


def asset(path):
    b = open(path, 'rb').read(); i = hashlib.md5(b).hexdigest()
    shutil.copyfile(path, os.path.join(EXP, 'assets', f'{i}.jpg')); return i


def credit(case, page): return f'{BOOK}, Case {case:02d}, p. {page}'


def img(file, cap, case, page):
    assert os.path.exists(os.path.join(PG, file)), file
    return {'id': asset(os.path.join(PG, file)), 'caption': cap, 'credit': credit(case, page)}


def pic(case, page, part, what):
    """crop (part given) or full page (part None); caption follows 'Book page 80 - Case 29, Q&A 3-10'."""
    if part: return img(f'bk{page}_{part}.jpg', f'Book page {page} - Case {case}, {what}', case, page)
    return img(f'bk{page}.jpg', f'Book page {page} (full) - Case {case}, {what}', case, page)


def L(label, note=None, **k): return {'label': label, **({'note': note} if note else {}), **k}
def G(label, color, kids, sub=None, link=None, **k):
    d = {'color': color, 'label': label, 'children': kids, **k}
    if sub: d['sub'] = sub
    if link: d['link'] = link
    return d
def video(key, color=VID, label='▶ Short-case video walkthrough'):
    i, t, c = VIDEOS[key]; return {'color': color, 'label': label, 'note': f'tap to watch — {c}', 'href': vurl(key)}


def other_block(case, pp, key=None, pages=None):
    s = ''
    if key: s += vline(key) + '\n\n'
    s += src(case, pp) + f'\nThe original annotated book pages are attached as images (full pages {pages} plus section and figure crops) - tap any to view full size.'
    return s


def note(title, aliases, definition, exam, pres, qa, other, images):
    return {'title': title, 'system': 'Surgery', 'aliases': aliases, 'definition': definition,
            'examination': exam, 'presentation': pres, 'qa': qa, 'other': other, 'images': images}

built = {'notes_new': [], 'notes_updated': [], 'maps_new': [], 'maps_updated': []}
ALL_BOOK_CREDIT = BOOK + ', Case'

# ------------------------------------------------------------------ CASE 12 (update existing post-mastectomy)
pm = rd('notes/post-mastectomy.json')
pm_keep_imgs = [i for i in pm['images'] if not i.get('credit', '').startswith(ALL_BOOK_CREDIT)]     # the 4 earlier figure images stay
pm['images'] = pm_keep_imgs + [
    pic(12, 33, 'exam', 'Examination'),
    pic(12, 33, 'figs', 'Fig 12.1 Lymphoedema of ipsilateral upper limb after mastectomy and Fig 12.2 Winged scapula (due to damage of long thoracic nerve)'),
    pic(12, 34, 'pres', 'Presentation'),
    pic(12, 34, 'qa', 'Q&A 1-5 (scar, lymphoedema, chemotherapy drugs and side effects, radiotherapy side effects)'),
    pic(12, 35, 'qa', 'Q&A 6 (breast reconstruction)'),
    pic(12, 35, 'fig3', 'Fig 12.3 Keloid formation'),
    pic(12, 35, 'fig4', 'Fig 12.4 Hypertrophic scar'),
    pic(12, 33, None, 'Examination, Figs 12.1 and 12.2'),
    pic(12, 34, None, 'Presentation, Q&A 1-5'),
    pic(12, 35, None, 'Q&A 6, Figs 12.3 and 12.4'),
]
pm['title'] = 'Post mastectomy'
pm['aliases'] = ', '.join(dict.fromkeys([a.strip() for a in pm['aliases'].split(',')] +
    ['post-mastectomy', 'mastectomy', 'winged scapula', 'breast reconstruction', 'adjuvant chemotherapy', 'TRAM flap', 'Virchow\'s node']))
pm['definition'] = 'Case 12 · Post mastectomy (late) short case - a patient who had a mastectomy some time ago; differs from the post-operative patient of Case 11. Typed from Surgery Cases Made Easy, book pp. 33-35; the original annotated pages are attached as images.'
pm['examination'], pm['presentation'], pm['qa'] = EXAM12, PRES12, QA12
pm['other'] = other_block(12, '33-35', 'post-mx', '33-35')
pm['updatedAt'] = '2026-12-04T00:00:00Z'
w('notes/post-mastectomy.json', pm); built['notes_updated'].append('post-mastectomy')

# ------------------------------------------------------------------ CASE 17 / 18 (new)
w('notes/parotid-lump.json', note('Parotid lump',
    "parotid lump, parotid tumour, parotid tumor, parotid swelling, pleomorphic adenoma, Warthin's tumour, adenolymphoma, parotidectomy, facial nerve, Frey's syndrome, salivary fistula, sialolithiasis, sialadenitis, Case 17",
    'Case 17 · Parotid lump short case - examination, model presentation and 7 viva Q&As, typed from Surgery Cases Made Easy (book pp. 46-47). The original annotated pages are attached as images.',
    EXAM17, PRES17, QA17, other_block(17, '46-47', 'parotid', '46-47'),
    [pic(17, 46, 'exam', 'Examination'), pic(17, 46, 'pres', 'Presentation'), pic(17, 46, 'fig', 'Fig 17.1 Parotid tumour'),
     pic(17, 47, 'qa', 'Q&A 1-7 (differentials, benign and malignant tumours, epidemiology, malignant features, operation, complications)'),
     pic(17, 46, None, 'Examination, Presentation, Fig 17.1'), pic(17, 47, None, 'Q&A 1-7')]))
w('notes/submandibular-lump.json', note('Submandibular lump',
    'submandibular lump, submandibular tumour, submandibular tumor, submandibular swelling, submandibular gland, sialectasis, sialadenectomy, submandibular calculi, lingual colic, sialogram, mylohyoid, Case 18',
    'Case 18 · Submandibular lump short case - examination, model presentation and 10 viva Q&As, typed from Surgery Cases Made Easy (book pp. 48-49). The original annotated pages are attached as images.',
    EXAM18, PRES18, QA18, other_block(18, '48-49', None, '48-49') + '\nNo video supplied for this case.',
    [pic(18, 48, 'exam', 'Examination'), pic(18, 48, 'pres', 'Presentation'), pic(18, 48, 'fig', 'Fig 18.1 Submandibular tumour'),
     pic(18, 49, 'qa', 'Q&A 1-10 (differentials, sialectasis, calculi, investigations, treatment, nerves at risk)'),
     pic(18, 48, None, 'Examination, Presentation, Fig 18.1'), pic(18, 49, None, 'Q&A 1-10')]))
built['notes_new'] += ['parotid-lump', 'submandibular-lump']

# ------------------------------------------------------------------ CASE 29 / 30 (new)
POP_AL = 'POP, plaster of Paris, cast, slab, backslab, POP slab, '
w('notes/pop-casts-upper-limb.json', note('POP casts - upper limb',
    POP_AL + "upper limb POP, upper limb cast, Colles' POP, Colles' fracture, Smith's fracture, scaphoid POP, scaphoid fracture, above elbow POP, below elbow POP, U slab, compartment syndrome, Monteggia, Galeazzi, Case 29",
    'Case 29 · POP casts, upper limb short case - examination, model presentation and 15 viva Q&As, typed from Surgery Cases Made Easy (book pp. 78-81). The original annotated pages are attached as images.',
    EXAM29, PRES29, QA29, other_block(29, '78-81', None, '78-81') + '\nNo video supplied for this case.',
    [pic(29, 78, 'exam', 'Examination'), pic(29, 78, 'fig', 'Fig 29.1 Plaster of Paris (POP)'), pic(29, 78, 'pres', 'Presentation'),
     pic(29, 79, 'figs', 'Fig 29.2 Above elbow POP cast, Fig 29.3 Colles\' POP cast, Fig 29.4 Scaphoid POP cast, Fig 29.5 U slab for humeral shaft fracture'),
     pic(29, 79, 'qa', 'Q&A 1-2 (Colles\' fracture, Smith\'s fracture)'), pic(29, 80, 'qa', 'Q&A 3-10'), pic(29, 81, 'qa', 'Q&A 11-15'),
     pic(29, 81, 'fig', 'Fig 29.6 Colles\' fracture X-ray'),
     pic(29, 78, None, 'Examination, Presentation, Fig 29.1'), pic(29, 79, None, 'Figs 29.2-29.5, Q&A 1-2'),
     pic(29, 80, None, 'Q&A 3-10'), pic(29, 81, None, 'Q&A 11-15, Fig 29.6')]))
w('notes/pop-casts-lower-limb.json', note('POP casts - lower limb',
    POP_AL + "lower limb POP, lower limb cast, above knee POP, POP cylinder, POP boot, non rotator boot, open tibial fracture, Gustilo, patella fracture, neck of femur fracture, Weber classification, Case 30",
    'Case 30 · POP casts, lower limb short case - examination, model presentation and 10 viva Q&As, typed from Surgery Cases Made Easy (book pp. 82-85). The original annotated pages are attached as images.',
    EXAM30, PRES30, QA30, other_block(30, '82-85', None, '82-85') + '\nNo video supplied for this case.',
    [pic(30, 82, 'exam', 'Examination'), pic(30, 83, 'fig1', 'Fig 30.1 POP casts of fractures of lower limb'), pic(30, 83, 'pres', 'Presentation'),
     pic(30, 83, 'fig2', 'Fig 30.2 POP boot'), pic(30, 84, 'qa', 'Q&A 1-6'), pic(30, 85, 'qa', 'Q&A 7-10'),
     pic(30, 82, None, 'Examination'), pic(30, 83, None, 'Fig 30.1, Presentation, Fig 30.2'),
     pic(30, 84, None, 'Q&A 1-6'), pic(30, 85, None, 'Q&A 7-10')]))
built['notes_new'] += ['pop-casts-upper-limb', 'pop-casts-lower-limb']

# ------------------------------------------------------------------ CASE 32 (new)
w('notes/intercostal-tube.json', note('Intercostal tube',
    'intercostal tube, IC tube, ICD, chest drain, chest tube, intercostal drain, underwater seal drain, safe triangle, haemothorax, pneumothorax, empyema, thoracotomy, Case 32',
    'Case 32 · Intercostal (IC) tube short case - examination, model presentation and 8 viva Q&As, typed from Surgery Cases Made Easy (book pp. 89-91). The original annotated pages are attached as images.',
    EXAM32, PRES32, QA32, other_block(32, '89-91', 'ic-tube', '89-91'),
    [pic(32, 89, 'exam', 'Examination'), pic(32, 89, 'figs', 'Fig 32.1 Intercostal (IC) tube and Fig 32.2 Underwater sealed chest drain'), pic(32, 89, 'pres', 'Presentation'),
     pic(32, 90, 'figs', 'Fig 32.3 Safe triangle of IC tube insertion, Fig 32.4 IC tube placement (printed as "Fig 33.4"), Fig 32.5 IC tube connected to the drain, Fig 32.6 IC tube in situ in chest X-ray'),
     pic(32, 90, 'qa', 'Q&A 1-2 (indications, contraindications)'), pic(32, 91, 'qa', 'Q&A 3-8 (site, procedure, after care, fluid swing, thoracotomy, removal)'),
     pic(32, 89, None, 'Examination, Figs 32.1-32.2, Presentation'), pic(32, 90, None, 'Figs 32.3-32.6, Q&A 1-2'), pic(32, 91, None, 'Q&A 3-8')]))
built['notes_new'].append('intercostal-tube')

# ------------------------------------------------------------------ CASE 31 (MERGE into external-fixators)
ef = rd('notes/external-fixators.json')
CASE31_CAPTION_PREFIX = f'{BOOK}, Case 31'
ef['images'] = [i for i in ef['images'] if not i.get('credit', '').startswith(CASE31_CAPTION_PREFIX)] + [
    pic(31, 86, 'exam', 'Examination'), pic(31, 86, 'fig', 'Fig 31.1 Types of external fixator systems'), pic(31, 86, 'pres', 'Presentation'),
    pic(31, 87, 'figs', 'Fig 31.2 Open fracture tibia, Fig 31.3 External fixator for a compound fracture tibia, Fig 31.4 Skin grafted wound with EF, Fig 31.5 X-ray view of an external fixator'),
    pic(31, 87, 'qa', 'Q&A 1-2 (types of EF, unilateral frame)'), pic(31, 88, 'qa', 'Q&A 3-8 (Ilizarov frame, internal fixators, indications, advantages, complications)'),
    pic(31, 88, 'fig1', 'Fig 31.6 Ilizarov type external fixator (printed "Llizravo")'), pic(31, 88, 'fig2', 'Fig 31.7 External fixator for a femoral fracture'),
    pic(31, 86, None, 'Examination, Fig 31.1, Presentation'), pic(31, 87, None, 'Figs 31.2-31.5, Q&A 1-2'), pic(31, 88, None, 'Q&A 3-8, Figs 31.6-31.7'),
]
ef['aliases'] = ', '.join(dict.fromkeys([a.strip() for a in ef['aliases'].split(',')] +
    ['EF', 'unilateral frame', 'cylindrical frame', 'half pins', 'transfixation wires', 'internal fixators', 'case 31']))
ef['examination'] = EXAM31 + '\n\n' + src(31, '86')
ef['presentation'] = PRES31 + '\n\n' + src(31, '86')
ef['qa'] = QA31 + '\n\n' + src(31, '87-88')
MARK = '\n\n--- Case 31 (Surgery Cases Made Easy) ---\n'
base_other = ef['other'].split(MARK)[0]
ef['other'] = base_other + MARK + vline('ext-fix') + '\n\n' + src(31, '86-88') + \
    '\nThe original annotated book pages are attached as images (full pages 86-88 plus section and figure crops) - tap any to view full size.\nThe examination, presentation and Q&A above are typed from the book; Classification, Uses/Indications (Management) and Complications are the existing notes and are kept unchanged.'
ef['updatedAt'] = '2026-12-04T00:00:00Z'
w('notes/external-fixators.json', ef); built['notes_updated'].append('external-fixators')

# ------------------------------------------------------------------ THYROID videos (Case 08)
th = rd('notes/thyroid-examination.json')
head, sep, tail = th['other'].partition('\n\nSource:')
th['other'] = vline('thy-1') + '\n' + vline('thy-2') + sep + tail
w('notes/thyroid-examination.json', th); built['notes_updated'].append('thyroid-examination')

# ================================================================== MAPS
def mp(title, subtitle, legend, order, root_label, root_link, kids, eyebrow='Short case'):
    root = {'eyebrow': eyebrow, 'label': root_label, 'children': kids}
    if root_link: root['link'] = root_link
    return {'title': title, 'subtitle': subtitle, 'legend': legend, 'order': order, 'system': 'Surgery', 'tree': root}

# ---- Case 12
w('maps/post-mastectomy.json', mp('Short case: Post mastectomy', 'examine · present · viva',
 'Case 12 from Surgery Cases Made Easy. Tap a branch to open the Post mastectomy card (examination, presentation, Q&A and the original book pages).', 12,
 'Post mastectomy', 'post-mastectomy', [
  G('Examination', TEAL, [
    L('Scar', 'late wound complications — hypertrophic scar or keloid'), L('Radiotherapy marks'),
    L('Both breasts and axillae', 'palpable lumps or lymph nodes (local recurrence?)'),
    L('Upper limbs', 'straighten both; lymphoedema of the ipsilateral one'),
    L('Nerve injuries', 'intercostobrachial (medial upper arm sensory loss); long thoracic (winged scapula); thoracodorsal (latissimus dorsi, cough)'),
    L('Metastatic disease', 'scalp lump, jaundice, Virchow\'s node, spinal tenderness, pleural effusion, enlarged liver')],
    'scar → RT marks → breasts/axillae → limbs → nerves → metastases', 'post-mastectomy'),
  G('Presentation', BLUE, [
    L('Model', 'right mastectomy 6 months ago; scar healed, no keloid/hypertrophic scar; no RT marks; no lumps or nodes contralaterally; no lymphoedema; intercostobrachial, long thoracic and thoracodorsal nerves intact; no features of metastasis')],
    'right mastectomy 6 months ago', 'post-mastectomy'),
  G('Q&A', PURPLE, [
    L('Hypertrophic scar vs keloid', 'hypertrophic stays within wound margins; keloid extends beyond them'),
    L('Lymphoedema management', 'limb elevation, massaging, compressive stockings, prophylactic antibiotics (penicillin)'),
    L('Adjuvant chemotherapy drugs', 'cyclophosphamide (CYC), methotrexate (MTX), 5-fluorouracil (5FU)'),
    L('Chemotherapy side effects', 'general (anorexia, N&V, metallic taste), skin, bone marrow, renal (cystitis), GIT, reproductive, oncogenicity (20-fold other malignancies)'),
    L('Radiotherapy side effects', 'tiredness, skin desquamation, endarteritis obliterans, cystitis, radiation proctitis'),
    L('Breast reconstruction', 'tissue flaps (latissimus dorsi, TRAM, inner thigh/buttock); oncoplastic (bilateral breast reduction, fat injection); silicone prosthesis')],
    'viva questions 1–6', 'post-mastectomy'),
  video('post-mx')]))
# ---- Case 17
w('maps/parotid-lump.json', mp('Short case: Parotid lump', 'examine · present · viva',
 'Case 17 from Surgery Cases Made Easy. Tap a branch to open the Parotid lump card (examination, presentation, Q&A and the original book pages).', 17,
 'Parotid lump', 'parotid-lump', [
  G('Examination', TEAL, [
    L('The lump', 'site, size, shape, surface, consistency, margins'), L('Skin attachment'),
    L('Muscle attachment', 'masseter — clench the teeth'),
    L('Open the mouth', 'parotid duct opening (opposite 2nd upper molar) — inflammation or pus? Bulging tonsil of the affected side (deep lobe)'),
    L('Facial nerve', 'wrinkle forehead, close eyes tightly, blow out cheeks, show teeth'),
    L('Cervical lymphadenopathy'), L('Parotid duct', 'offer to palpate for a stone, wearing gloves')],
    '7 steps', 'parotid-lump'),
  G('Presentation', BLUE, [
    L('Findings', 'hemispherical lump, right preauricular area, 2.5 cm; firm, regular surface, distinct margins; not attached to skin or masseter; facial nerve intact; no cervical lymphadenopathy'),
    L('Clinical diagnosis', 'benign parotid tumour, most probably a pleomorphic adenoma')], 'right preauricular 2.5 cm lump', 'parotid-lump'),
  G('Q&A', PURPLE, [
    L('Differentials of a unilateral parotid lump', 'benign / malignant neoplasm, parotid lymph node, sialolithiasis, sialadenitis, sarcoidosis, facial nerve neuroma; outside: lipoma, sebaceous cyst, hypertrophied masseter'),
    L('Benign tumours', 'pleomorphic adenoma, monomorphic adenoma, adenolymphoma (Warthin\'s tumour)'),
    L('Malignant tumours', 'mucoepidermoid carcinoma, adenocystic carcinoma, oncocytoma'),
    L('Epidemiology', '80% of salivary neoplasms are parotid; 80% of those benign; 80% of benign are pleomorphic adenomas'),
    L('Malignant features', 'pain + rapid growth, hard, irregular surface and ill-defined edge, fixed to skin and muscle, facial nerve involvement'),
    L('Operation for pleomorphic adenoma', 'conservative superficial parotidectomy', hot=True),
    L('Complications of parotidectomy', 'facial nerve palsy, salivary fistula, Frey\'s syndrome (gustatory sweating)')],
    'viva questions 1–7', 'parotid-lump'),
  video('parotid')]))
# ---- Case 18
w('maps/submandibular-lump.json', mp('Short case: Submandibular lump', 'examine · present · viva',
 'Case 18 from Surgery Cases Made Easy. Tap a branch to open the Submandibular lump card (examination, presentation, Q&A and the original book pages).', 18,
 'Submandibular lump', 'submandibular-lump', [
  G('Examination', TEAL, [
    L('The lump', 'site, size, shape, surface, consistency, margins'), L('Skin attachment'),
    L('Muscle attachment', 'mylohyoid — press tongue against hard palate; reduced mobility of the lump?'),
    L('Open the mouth', 'submandibular duct opening (either side of the frenulum linguae) — inflammation or pus?'),
    L('Cervical lymphadenopathy'), L('Bimanual palpation', 'gloved — bimanually palpable if it is the submandibular gland'),
    L('Duct', 'palpate along the submandibular duct for a stone')], '7 steps', 'submandibular-lump'),
  G('Presentation', BLUE, [
    L('Findings', 'oval lump, right submandibular fossa, 2 x 3 cm; firm, regular surface, distinct margins; not attached to skin but to mylohyoid; no cervical lymphadenopathy; bimanually palpable; no stone felt along the duct'),
    L('Clinical diagnosis', 'submandibular gland tumour')], 'right submandibular fossa 2 x 3 cm', 'submandibular-lump'),
  G('Q&A', PURPLE, [
    L('Differentials', 'submandibular lymph node, palpable enlarged gland, other skin lumps (lipomas, sebaceous cysts, dermoids)'),
    L('Enlarged gland: reasons', 'sialadenitis and sialectasis; tumours'),
    L('Lymph node vs gland tumour', 'node: not bimanually palpable, not attached to mylohyoid, can be delivered to cheek past the lower border of the jaw'),
    L('Sialectasis', 'irregular dilatation and stenosis of the intraductular duct system from recurrent infection'),
    L('Calculi: presentation', 'pain on seeing/thinking of food, lingual colic, lump grows at meals, inflamed swollen duct'),
    L('Why submandibular > parotid', 'longer duct, thick secretions, drains upwards (against gravity)'),
    L('Investigations', 'intraoral plain X-ray, submandibular sialogram; 80% of salivary calculi are radio-opaque'),
    L('Treatment', 'stone within intraglandular ducts → sialadenectomy; palpable stone → removed under LA, duct kept open', hot=True),
    L('Nerves at risk in sialadenectomy', 'marginal mandibular branch of facial, lingual, hypoglossal')],
    'viva questions 1–10', 'submandibular-lump')]))
# ---- Case 29 + 30 : ONE shared map, two main branches
def pop_branch(name, color, note_slug, exam, pres, qa):
    return {'color': color, 'label': name, 'link': note_slug, 'sub': 'examination · presentation · Q&A', 'children': [
        G('Examination', TEAL, exam, link=note_slug), G('Presentation', BLUE, pres, link=note_slug), G('Q&A', PURPLE, qa, link=note_slug)]}
up = pop_branch('Case 29 · Upper limb', ORANGE, 'pop-casts-upper-limb', [
    L('Complete POP or POP slab', 'complete POP cast, or incomplete (backslab = POP slab); Fig 29.5 shows a U slab for humeral shaft fracture'), L('Above or below elbow'),
    L("Colles' POP", "below elbow; ball of thumb NOT incorporated; forearm pronated, wrist semiflexed and ulnar deviated"),
    L('Scaphoid POP', 'below elbow; ball of thumb incorporated; hand in "glass holding position"'),
    L('Above elbow POP', 'usually forearm bone fracture; forearm semipronated, elbow flexed 90°'),
    L('Exclude compartment syndrome', 'active finger movement, pain on passive extension, fingers pink and warm, capillary refill')],
  [L('Model', "below elbow complete POP to midpalm, not incorporating metacarpal heads or ball of thumb; forearm semiprone, wrist semiflexed + ulnar deviated → Colles' POP; fingers move actively, no pain on passive extension, pink, CRT < 2 s")],
  [L("Colles' fracture", 'extra-articular transverse distal radius within 2.5 cm; displaced posterolaterally; elderly postmenopausal women, fall on outstretched hand'),
   L("Smith's fracture", "reversed Colles' — distal fragment displaced anteriorly"),
   L("Reducing Colles'", 'manipulate under GA or haematoma block; disimpact, palmarflex, ulnar deviate; semipronated below elbow POP to midpalm'),
   L('Law of immobilization', "two adjacent joints — Colles' is the exception (elbow not immobilized)"),
   L("Colles' complications", "early: vascular (Volkmann's), median nerve; late: malunion, CTS, EPL rupture, stiffness, Sudeck's atrophy"),
   L('Scaphoid fracture', 'snuffbox tenderness; re-radiograph at 2 weeks; avascular necrosis of proximal fragment'),
   L('Monteggia / Galeazzi', 'as printed in the book (see note — flagged)'),
   L('POP', 'muslin + anhydrous calcium sulphate; exothermic setting; complications: compartment syndrome, pressure sores, abrasions, allergy; newer materials lighter, stronger, waterproof, radiolucent'),
   L('Compartment syndrome', 'raised pressure in a closed fascial compartment; fasciotomy, or bivalve the cast', hot=True)])
lo = pop_branch('Case 30 · Lower limb', PINK, 'pop-casts-lower-limb', [
    L('Complete POP or POP slab', 'complete POP cast, or incomplete (backslab = POP slab)'), L('Which cast', 'above knee POP, POP cylinder or POP boot'),
    L('Above knee POP (# tibia & fibula)', 'groin to metatarsal heads; knee ~30°, ankle 90°; a window suggests an open fracture tibia'),
    L('POP cylinder (# patella)', 'mid-thigh down; knee only, not the ankle; patella fracture / patellar ligament injury'),
    L('POP boot (# ankle)', 'tibial tuberosity to metatarsal heads; ankle 90° (plantar flexion if Achilles damaged); malleoli fracture, collateral ligament injury'),
    L('Non rotator POP boot (# neck of femur)', 'with tibial skeletal traction'),
    L('Exclude compartment syndrome', 'active toe movement, pain on passive extension, toes pink and warm, capillary refill')],
  [L('Model', 'above ankle complete POP, groin to metatarsal heads, left lower limb, MTP joints not incorporated; knee slightly flexed, ankle 90°; window over anterior left tibia; toes move actively, pink, CRT < 2 s → probable open fracture tibia')],
  [L('Fracture management', 'reduction when necessary, immobilization when necessary, rehabilitation always'),
   L('Gustilo classification', 'I < 1 cm; II 1–10 cm; IIIa > 10 cm closable; IIIb > 10 cm not closable; IIIc major vascular injury'),
   L('Open tibial fracture', 'cover; explore; wash with saline; povidone iodine; debride; external fixator or above knee POP with window; leave skin open; later graft/flap'),
   L('Applying the POP', 'groin to metatarsal heads, MTP joints free; ASIS, patella and 2nd toe in a line; knee slightly flexed, ankle 90°; window over the wound'),
   L('External fixator vs above knee POP', 'early mobilization; allows skin grafting'),
   L('Patella fractures', 'undisplaced linear → POP cylinder 6 weeks; comminuted → patellectomy; displaced transverse → ORIF with tension band wiring'),
   L('Non rotating boot', 'conservative management of extracapsular fracture neck of femur'),
   L('Neck of femur', 'intracapsular: lag screws (young), Austin Moore hemiarthroplasty (elderly); extracapsular: DHS, non rotator boot with sliding skeletal traction'),
   L('Ankle fractures', "Weber's classification")])
w('maps/pop-casts.json', mp('Short cases: POP casts', 'upper limb · lower limb',
 'Cases 29 and 30 from Surgery Cases Made Easy, on one shared map. Pick a limb, then Examination, Presentation or Q&A — tap to open the matching POP casts card. No video supplied for these two cases.', 29,
 'POP casts', None, [up, lo], eyebrow='Short cases'))
# ---- Case 32
w('maps/intercostal-tube.json', mp('Short case: Intercostal tube', 'examine · present · viva',
 'Case 32 from Surgery Cases Made Easy. Tap a branch to open the Intercostal tube card (examination, presentation, Q&A and the original book pages).', 32,
 'Intercostal tube', 'intercostal-tube', [
  G('Examination', TEAL, [
    L('Side', 'left sided tube: inspect drain and tube from the left, then approach from the right as usual'),
    L('Inspect tube and drain', 'IC tube / chest drain — side, volume and colour of drainage'),
    L('Functioning?', 'swinging fluid column; if not swinging, ask the patient to cough'),
    L('Insertion site', 'palpate for surgical emphysema'), L('Lungs', 'auscultate — re-expansion?')], '4 steps', 'intercostal-tube'),
  G('Presentation', BLUE, [
    L('Model', 'IC tube in left chest, functioning; 150 ml blood stained fluid; subcutaneous emphysema; breath sounds reduced over left lower zone')],
    'left IC tube, 150 ml', 'intercostal-tube'),
  G('Q&A', PURPLE, [
    L('Indications', 'haemothorax, empyema, large pneumothorax, large pleural effusion, flail chest / contusion needing ventilation, prophylactic in chest trauma before transport'),
    L('Contraindications', 'infection over the site; uncontrolled bleeding diathesis'),
    L('Site', 'safe triangle — between anterior axillary line, mid axillary line and upper border of the fifth rib', hot=True),
    L('Procedure', 'consent, pre-procedure CXR, mark site, position supine arm over head, clean + drape, 2% lignocaine to parietal pleura, small incision at upper border of 5th rib, artery forceps, finger sweep, insert tube and connect to the underwater sealed chest drain, non-absorbable suture, post-procedure CXR'),
    L('After care', 'propped up, bottle lower, fluid swing, amount/colour or bubbling, reassess RR / expansion / percussion / air entry, NEVER clamp'),
    L('Fluid not swinging', 'malposition, obstructed (clot), kinked (too long)'),
    L('Thoracotomy indicated', '> 1000 ml initial (trauma); > 1500 ml in first hour; > 200 ml for 4 consecutive hours'),
    L('Removal', 'hydrothorax: < 20 ml/24 h; pneumothorax: bubbling stopped even with coughing; CXR shows lung fully expanded')],
    'viva questions 1–8', 'intercostal-tube'),
  video('ic-tube')]))
built['maps_new'] += ['post-mastectomy', 'parotid-lump', 'submandibular-lump', 'pop-casts', 'intercostal-tube']

# ---- Case 31: EXTEND existing map (original three branches and their node paths are untouched; new ones appended)
m = rd('maps/external-fixators.json')
ORIG = {'Classification', 'Uses / Indications', 'Complications'}
kids = [c for c in m['tree']['children'] if c['label'] in ORIG]
assert len(kids) == 3, 'existing external-fixators map changed shape'
kids += [
  G('Examination', TEAL, [
    L('Identify the type of external fixator'), L('Bones involved and probable fracture site'),
    L('Look for', 'shortening, areas of bony loss, wounds, skin grafted sites'), L('Pin site infection'), L('Joint stiffness', 'offer to assess')],
    'Case 31 · 5 steps', 'external-fixators'),
  G('Presentation', BLUE, [
    L('Model', 'unilateral frame external fixator, left lower limb, probable fracture shaft of tibia; bony loss mid-shaft, no apparent shortening; superficial ulcer with healthy granulation ready for skin grafting; no pin site infection; moves the limb without pain')],
    'unilateral frame, left tibia', 'external-fixators'),
  G('Q&A', PURPLE, [
    L('Two main types', 'unilateral frame; cylindrical frame (Ilizarov)', link='linear-fixator'),
    L('Unilateral frame', 'screw threaded half pins from one side of the bone, anchored to a rigid external bar', link='linear-fixator'),
    L('Ilizarov frame', 'thin transfixation wires through the bone, attached to fixator rings joined by longitudinal metal rods', link='ilizarov-fixator'),
    L('Internal fixators', 'plate & screws, intramedullary nails (K nails), compression screw plates'),
    L('Indications (book)', 'severe open tibial fractures (Gustilo 3b, 3c), open fractures with bony loss, closed fractures with severe soft tissue injury, compartment syndrome after fasciotomy, adjunct to internal fixation, unstable pelvic fractures (damage control), limb lengthening & bone transport'),
    L('EF over POP', 'more comfortable, early mobilization, less joint stiffness & DVT risk, other wounds manageable, skin grafting'),
    L('EF over IF', 'open or infected fractures, less expensive, less expertise'),
    L('Complications (book)', 'pin site infection, pin loosening, non union, neurovascular damage, chronic pain, joint stiffness')],
    'Case 31 · viva questions 1–8', 'external-fixators'),
  video('ext-fix')]
m['tree']['children'] = kids
m['subtitle'] = 'classify · uses · complications · examine · present · viva'
w('maps/external-fixators.json', m); built['maps_updated'].append('external-fixators')

# ---- Case 08: second thyroid video node (first one stays)
tm = rd('maps/thyroid-examination.json')
vids = [c for c in tm['tree']['children'] if c.get('href')]
tm['tree']['children'] = [c for c in tm['tree']['children'] if not c.get('href')]
first = video('thy-1'); first['note'] = 'tap to watch — Dr Priyantha Maduranga, Incision'
second = video('thy-2', label='▶ Short-case video walkthrough (2)'); second['note'] = 'tap to watch — Dinusha Kodikara'
tm['tree']['children'] += [first, second]
w('maps/thyroid-examination.json', tm); built['maps_updated'].append('thyroid-examination')

json.dump(built, open(os.path.join(os.path.dirname(__file__), 'built.json'), 'w'), indent=1)
print('built', built)
print('assets now:', len(os.listdir(os.path.join(EXP, 'assets'))))
