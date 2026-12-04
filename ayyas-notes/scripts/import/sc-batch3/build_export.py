"""Re-runnable builder for the short-case batch 3: Cases 20-28 (scrotal lumps ... stomas), book pp. 53-77.
  python scripts/import/sc-batch3/crops.py "SC book.pdf"      # renders export/_sc_pages3/
  python scripts/import/sc-batch3/build_export.py              # writes export/notes, maps, assets (idempotent: every note/map here is new and fully regenerated)
All nine notes and nine maps are NEW (none of Cases 20-28 existed). No video was supplied for these cases, so none is invented."""
import json, hashlib, shutil, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from content import *

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
EXP = os.path.join(ROOT, 'export'); PG = os.path.join(EXP, '_sc_pages3')
TEAL, BLUE, PURPLE, ORANGE, PINK, RED = '#0b7a75', '#2563c9', '#7a3fd1', '#d4570f', '#be2f5d', '#c0392b'


def w(p, d): json.dump(d, open(os.path.join(EXP, p), 'w', encoding='utf8'), ensure_ascii=False, indent=2, sort_keys=True)
def asset(path):
    b = open(path, 'rb').read(); i = hashlib.md5(b).hexdigest()
    shutil.copyfile(path, os.path.join(EXP, 'assets', f'{i}.jpg')); return i
def credit(case, page): return f'{BOOK}, Case {case:02d}, p. {page}'
def pic(case, page, part, what):
    """crop (part given) or full page (part None); caption style 'Book page 54 - Case 20, Q&A 1-6'."""
    f = f'bk{page}_{part}.jpg' if part else f'bk{page}.jpg'
    assert os.path.exists(os.path.join(PG, f)), f
    cap = f'Book page {page} - Case {case}, {what}' if part else f'Book page {page} (full) - Case {case}, {what}'
    return {'id': asset(os.path.join(PG, f)), 'caption': cap, 'credit': credit(case, page)}
def other_block(case, pp):
    return src(case, pp) + f'\nThe original annotated book pages are attached as images (full pages {pp} plus section and figure crops) - tap any to view full size.\nNo video supplied for this case.'
def note(title, aliases, definition, exam, pres, qa, other, images):
    return {'title': title, 'system': 'Surgery', 'aliases': aliases, 'definition': definition, 'examination': exam,
            'presentation': pres, 'qa': qa, 'other': other, 'images': images, 'updatedAt': '2026-12-04T00:00:00Z'}
def L(label, note=None, **k): return {'label': label, **({'note': note} if note else {}), **k}
def G(label, color, kids, sub=None, link=None, **k):
    d = {'color': color, 'label': label, 'children': kids, **k}
    if sub: d['sub'] = sub
    if link: d['link'] = link
    return d
def mp(slug, no, title, legend, kids):
    return {'title': f'Short case: {title}', 'subtitle': 'examine · present · viva', 'order': no, 'system': 'Surgery',
            'legend': f'Case {no} from Surgery Cases Made Easy. Tap a branch to open the {title} card (examination, presentation, Q&A and the original book pages). No video supplied for this case.',
            'tree': {'eyebrow': 'Short case', 'label': title, 'link': slug, 'children': kids}}
def trio(slug, exam, pres, qa, exam_sub, pres_sub, qa_sub):
    return [G('Examination', TEAL, exam, exam_sub, slug), G('Presentation', BLUE, pres, pres_sub, slug), G('Q&A', PURPLE, qa, qa_sub, slug)]

built = {'notes_new': [], 'maps_new': []}
def add(slug, n, m):
    w(f'notes/{slug}.json', n); w(f'maps/{slug}.json', m); built['notes_new'].append(slug); built['maps_new'].append(slug)

