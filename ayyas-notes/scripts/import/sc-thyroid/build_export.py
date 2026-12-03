"""Re-runnable: builds export/ notes+maps+assets for Case 08 (thyroid exam) and Case 09 (thyroidectomy post-op).
Needs export/_sc_pages/*.jpg (rendered + cropped, see README in report) and the source PDF path as argv[1].
Optional argv[2] = video URL (omit while pending)."""
import json, hashlib, shutil, sys, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
EXP = os.path.join(ROOT, 'export'); PG = os.path.join(EXP, '_sc_pages')
PDF = sys.argv[1] if len(sys.argv) > 1 else None
VIDEO = sys.argv[2] if len(sys.argv) > 2 else ''

def asset(path):
    b = open(path, 'rb').read(); i = hashlib.md5(b).hexdigest()
    ext = path.rsplit('.', 1)[1]; shutil.copyfile(path, os.path.join(EXP, 'assets', f'{i}.{ext}')); return i

def img(file, cap, case, page):
    return {'id': asset(os.path.join(PG, file)), 'caption': cap, 'credit': f'Surgery Cases Made Easy for Undergraduates (Dr Rajith Eranga), Case {case}, p. {page}'}

old = json.load(open(os.path.join(EXP, 'notes', 'thyroid-examination.json'), encoding='utf8'))
OLD_IMAGES = old.get('_legacy_images') or old['images']          # keep original scans + credits
OLD_IMAGES = [i for i in OLD_IMAGES if i['caption'].startswith('Image ')] or OLD_IMAGES

# ---------------- CASE 08 ----------------
exam8 = """Greet the patient and take consent. Make sure you have enough space behind the patient's chair before proceeding with the examination.

Examine from front
- Inspect — offer a glass of water and ask the patient to swallow on command; look for the lump moving upwards with deglutition. Observe from the side.
- Only if the lump is small and in the midline, ask the patient to put the tongue out while stabilizing the jaw and look for the lump moving upwards.
- Look for scars (previous lobectomy scar) and dilated neck veins.
- Only if the lump is a large one, elicit Pemberton's sign.

Then go to the back of the patient
- Palpate the thyroid gland from behind. Examine using one hand at a time while stabilizing the gland with the other. Feel for the consistency and nodularity of the gland.
- Examine for cervical lymphadenopathy.

Come back to the front of the patient and look for
- Tracheal deviation — feel along the trachea downwards.
- Retrosternal extension — check whether you can feel the lower border of the gland while the patient is asked to swallow. If you cannot, percuss to elicit retrosternal dullness.
- Displaced carotid pulsation — check both carotid pulses, one at a time.
- Bruit — auscultate over the right upper lobe.

Examine for thyroid eye signs and hands
- Look for exophthalmos (see from behind), lid retraction, lid lag and ophthalmoplegia.
- Look for sweaty hands, tachycardia (radial pulse), fine tremors."""
pres8 = """This patient is having a lump in the antero-inferior aspect of the neck which moves up with deglutition. There are no visible surgical scars in the neck or dilated neck veins and Pemberton's sign is negative. Lump is firm in consistency and its surface is nodular with a prominent nodule in the right upper lobe. There is no cervical lymphadenopathy. Its lower border can be felt, trachea is deviated to the left side and the right carotid pulse is deviated posterolaterally. There is no bruit. She is clinically euthyroid and there are no thyroid eye signs.

So my probable diagnosis is a clinically euthyroid longstanding multinodular goiter (MNG) without retrosternal extension. I would like to investigate her with a thyroid profile, USS neck and FNAC of the prominent nodule to decide on further management."""
qa8 = """Q: What are the causes for diffuse thyroid enlargement?
- Simple colloid goiter.
- Thyroiditis.
- Grave's disease.

Q: What are the differential diagnosis for a solitary nodule of thyroid (SNT)?
- Prominent nodule of a MNG.
- Hemorrhage into a colloid cyst.
- Thyroid adenoma.
- Thyroid carcinoma.
- Foci of thyroiditis.

Q: What would be the next management option, if the histology of a SNT comes as follicular neoplasm?
Thyroid lobectomy and look for the histology to decide on further management. If the histology is malignant, other lobe is also removed later.

Q: Where would you auscultate for a bruit?
Over the right upper lobe laterally while patient is holding the breath.

Q: What is the significance of a thyroid bruit?
It indicates the increased vascularity of the gland (hyperdynamic circulation) - seen in Grave's disease.

Q: What are the compressive features?
- Nocturnal dyspnea and cough.
- Recent onset dysphagia.
- Deviated trachea.
- Displaced carotid pulse.

Q: What are the features of retrosternal extension?
- Distended neck veins.
- Positive Pemberton's sign.
- Lower border of the goiter cannot be felt.
- Retrosternal dullness.

Q: What are the malignant features?
- Recent rapid enlargement.
- Recent voice change (Hoarseness).
- Hard in consistency.
- Cervical lymphadenopathy.
- Irregular margins.
- Multiple attachments.

Q: What are thyroid eye signs?
- Lid lag.
- Lid retraction.
- Exophthalmos.
- Proptosis.
- Ophthalmoplegia.

Q: How do you identify a thyroglossal cyst?
It moves upward with deglutition as well as with the protrusion of the tongue when the jaw is fixed. Being in midline differentiates it from goiters.

Q: Why do we have to excise thyroglossal cysts?
- Cosmetically unacceptable.
- Prone to get infected.
- May undergo malignant transformation.

Q: What is the surgical procedure for a thyroglossal cyst?
Sistrunk procedure (Complete excision of the cyst and its tract together with the middle part of the body of the hyoid bone).

Q: What are the indications for thyroidectomy for a multinodular goiter (MNG)?
- Cosmetically unacceptable (Patient's wish).
- Compressive symptoms.
- Secondary thyrotoxicosis.
- Suspected or proven malignancy."""
vid_line = (f"Video — \"Thyroid Examination - Short Case Guide\" (Dr. Priyantha Maduranga): a full walkthrough of the thyroid short case.\n{VIDEO}" if VIDEO
            else "Video — \"Thyroid Examination - Short Case Guide\" (Dr. Priyantha Maduranga): link to be added (URL not yet supplied).")