# ================================================================== CASE 20  Scrotal lumps (pp. 53-55)
add('scrotal-lumps', note('Scrotal lumps',
    "scrotal lump, scrotal lumps, scrotal swelling, hydrocele, lax hydrocele, epididymal cyst, cyst of the cord, spermatic cord, transillumination, cross fluctuation, Jaboulay's procedure, Lord's procedure, testicular tumour, testicular malignancy, teratoma, seminoma, orchidectomy, testicular torsion, epididymo-orchitis, varicocele, inguino-scrotal, Case 20",
    'Case 20 · Scrotal lumps short case - examination, model presentation and 8 viva Q&As, typed from Surgery Cases Made Easy (book pp. 53-55). The original annotated pages are attached as images.',
    EXAM20, PRES20, QA20, other_block(20, '53-55'),
    [pic(20, 53, 'exam', 'Examination'), pic(20, 53, 'figs', 'Fig 20.1 Hydrocele and Fig 20.2 Transillumination of a hydrocele'), pic(20, 54, 'pres', 'Presentation (hydrocele, epididymal cyst, cyst of the cord)'),
     pic(20, 54, 'qa', 'Q&A 1-6 (hydrocele types, transillumination, why operate, procedures, epididymal cyst, testicular malignancies)'), pic(20, 55, 'qa', 'Q&A 7-8 (management, painful scrotal swellings)'),
     pic(20, 55, 'figs', 'Fig 20.3 Epididymal cyst being operated and Fig 20.4 Transillumination of an epididymal cyst'),
     pic(20, 53, None, 'Examination, Figs 20.1-20.2'), pic(20, 54, None, 'Presentation, Q&A 1-6'), pic(20, 55, None, 'Q&A 7-8, Figs 20.3-20.4')]),
  mp('scrotal-lumps', 20, 'Scrotal lumps', '', trio('scrotal-lumps', [
    L('Preparation', 'consent, expose well; examine the contralateral hemiscrotum and look for a coexisting inguinal hernia'),
    L('Spermatic cord', 'palpate — scrotal lump (hydrocele, epididymal cyst, cyst of the cord) vs inguino-scrotal lump (inguinal hernia, usually indirect)', link='inguinal-hernia'),
    L('Testis separate from the lump?', 'yes + distinct gap = cyst of the cord; yes + no gap = epididymal cyst; no = hydrocele (lax hydrocele: testis palpable)', hot=True),
    L('Cross fluctuation', 'stabilise the lump against the thigh with the fingers of both hands'),
    L('Transillumination', 'stretch the skin, pen light away from the testis; not elicited across the testis'),
    L('Contralateral hemiscrotum'), L('Standing', 'get the patient out of bed: coexisting inguinal hernia and varicocele')],
    [L('Hydrocele', 'lump confined to right hemiscrotum, fluctuant, transilluminant; testis not separately palpable'),
     L('Epididymal cyst', 'fluctuant, brilliantly transilluminant; testis separately palpable; no distinct gap'),
     L('Cyst of the cord', 'fluctuant, brilliantly transilluminant; testis separately palpable; distinct gap')],
    [L('Types of hydroceles', 'primary (idiopathic); secondary (lax) — testicular tumour, torsion, infection, trauma, after hernia repair'),
     L('Do all hydroceles transilluminate?', 'no — chronic hydroceles do not (calcified sac wall)'),
     L('Why operate on hydroceles', 'cosmetically unacceptable and interfere with intercourse; liable to trauma and infection'),
     L('Procedures', "Jaboulay's — sac everted; Lord's — sac plicated"),
     L('Epididymal cyst management', 'reassurance in the young (post-operative subfertility risk); surgery in the elderly if large or painful'),
     L('Testicular malignancies', 'teratoma — young (< 30 y); seminoma — older (> 30 y)'),
     L('Management of them', 'high ligation orchidectomy, transinguinal; transscrotal approach avoided (skin contamination)', hot=True),
     L('Painful scrotal swellings', 'testicular torsion; epididymo-orchitis')],
    'Case 20 · 6 steps', '3 presentations', 'viva questions 1–8')))

# ================================================================== CASE 21  Carpal tunnel syndrome (pp. 56-58)
add('carpal-tunnel-syndrome', note('Carpal tunnel syndrome',
    "carpal tunnel syndrome, CTS, carpal tunnel, median nerve compression, median nerve, Tinel's test, Phalen's test, thenar wasting, pen touch test, abductor pollicis brevis, flexor retinaculum, carpal tunnel decompression, tingling in hands, nerve conduction studies, Case 21",
    'Case 21 · Carpal tunnel syndrome short case - examination, model presentation and 11 viva Q&As, typed from Surgery Cases Made Easy (book pp. 56-58). The original annotated pages are attached as images.',
    EXAM21, PRES21, QA21, other_block(21, '56-58'),
    [pic(21, 56, 'exam', 'Examination'), pic(21, 56, 'pres', 'Presentation'),
     pic(21, 57, 'figs', 'Fig 21.1 Wasting of thenar eminence, Fig 21.1 (printed twice) Severe wasting of bilateral thenar muscles, Fig 21.3 Phalen\'s test, Fig 21.4 Tinel\'s test'),
     pic(21, 57, 'qa', 'Q&A 1-2 (definition, boundaries)'), pic(21, 58, 'qa', 'Q&A 3-11 (structures, median nerve muscles, investigation, causes, differentials, surgery, non surgical)'),
     pic(21, 58, 'fig', 'Fig 21.5 Carpal tunnel decompression surgery'),
     pic(21, 56, None, 'Examination, Presentation'), pic(21, 57, None, 'Figs 21.1-21.4, Q&A 1-2'), pic(21, 58, None, 'Q&A 3-11, Fig 21.5')]),
  mp('carpal-tunnel-syndrome', 21, 'Carpal tunnel syndrome', '', trio('carpal-tunnel-syndrome', [
    L('Hands', 'spread out; disease often bilateral'), L('Look for', 'wasting of thenar muscles; scar of a previous decompression'),
    L('Median nerve muscles', 'abductor pollicis brevis — pen touch test; opponens pollicis usually not tested (may be ulnar supplied)'),
    L('Sensory', 'loss over palmar lateral 3½ fingers; thenar eminence sensation preserved', hot=True),
    L("Tinel's test", 'tap over the flexor aspect of the wrist, midline — tingling in median distribution'),
    L("Phalen's test", 'flex the wrists maximally for 1 minute — pain in the hands'),
    L('Aetiology', 'obesity; hypothyroidism (goitre, facial puffiness, eyebrow loss); rheumatoid arthritis (swan neck, Boutonniere\'s, Z thumb)'),
    L('Quality of life', 'nocturnal and early morning worsening; effect on occupation / daily living')],
    [L('Model', 'bilateral thenar wasting; no hypothenar wasting or dorsal guttering; no scars; weak opposition, pen touch positive; no weakness of adduction/extension; sensory loss lateral 3½ fingers; Tinel\'s and Phalen\'s positive → bilateral CTS')],
    [L('What is CTS?', 'symptomatic compression of the median nerve at the carpal tunnel, deep to the flexor retinaculum (commonest entrapment neuropathy)'),
     L('Boundaries', 'roof flexor retinaculum; medial pisiform and hook of hamate; lateral scaphoid and trapezius; palmar transverse carpal ligament'),
     L('Pass through the tunnel', 'median nerve; 4 FDS tendons; 4 FDP tendons; FPL tendon; FCU tendon (as printed — separate compartment)'),
     L('Pass over the tunnel', 'palmar cutaneous branch of median nerve; ulnar nerve; ulnar artery; palmaris longus tendon'),
     L('Why radial palm sensation spared', 'palmar cutaneous branch given off proximal to the retinaculum and passes over it'),
     L('Median nerve muscles in hand', 'all thenar muscles except adductor pollicis; radial two lumbricals'),
     L('Investigation', 'nerve conduction studies (NCS)'), L('Causes', 'obesity, pregnancy, hypothyroidism, diabetes mellitus, rheumatoid arthritis'),
     L('Differentials', 'cervical rib; cervical spondylosis; Pancoast\'s syndrome'),
     L('Surgery', 'carpal tunnel decompression — divide the flexor retinaculum longitudinally, full length, bloodless field, local anaesthesia', hot=True),
     L('Non surgical', 'local steroid injection; night wrist splint; treat the underlying cause')],
    'Case 21 · 7 steps', 'bilateral CTS', 'viva questions 1–11')))

# ================================================================== CASE 22  Radial nerve palsy (pp. 59-60)
add('radial-nerve-palsy', note('Radial nerve palsy',
    'radial nerve palsy, radial nerve, wrist drop, Saturday night palsy, crutch palsy, humerus shaft fracture, tendon transfer, palmaris longus, brachioradialis, triceps, supinator, Case 22',
    'Case 22 · Radial nerve palsy short case - examination, model presentation and 6 viva Q&As, typed from Surgery Cases Made Easy (book pp. 59-60). The original annotated pages are attached as images.',
    EXAM22, PRES22, QA22, other_block(22, '59-60'),
    [pic(22, 59, 'exam', 'Examination'), pic(22, 59, 'fig', 'Fig 22.1 Wrist drop'), pic(22, 59, 'pres', 'Presentation'),
     pic(22, 60, 'qa', 'Q&A 1-6 (muscles, hand muscles, PIPJ extension, sensory loss, causes, treatment)'), pic(22, 60, 'fig', 'Fig 22.2 Splinting for wrist drop'),
     pic(22, 59, None, 'Examination, Fig 22.1, Presentation'), pic(22, 60, None, 'Q&A 1-6, Fig 22.2')]),
  mp('radial-nerve-palsy', 22, 'Radial nerve palsy', '', trio('radial-nerve-palsy', [
    L('Wrist drop', 'spread out the arms; flexion of wrist and fingers of the affected hand', hot=True),
    L('Long extensors', 'wrist and MCPJ extension against resistance'), L('Triceps', 'extend the elbow against resistance'),
    L('Brachioradialis', 'flex the elbow in the semipronated position against resistance'), L('Supinator', 'supinate with the elbow extended against resistance'),
    L('Sensory', 'loss over the dorsum of the 1st interdigital space')],
    [L('Model', 'right wrist drop; cannot extend wrist or MCPJs; weak elbow extension and semipronated flexion; supination impaired; sensory loss dorsal 1st web space; opposition, adduction and abduction intact → right radial nerve palsy')],
    [L('Muscles supplied', 'triceps; brachioradialis; all extensor compartment muscles of the forearm'), L('Muscles in the hand', 'none'),
     L('PIP extension preserved', 'intact lumbricals and interossei (ulnar and median nerve)'), L('Sensory loss', 'dorsal 1st interdigital space'),
     L('Causes', 'axillary compression (crutch / Saturday night palsy); humeral shaft fracture; tight tourniquet; supracondylar fracture; elbow dislocation; radial head fracture'),
     L('Treatment (book)', 'immediate nerve suturing and tendon transfer using palmaris longus, then physiotherapy (see flag in report)', hot=True)],
    'Case 22 · 3 steps', 'right radial nerve palsy', 'viva questions 1–6')))