other8 = vid_line + "\n\nSource: Surgery Cases Made Easy for Undergraduates (Dr Rajith Eranga), Case 08, pp. 21-24\nThe original annotated book pages are attached as images (full pages 21-24 plus section crops) — tap any to view full size. The full source PDF (pp. 21-26) is attached at the end."
C8 = 'Surgery Cases Made Easy for Undergraduates (Dr Rajith Eranga), Case 08'
imgs8 = [
 img('p21_exam.jpg', 'Book page 21 — Examination (Case 08)', '08', 21),
 img('p21_pres.jpg', 'Book page 21 — Presentation (Case 08)', '08', 21),
 img('p22_figs.jpg', 'Book page 22 — Fig 8.1 Diffuse goiter (Grave\'s disease) and Fig 8.2 Multinodular goiter (MNG)', '08', 22),
 img('p24_figs.jpg', 'Book page 24 — Fig 8.3 Solitary thyroid nodule (STN) and Fig 8.4 Thyroglossal cyst', '08', 24),
 img('p22_qa.jpg', 'Book page 22 — Q&A 1-2 (diffuse enlargement, SNT differentials)', '08', 22),
 img('p23_qa.jpg', 'Book page 23 — Q&A 3-10', '08', 23),
 img('p24_qa.jpg', 'Book page 24 — Q&A 11-13 (thyroglossal cyst, Sistrunk, indications for thyroidectomy in MNG)', '08', 24),
 img('p21.jpg', 'Book page 21 (full) — Case 08 Examination + Presentation', '08', 21),
 img('p22.jpg', 'Book page 22 (full) — Figs 8.1, 8.2 and Q&A 1-2', '08', 22),
 img('p23.jpg', 'Book page 23 (full) — Q&A 3-10', '08', 23),
 img('p24.jpg', 'Book page 24 (full) — Q&A 11-13, Figs 8.3 and 8.4', '08', 24),
] + OLD_IMAGES
if PDF:
    imgs8.append({'id': asset(PDF), 'caption': 'Source PDF — Surgery Cases Made Easy, Cases 08-09 (book pages 21-26)', 'credit': 'Surgery Cases Made Easy for Undergraduates (Dr Rajith Eranga), Cases 08-09, pp. 21-26'})