# ================================================================== CASE 23  Ulnar nerve palsy (pp. 61-63)
add('ulnar-nerve-palsy', note('Ulnar nerve palsy',
    "ulnar nerve palsy, ulnar nerve, ulnar claw hand, claw hand, clawing, Froment's sign, ulnar paradox, cubital tunnel syndrome, hypothenar wasting, dorsal guttering, interossei, leprosy, tardy ulnar nerve palsy, ulnar nerve transposition, Case 23",
    'Case 23 · Ulnar nerve palsy short case - examination, model presentation and 10 viva Q&As, typed from Surgery Cases Made Easy (book pp. 61-63). The original annotated pages are attached as images.',
    EXAM23, PRES23, QA23, other_block(23, '61-63'),
    [pic(23, 61, 'exam', 'Examination'), pic(23, 61, 'pres', 'Presentation'), pic(23, 62, 'figs', 'Fig 23.1 Ulnar claw hand (dorsal view) and Fig 23.2 Ulnar claw hand (palmar view)'),
     pic(23, 62, 'qa', 'Q&A 1-6 (clawing, ulnar claw hand, ulnar paradox, differentiating high and low lesions)'), pic(23, 63, 'qa', 'Q&A 7-10 (muscles, Froment\'s sign, causes, surgical options)'),
     pic(23, 63, 'fig', 'Fig 23.3 Traumatic ulnar nerve injury'),
     pic(23, 61, None, 'Examination, Presentation'), pic(23, 62, None, 'Figs 23.1-23.2, Q&A 1-6'), pic(23, 63, None, 'Q&A 7-10, Fig 23.3')]),
  mp('ulnar-nerve-palsy', 23, 'Ulnar nerve palsy', '', trio('ulnar-nerve-palsy', [
    L('Spot diagnosis', 'ulnar claw hand — clawing of the medial two fingers', hot=True),
    L('Inspect', 'hypothenar wasting; dorsal guttering (wasted interossei — palpate the 1st web)'),
    L('Palmar interossei', 'hold a card between two fingers while you try to pull it away'), L('Dorsal interossei', 'hand flat, spread the fingers against resistance'),
    L("Adductor pollicis — Froment's", 'hold paper between thumb and index; flexion of the terminal phalanx of the thumb = positive'),
    L('Sensory', 'high lesion: palmar + dorsal medial hand and 1½ fingers; low lesion: palmar side only'),
    L('Aetiology', 'leprosy (depigmented anaesthetic patches, thickened ulnar nerve); forearm scars (trauma)'), L('Also', 'examine median and radial nerves; quality of life')],
    [L('Model', "marked clawing of ring and little fingers; hypothenar wasting with dorsal guttering; thenar spared; interossei impaired; Froment's positive; opposition and finger extension intact; palmar medial sensory loss → right ulnar nerve palsy, probably a lower lesion")],
    [L('Clawing', 'hyperextended MCPJs with flexed PIPJs and DIPJs'), L('Why', 'paralysed interossei and lumbricals; unopposed long flexors and extensors'),
     L('Ulnar claw hand', 'obvious in the medial two fingers only (lateral lumbricals are median supplied)'),
     L('Ulnar paradox', 'high lesion causes LESS clawing than a low one', hot=True),
     L('Why', 'medial half of FDP also lost in high lesions → less intense finger flexion'), L('How to differentiate', 'degree of clawing and area of sensory loss'),
     L('Ulnar-supplied muscles', 'FCU; medial half FDP; palmar and dorsal interossei; 3rd and 4th lumbricals; adductor pollicis'),
     L("Basis of Froment's sign", 'FPL (median) flexes the thumb to compensate for lost adduction'),
     L('Causes', 'leprosy; laceration; medial epicondyle fracture; elbow dislocation; cubital tunnel syndrome; degenerative arthritis; malunion of lower humerus fracture (tardy ulnar palsy)'),
     L('Surgery', 'decompression; anterior transposition; medial epicondylectomy')],
    'Case 23 · 6 steps', 'right ulnar nerve palsy', 'viva questions 1–10')))

# ================================================================== CASE 24  Trigger finger (pp. 64-65)
add('trigger-finger', note('Trigger finger',
    'trigger finger, trigger digit, stenosing tenosynovitis, flexor tendon sheath, tendon release, metacarpal head nodule, Case 24',
    'Case 24 · Trigger finger short case - examination, model presentation and 5 viva Q&As, typed from Surgery Cases Made Easy (book pp. 64-65). The original annotated pages are attached as images.',
    EXAM24, PRES24, QA24, other_block(24, '64-65'),
    [pic(24, 64, 'exam', 'Examination'), pic(24, 64, 'fig', 'Fig 24.1 Trigger finger'), pic(24, 64, 'pres', 'Presentation'),
     pic(24, 65, 'qa', 'Q&A 1-5 (name, pathophysiology, causes, non-surgical, surgical)'), pic(24, 65, 'figs', 'Fig 24.2 Tendon release surgery and Fig 24.3 Trigger finger (operated)'),
     pic(24, 64, None, 'Examination, Fig 24.1, Presentation'), pic(24, 65, None, 'Q&A 1-5, Figs 24.2-24.3')]),
  mp('trigger-finger', 24, 'Trigger finger', '', trio('trigger-finger', [
    L('Hands', 'palms up as for any hand examination; note flexion of ring (and middle) fingers'), L('Flex and extend the fingers'),
    L('Triggering', 'after flexion, extension is painful with an obvious rapid phase', hot=True),
    L('Palpate', 'palmar surface proximal to the finger — small tender nodule along the tendon (commonly over the metacarpal heads)')],
    [L('Model', 'difficulty extending the right ring finger after flexion, then sudden extension; small tender nodule over the 4th metacarpal head → stenosing tenosynovitis of the right ring finger')],
    [L('Scientific name', 'stenosing tenosynovitis'), L('Pathophysiology', 'fibrosis and thickening of the flexor tendon sheath as the tendon enters the digit'),
     L('Causes', 'mostly idiopathic; trauma; congenital'), L('Non-surgical', 'heat fomentation; short course of analgesics'),
     L('Surgery', 'tendon release — longitudinal incision over the sheath, local anaesthesia, bloodless field', hot=True)],
    'Case 24 · 4 steps', 'right ring finger', 'viva questions 1–5')))

# ================================================================== CASE 25  Baker's cyst (pp. 66-67)
add('bakers-cyst', note("Baker's cyst",
    "Baker's cyst, popliteal cyst, popliteal fossa, popliteal swelling, popliteal lump, semimembranosus bursa, knee osteoarthritis, posterior herniation of knee capsule, Case 25",
    "Case 25 · Baker's cyst short case - examination, model presentation and 8 viva Q&As, typed from Surgery Cases Made Easy (book pp. 66-67). The original annotated pages are attached as images.",
    EXAM25, PRES25, QA25, other_block(25, '66-67'),
    [pic(25, 66, 'exam', 'Examination (lump examination steps)'), pic(25, 66, 'pres', 'Presentation'), pic(25, 66, 'fig', "Fig 25.1 Baker's cyst"),
     pic(25, 67, 'qa', 'Q&A 1-8 (popliteal fossa boundaries, differentials, DVT, definition, popliteal vs Baker\'s, ultrasound, treatment, OA radiology)'),
     pic(25, 66, None, 'Examination, Presentation, Fig 25.1'), pic(25, 67, None, 'Q&A 1-8')]),
  mp('bakers-cyst', 25, "Baker's cyst", '', trio('bakers-cyst', [
    L('Site', 'popliteal fossa, midline, below the joint line of the knee'), L('Size, shape', 'medium to large; hemispherical / oval'),
    L('Skin, surface', 'no punctum; smooth'), L('Tissue plane', 'not attached to skin or underlying muscle'),
    L('Consistency', 'soft; not pulsatile'), L('Compressible', 'can be emptied into the knee joint', hot=True),
    L('Fluctuant, transilluminant'), L('Knee', 'examine both knees for osteoarthritis — swelling, patellar tap, crepitus')],
    [L('Model', "hemispherical 4 cm lump, left popliteal fossa, midline below the joint line; smooth, well defined; soft, fluctuant, transilluminant; empties into the knee; not pulsatile; no lump on the right; degenerative knees → Baker's cyst on osteoarthritis")],
    [L('Popliteal fossa boundaries', 'semimembranosus + semitendinosus; biceps femoris; two heads of gastrocnemius; roof fascia lata'),
     L('Differentials', "Baker's cyst; semimembranosus bursa; popliteal aneurysm; saphena varix; lipoma / sebaceous cyst"),
     L('Rule out first', 'deep vein thrombosis (DVT)', hot=True),
     L("What is a Baker's cyst", 'posterior herniation of the knee joint capsule, secondary to osteoarthritis'),
     L("Popliteal vs Baker's cyst", 'above the joint line; medial side; young adults (as printed)'),
     L('Confirm', 'ultrasound scan'), L('Treatment', 'aspiration (high recurrence); large lump — excision, bloodless field'),
     L('Radiology of OA', 'joint space narrowing; osteophytes; sclerotic articular surfaces')],
    'Case 25 · 12 steps', "Baker's cyst on OA", 'viva questions 1–8')))