note8 = {
 'aliases': 'thyroid exam, goitre, goiter, MNG, multinodular goitre, solitary thyroid nodule, SNT, thyroglossal cyst, Graves, Pemberton\'s sign, retrosternal goitre, Sistrunk',
 'definition': 'Case 08 · Thyroid examination short case — examination sequence, model presentation and 13 viva Q&As, typed from Surgery Cases Made Easy. The original annotated book pages are attached as images.',
 'examination': exam8, 'presentation': pres8, 'qa': qa8, 'other': other8,
 'images': imgs8, 'system': 'Surgery', 'title': 'Thyroid examination'}

# ---------------- CASE 09 ----------------
exam9 = """- Look for stridor.
- Talk to the patient and ask how she feels now and look for hoarseness of voice.
- Ask the patient when the drainage was last emptied and comment on its colour and volume and check whether it is functioning.
- Inspect / Offer to inspect the scar.
- Elicit Chvostek's sign to detect hypocalcaemia."""
pres9 = "I examined this patient who had undergone a thyroidectomy one day before. Her general condition is good and has no stridor or hoarseness of voice. The drain has been last emptied eight hours before and it has about 2ml of drainage and is functioning. Chvostek's sign is negative. I would like to remove the dressing to inspect the surgical scar."
qa9 = """Q: What are the specific complications of thyroidectomy?
- Hemorrhage - primary & reactionary.
- Nerve injuries - recurrent laryngeal & external branch of the superior laryngeal nerves.
- Hypocalcaemia.
- Thyrotoxic crisis.
- Hypothyroidism.

Q: What are the causes for stridor?
- Bilateral partial recurrent laryngeal nerve injury.
- Tracheomalacia.
- Reactionary hemorrhage.
- Hypocalcaemia.

Q: How does a reactionary hemorrhage cause stridor?
Haematoma compresses veins leading to laryngeal oedema secondarily.

Q: What are the effects of different types of recurrent laryngeal nerves injuries?
- Unilateral partial - Asymptomatic.
- Unilateral complete - Hoarseness of voice.
- Bilateral partial - Severe stridor.
- Bilateral complete - Aphonia.

Q: How do you clinically detect hypocalcaemia?
- Circumoral paresthesia.
- Trousseau's sign.
- Chvostek's sign.
- Late - Carpo-pedal spasms, tetany, laryngeal oedema.

Q: What is the treatment?
IV 10% Calcium Gluconate 10ml over 10 mins."""
other9 = "Source: Surgery Cases Made Easy for Undergraduates (Dr Rajith Eranga), Case 09, pp. 25-26\nThe original annotated book pages are attached as images (full pages 25-26 plus section and figure crops) — tap any to view full size.\nSee also the Thyroid examination card (Case 08), which carries the source PDF."
imgs9 = [
 img('p25_exam.jpg', 'Book page 25 — Examination (Case 09)', '09', 25),
 img('p25_pres.jpg', 'Book page 25 — Presentation (Case 09)', '09', 25),
 img('p25_figs.jpg', 'Book page 25 — Fig 9.1 Drain inserted after thyroidectomy and Fig 9.2 Scar of collar incision', '09', 25),
 img('p26_qa.jpg', 'Book page 26 — Q&A 1-6 (complications, stridor, RLN injury, hypocalcaemia, treatment)', '09', 26),
 img('p26_fig93.jpg', "Book page 26 — Fig 9.3 Chvostek's sign", '09', 26),
 img('p26_fig94.jpg', "Book page 26 — Fig 9.4 Trousseau's sign", '09', 26),
 img('p25.jpg', 'Book page 25 (full) — Case 09 Examination + Presentation, Figs 9.1 and 9.2', '09', 25),
 img('p26.jpg', "Book page 26 (full) — Q&A 1-6, Figs 9.3 and 9.4", '09', 26),
]
note9 = {
 'aliases': 'post-thyroidectomy, thyroidectomy post-op, Chvostek, Trousseau, hypocalcaemia, reactionary haemorrhage, recurrent laryngeal nerve injury',
 'definition': 'Case 09 · Thyroidectomy post-operative short case — what to check on the ward round (stridor, voice, drain, scar, Chvostek\'s sign), model presentation and 6 viva Q&As, typed from Surgery Cases Made Easy.',
 'examination': exam9, 'presentation': pres9, 'qa': qa9, 'other': other9,
 'images': imgs9, 'system': 'Surgery', 'title': 'Thyroidectomy post-operative'}