# ================================================================== CASE 26  Amputated stump (pp. 68-71)
add('amputated-stump', note('Amputated stump',
    "amputated stump, amputation, below knee amputation, above knee amputation, Syme's amputation, ray amputation, gangrene, dry gangrene, wet gangrene, Fournier's gangrene, critical limb ischaemia, critical limb ischemia, Fontaine classification, Buerger's test, Buerger's angle, ABPI, ankle brachial pressure index, peripheral vascular disease, PVD, claudication, angiography, phantom limb pain, Case 26",
    'Case 26 · Amputated stump short case - examination, model presentation and 16 viva Q&As, typed from Surgery Cases Made Easy (book pp. 68-71). The original annotated pages are attached as images.',
    EXAM26, PRES26, QA26, other_block(26, '68-71'),
    [pic(26, 68, 'exam', 'Examination'), pic(26, 68, 'fig', 'Fig 26.1 Below knee amputation'), pic(26, 69, 'pres', 'Presentation'),
     pic(26, 69, 'figs', 'Fig 26.2 Dry gangrene and Fig 26.3 Wet gangrene'), pic(26, 69, 'qa', 'Q&A 1-2 (indications, levels of amputation)'),
     pic(26, 70, 'qa', 'Q&A 3-11 (complications, gangrene, Fournier\'s, causes, critical limb ischaemia, Fontaine, Buerger\'s angle)'),
     pic(26, 71, 'qa', 'Q&A 12-16 (ABPI, aetiology of PVD, treatment, angiography)'), pic(26, 71, 'figs', 'Fig 26.4 Ray resection and Fig 26.5 Wound dehiscence in an amputated stump'),
     pic(26, 68, None, 'Examination, Fig 26.1'), pic(26, 69, None, 'Presentation, Figs 26.2-26.3, Q&A 1-2'), pic(26, 70, None, 'Q&A 3-11'), pic(26, 71, None, 'Q&A 12-16, Figs 26.4-26.5')]),
  mp('amputated-stump', 26, 'Amputated stump', '', trio('amputated-stump', [
    L('Stump first', 'level of amputation; skin wound healed?; knee flex/extend (fixed flexion deformity); skin freely movable?'),
    L('Scars', 'previous vascular bypass — may be in the abdomen'), L('Pulses of the affected limb', 'presence and volume'),
    L('Contralateral limb', 'toes (amputations, gangrene, ischaemic ulcers); temperature; CRFT; femoral, popliteal, PT, DP pulses; femoral bruit', link='peripheral-arterial-disease', hot=True),
    L("Buerger's test", 'raise the straightened leg — pallor; lower over the bed side — reactive hyperaemia'),
    L('Nicotine stains', 'right hand'), L('Comorbidities of PVD', 'carotid bruit; deviated heaving apex; pulsatile epigastric lump (AAA)')],
    [L('Model', 'left below knee amputation, healed, skin freely movable, no fixed flexion; no bypass scars; femoral pulses good, distal pulses weak on the contralateral limb; no partial amputation, gangrene or ulcers; warm, CRT < 2 s; Buerger\'s negative; no bruits or stains')],
    [L('Indications', 'Dead — dry gangrene; Deadly — wet gangrene, spreading cellulitis, osteomyelitis, trauma; Dead loss — paralysis'),
     L('Levels', "partial toe; toe disarticulation; ray; trans-metatarsal; Syme's; trans-tibial; trans-femoral; hip disarticulation"),
     L('Complications', 'haematoma / dehiscence; phantom limb pain; osteomyelitis; stump ulceration; neuroma and osteophytes; psychological'),
     L('Gangrene', 'tissue death due to persistent ischaemia — dry (hard, shrunken, demarcated) vs wet (soft, swollen, infected, no demarcation)', link='ischemic-ulcer'),
     L("Fournier's gangrene", 'necrotising subcutaneous infection of scrotum and perineum'), L('Causes of gangrene', "diabetes; thrombosis / embolism; Raynaud's; thromboangiitis obliterans; trauma"),
     L('Critical limb ischaemia', 'advanced PVD — rest pain and tissue loss', hot=True),
     L('Fontaine', 'I asymptomatic; IIa claudication > 200 m; IIb < 200 m; III rest pain; IV tissue loss'),
     L("Buerger's angle", 'angle at which the leg turns white (normal: pink even at 90°)'), L('ABPI', 'cuff above the ankle, Doppler DP / PT, ratio to brachial pressure'),
     L('Aetiology of PVD', "heavy smoking; thromboangiitis obliterans (Buerger's disease)"),
     L('Treatment of PVD', 'risk factors, exercise, foot care, statins, aspirin; PTA; bypass, endarterectomy, profundaplasty, sympathectomy, amputation', link='peripheral-arterial-disease'),
     L('Angiography', 'disabling claudication, critical ischaemia, refractory to medical treatment; only when an intervention is planned')],
    'Case 26 · 6 steps', 'left below knee amputation', 'viva questions 1–16')))

# ================================================================== CASE 27  Cellulitis (pp. 72-74)
add('cellulitis', note('Cellulitis',
    'cellulitis, leg cellulitis, erysipelas, necrotizing fasciitis, necrotising fasciitis, lymphangitis, skin infection, benzylpenicillin, Augmentin, clindamycin, cloxacillin, Streptococcus pyogenes, Case 27',
    'Case 27 · Cellulitis short case - examination, model presentation and 9 viva Q&As, typed from Surgery Cases Made Easy (book pp. 72-74). The original annotated pages are attached as images.',
    EXAM27, PRES27, QA27, other_block(27, '72-74'),
    [pic(27, 72, 'exam', 'Examination'), pic(27, 72, 'pres', 'Presentation'), pic(27, 73, 'figs', 'Fig 27.1 Upper limb cellulitis and Fig 27.2 Lower limb cellulitis'),
     pic(27, 73, 'qa', 'Q&A 1-5 (definition, organisms, cardinal signs, differentials, erysipelas)'), pic(27, 74, 'qa', 'Q&A 6-9 (treatment, complications, predisposing factors, necrotizing fasciitis)'),
     pic(27, 74, 'figs', 'Fig 27.3 Blister formation and Fig 27.4 Erysipelas'),
     pic(27, 72, None, 'Examination, Presentation'), pic(27, 73, None, 'Figs 27.1-27.2, Q&A 1-5'), pic(27, 74, None, 'Q&A 6-9, Figs 27.3-27.4')]),
  mp('cellulitis', 27, 'Cellulitis', '', trio('cellulitis', [
    L('Area affected', 'level; lower limbs most affected'),
    L('Local inflammation', 'erythema (line of demarcation — sharp in erysipelas; red streaks = lymphangitis); warmth (compare with the other limb); tenderness; oedema (pitting vs non-pitting)', hot=True),
    L('Regional nodes', 'enlarged tender inguinal lymph nodes'), L('Systemic', 'fever (temperature chart); tachycardia'),
    L('Local complications', 'blisters; skin necrosis'), L('Cause', 'foot wounds / interdigital spaces; chronic lymphoedema; immunodeficiency (steroids, diabetes)')],
    [L('Model', 'swelling and erythema of the right leg, indistinct demarcation; warm, tender, pitting ankle oedema; tender right inguinal nodes; febrile, pulse 110/min; no blisters → right leg cellulitis')],
    [L('What is cellulitis', 'spreading non-suppurative bacterial inflammation of skin and subcutaneous tissue'), L('Organisms', 'Streptococcus pyogenes; Staphylococcus aureus'),
     L('Cardinal signs', 'erythema, warmth, oedema, tenderness, loss of function'), L('Differentials', 'erysipelas; DVT; dermatitis; superficial thrombophlebitis; panniculitis'),
     L('Erysipelas', 'erythematous patch with a sharp line of demarcation; usually streptococcal; same treatment'),
     L('Treatment', 'elevation; paracetamol; diclofenac; IV benzylpenicillin (or Augmentin / clindamycin); roxithromycin if multiple allergies; cloxacillin if suppuration', hot=True),
     L('Complications', 'abscess; blisters; skin necrosis; septicaemia and septic shock'), L('Predisposing', 'immunodeficiency (diabetes, steroids); chronic lymphoedema'),
     L('Necrotizing fasciitis', 'mixed aerobic + anaerobic; necrosis including deep fascia; broad spectrum antibiotics, debridement, amputation if necessary')],
    'Case 27 · 6 steps', 'right leg cellulitis', 'viva questions 1–9')))