# ---------------- MAPS ----------------
TEAL, BLUE, PURPLE, ORANGE, PINK, VID = '#0b7a75', '#2563c9', '#7a3fd1', '#d4570f', '#be2f5d', '#147a8a'
L = lambda label, note=None, **k: {'label': label, **({'note': note} if note else {}), **k}
video = {'color': VID, 'label': '▶ Short-case video walkthrough', 'note': 'tap to watch — Dr Priyantha Maduranga' if VIDEO else 'video link pending — to be added'}
if VIDEO: video['href'] = VIDEO
map8 = {'legend': 'Case 08 from Surgery Cases Made Easy. Tap a branch to open the thyroid examination card (examination, presentation, Q&A and the original book pages).',
 'order': 9, 'subtitle': 'examine · present · viva', 'system': 'Surgery', 'title': 'Short case: Thyroid examination',
 'tree': {'eyebrow': 'Short case', 'label': 'Thyroid examination', 'link': 'thyroid-examination', 'children': [
  {'color': TEAL, 'label': 'Examination', 'sub': 'front → back → front → eyes & hands', 'link': 'thyroid-examination', 'children': [
    L('From the front', 'swallow with water (observe from side); tongue protrusion only if small midline lump; scars + dilated neck veins; Pemberton\'s sign only if large'),
    L('From behind', 'palpate each lobe (one hand at a time) — consistency & nodularity; cervical lymphadenopathy'),
    L('Back to the front', 'tracheal deviation; retrosternal extension (lower border / percuss); displaced carotid pulsation; bruit over right upper lobe'),
    L('Eyes + hands', 'exophthalmos, lid retraction, lid lag, ophthalmoplegia; sweaty hands, tachycardia, fine tremors')]},
  {'color': BLUE, 'label': 'Presentation', 'sub': 'clinically euthyroid MNG', 'link': 'thyroid-examination', 'children': [
    L('Findings', 'antero-inferior lump moving with deglutition; firm, nodular, prominent nodule right upper lobe; lower border felt; trachea deviated left; right carotid displaced posterolaterally; no bruit, no LN, no eye signs'),
    L('Probable diagnosis', 'clinically euthyroid longstanding multinodular goiter (MNG) without retrosternal extension'),
    L('Investigations', 'thyroid profile, USS neck, FNAC of the prominent nodule')]},
  {'color': PURPLE, 'label': 'Q&A', 'sub': 'viva questions 1–10', 'link': 'thyroid-examination', 'children': [
    L('Causes of diffuse enlargement', 'simple colloid goiter, thyroiditis, Grave\'s disease'),
    L('SNT differentials', 'prominent nodule of MNG, haemorrhage into colloid cyst, adenoma, carcinoma, foci of thyroiditis'),
    L('Follicular neoplasm', 'thyroid lobectomy → histology; if malignant, remove the other lobe later'),
    L('Bruit', 'right upper lobe laterally, breath held; increased vascularity (Grave\'s)'),
    L('Compressive features', 'nocturnal dyspnoea & cough, recent dysphagia, deviated trachea, displaced carotid pulse'),
    L('Retrosternal extension', 'distended neck veins, positive Pemberton\'s, lower border not felt, retrosternal dullness'),
    L('Malignant features', 'rapid enlargement, hoarseness, hard, cervical LN, irregular margins, multiple attachments'),
    L('Thyroid eye signs', 'lid lag, lid retraction, exophthalmos, proptosis, ophthalmoplegia')]},
  {'color': ORANGE, 'label': 'Thyroglossal cyst', 'sub': 'viva questions 10–12', 'link': 'thyroid-examination', 'children': [
    L('Identify', 'moves up with deglutition AND tongue protrusion (jaw fixed); midline — differentiates from goitre'),
    L('Why excise', 'cosmetically unacceptable, prone to infection, may turn malignant'),
    L('Sistrunk procedure', 'complete excision of cyst + tract with the middle part of the body of the hyoid bone', hot=True)]},
  {'color': PINK, 'label': 'Thyroidectomy indications (MNG)', 'sub': 'viva question 13', 'link': 'thyroid-examination', 'children': [
    L('Cosmetic', 'unacceptable — patient\'s wish'), L('Compressive symptoms'), L('Secondary thyrotoxicosis'), L('Suspected or proven malignancy')]},
  video]}}
map9 = {'legend': 'Case 09 from Surgery Cases Made Easy. Tap a branch to open the post-thyroidectomy card.', 'order': 10,
 'subtitle': 'check · present · viva', 'system': 'Surgery', 'title': 'Short case: Thyroidectomy post-op',
 'tree': {'eyebrow': 'Short case', 'label': 'Thyroidectomy post-op', 'link': 'thyroidectomy-post-op', 'children': [
  {'color': TEAL, 'label': 'Examination', 'sub': '5 steps', 'link': 'thyroidectomy-post-op', 'children': [
    L('Stridor'), L('Voice', 'talk to the patient — hoarseness?'), L('Drain', 'when last emptied, colour, volume, functioning?'),
    L('Scar', 'inspect / offer to inspect'), L('Chvostek\'s sign', 'to detect hypocalcaemia')]},
  {'color': BLUE, 'label': 'Presentation', 'link': 'thyroidectomy-post-op', 'children': [
    L('Model', 'thyroidectomy one day before; GC good; no stridor/hoarseness; drain emptied 8 h ago, ~2 ml, functioning; Chvostek\'s negative; would remove dressing to inspect scar')]},
  {'color': PINK, 'label': 'Complications', 'link': 'thyroidectomy-post-op', 'children': [
    L('Haemorrhage', 'primary & reactionary'), L('Nerve injuries', 'recurrent laryngeal & external branch of superior laryngeal'),
    L('Hypocalcaemia'), L('Thyrotoxic crisis'), L('Hypothyroidism')]},
  {'color': ORANGE, 'label': 'Stridor causes', 'link': 'thyroidectomy-post-op', 'children': [
    L('Bilateral partial RLN injury'), L('Tracheomalacia'), L('Reactionary haemorrhage', 'haematoma compresses veins → secondary laryngeal oedema', hot=True), L('Hypocalcaemia')]},
  {'color': PURPLE, 'label': 'RLN injury effects', 'link': 'thyroidectomy-post-op', 'children': [
    L('Unilateral partial', 'asymptomatic'), L('Unilateral complete', 'hoarseness of voice'), L('Bilateral partial', 'severe stridor'), L('Bilateral complete', 'aphonia')]},
  {'color': VID, 'label': 'Hypocalcaemia', 'sub': 'signs + treatment', 'link': 'thyroidectomy-post-op', 'children': [
    L('Circumoral paraesthesia'), L('Trousseau\'s sign'), L('Chvostek\'s sign'), L('Late', 'carpo-pedal spasm, tetany, laryngeal oedema'),
    L('Treatment', 'IV 10% calcium gluconate 10 ml over 10 min', hot=True)]}]}}

def w(p, d): json.dump(d, open(os.path.join(EXP, p), 'w', encoding='utf8'), ensure_ascii=False, indent=2, sort_keys=True)
w('notes/thyroid-examination.json', note8); w('notes/thyroidectomy-post-op.json', note9)
w('maps/thyroid-examination.json', map8); w('maps/thyroidectomy-post-op.json', map9)
print('built', len(imgs8), 'images on case 08,', len(imgs9), 'on case 09')