# ================================================================== CASE 28  Stomas (pp. 75-77)
add('stomas', note('Stomas',
    "stoma, stomas, colostomy, ileostomy, end colostomy, loop ileostomy, defunctioning ileostomy, urostomy, gastrostomy, jejunostomy, caecostomy, Hartman's procedure, Hartmann's, abdominoperineal resection, APR, stomal prolapse, parastomal hernia, stoma site, ostomy bag, Case 28",
    'Case 28 · Stomas short case - examination, model presentation and 6 viva Q&As, typed from Surgery Cases Made Easy (book pp. 75-77). The original annotated pages are attached as images.',
    EXAM28, PRES28, QA28, other_block(28, '75-77'),
    [pic(28, 75, 'exam', 'Examination (with handwritten annotations)'), pic(28, 75, 'figs', 'Fig 28.1 End ileostomy and Fig 28.2 Loop ileostomy'), pic(28, 75, 'pres', 'Presentation'),
     pic(28, 76, 'fig', 'Fig 28.3 Colostomy bag (two-piece and one-piece ostomy bags)'), pic(28, 76, 'qa', 'Q&A 1 (types of stomas)'),
     pic(28, 77, 'qa', 'Q&A 2-6 (colostomy types, indications, colostomy vs ileostomy, site selection, complications)'),
     pic(28, 77, 'fig4', 'Fig 28.4 Stomal prolapse'), pic(28, 77, 'fig5', 'Fig 28.5 Fecal excoriation'), pic(28, 77, 'fig6', 'Fig 28.6 Mucocutaneous separation'),
     pic(28, 75, None, 'Examination, Figs 28.1-28.2, Presentation'), pic(28, 76, None, 'Fig 28.3, Q&A 1'), pic(28, 77, None, 'Q&A 2-6, Figs 28.4-28.6')]),
  mp('stomas', 28, 'Stomas', '', trio('stomas', [
    L('Site and morphology', 'identify the stoma'), L('Functioning?', 'effluent or gas'), L('Effluent', 'consistency, colour, amount'),
    L('Complications', 'offer to remove the colostomy bag with gloved hands', hot=True), L('Previous surgery', 'abdominal scar / perineal scar')],
    [L('Model', "end colostomy at the RIF (as printed); pink healthy mucosa; functioning, moderate faeculent effluent with gas; no bleeding or necrosis; midline laparotomy scar — previous Hartman's or APR; inspect for a perineal scar")],
    [L('Types of stomas', 'input / output; temporary / permanent; by site: gastro-, jejuno-, ileo-, caeco-, colostomy (ascending, transverse, descending, sigmoid), urostomy'),
     L('Colostomy types', 'end; loop; double barrel'),
     L('Indications', "APR — permanent end colostomy; Hartman's — temporary end colostomy; panproctocolectomy (UC / FAP) — permanent end ileostomy; loop ileostomy — protects a distal anastomosis", hot=True),
     L('Colostomy vs ileostomy', 'colostomy flush with the skin, usually LIF, faeculent; ileostomy a spout, RIF, liquid'),
     L('Choosing the site', 'accessible; ≥ 5 cm from the umbilicus; not on skin creases / waist line; not on scars; clear of the ASIS'),
     L('Complications of colostomy', 'early: bleeding, necrosis, suture detachment; late: stenosis, retraction, prolapse, parastomal hernia, fistula, skin excoriation, stoma diarrhoea')],
    'Case 28 · 5 steps', 'end colostomy', 'viva questions 1–6')))

json.dump(built, open(os.path.join(os.path.dirname(__file__), 'built.json'), 'w'), indent=1)
print('built', built)
print('assets now:', len(os.listdir(os.path.join(EXP, 'assets'))))
