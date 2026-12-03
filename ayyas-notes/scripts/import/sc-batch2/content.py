"""Typed text from "Surgery Cases Made Easy for Undergraduates" (Dr Rajith Eranga) - Cases 12, 17, 18, 29, 30, 31, 32.
Faithful to the book. Only obvious spelling typos are corrected (see CORRECTIONS, echoed into import-report.md).
Lists: "- item" = bullet, "Q:" = question line, other lines = paragraph (renderer rules in web/src/components/Rich.tsx)."""

BOOK = 'Surgery Cases Made Easy for Undergraduates (Dr Rajith Eranga)'

# ---- verified with YouTube oEmbed on 2026-12-04 (titles exactly as published) ----
VIDEOS = {
    'ext-fix':  ('e1YB73IuTDc', 'External fixation in orthopaedics - Indication | Types | Working principle | Complications', 'Medigac'),
    'ic-tube':  ('sksE_rug2Es', 'IC tube surgery short case in 10 minutes', 'Dinusha Kodikara'),
    'post-mx':  ('fx_P6xYm5so', 'Post mastectomy management in 7 minutes - Surery short case', 'Dinusha Kodikara'),
    'parotid':  ('t1QC5j5HLkI', 'How To Examine A Parotid Lump In 8 Minutes - Surgery Short Case', 'Dinusha Kodikara'),
    'thy-1':    ('1G-FbiD0Trw', 'Thyroid Examination - Short Case Guide - Dr. Priyantha Maduranga', 'Incision - Surgical Companion'),
    'thy-2':    ('3bfGXmTcQDs', 'How to examine Thyroid Gland By Dr Dinusha Surgey short case', 'Dinusha Kodikara'),
}
def vurl(k): return f'https://youtu.be/{VIDEOS[k][0]}'
def vline(k): i, t, c = VIDEOS[k]; return f'Video: "{t}" - {c} - https://youtu.be/{i}'
def src(case, pp): return f'Source: {BOOK}, Case {case:02d}, pp. {pp}'

# every typo fixed in typed text: (case, as printed, as typed)
CORRECTIONS = [
    (12, 'lymphoedma (x2: examination step 4, presentation)', 'lymphoedema'), (12, 'lymphnodes (x2)', 'lymph nodes'),
    (12, 'dugs', 'drugs'), (12, 'adjuant', 'adjuvant'), (12, 'Cyclophosphomide', 'Cyclophosphamide'),
    (12, '5-Flurouracil', '5-Fluorouracil'), (12, 'Radiatio proctitis', 'Radiation proctitis'),
    (12, 'Abdomins', 'Abdominis'), (12, 'Buttok', 'Buttock'), (12, 'Silicon Prosthesis', 'Silicone Prosthesis'),
    (12, 'Fig 12.1 caption: Lymphoedmea', 'Lymphoedema'),
    (17, 'Sabaseaus cyst', 'Sebaceous cyst'), (17, 'Frey’s / Warthin’s (curly apostrophes)', "Frey's / Warthin's"),
    (18, 'Myelohyoid (x3)', 'Mylohyoid'), (18, 'frenulum lingulae', 'frenulum linguae'), (18, 'lymphnode (x3)', 'lymph node'),
    (18, 'sialedenitis', 'sialadenitis'), (18, 'dialatation', 'dilatation'),
    (29, 'immbolization', 'immobilization'), (29, "Colle's / Colles’ (mixed spellings, incl. Fig 29.3 and 29.6 captions)", "Colles'"),
    (30, '(300) and 900 (degree sign lost in print)', '30° and 90°'), (30, 'planter flexion', 'plantar flexion'),
    (30, 'Achilis', 'Achilles'), (30, 'Austin Moor', 'Austin Moore'),
    (31, 'Llizarov / Llizravo (x4, incl. Fig 31.6 caption)', 'Ilizarov'),
    (32, 'heamothorax', 'haemothorax'), (32, 'thorocotomy', 'thoracotomy'),
]

# things that look clinically doubtful in the book: typed AS PRINTED, flagged in the report only
FLAGS = [
    (17, 'Q3 lists Oncocytoma under malignant parotid tumours; it is usually classed as a benign neoplasm. Typed as printed.'),
    (29, 'Q9/Q10: the definitions of Monteggia and Galeazzi appear swapped relative to standard texts (Monteggia = proximal ulnar shaft fracture + radial head dislocation; Galeazzi = distal radial shaft fracture + distal radioulnar joint dislocation). Typed as printed.'),
    (29, 'Examination step 4 says the fracture is "in radius or ulnar" (ulna). Typed as printed.'),
    (30, 'Q2 Gustilo grading is given by skin-defect size only (IIIa/IIIb by ability to close primarily); standard texts grade by wound size plus soft-tissue damage/contamination. Typed as printed.'),
    (32, 'Q7 thoracotomy criteria (1000 ml initial, 1500 ml in first hour, 200 ml for four hours) differ from commonly quoted ATLS figures (1500 ml initial or 200 ml/h for 2-4 h). Typed as printed.'),
    (32, 'Figure label on book p. 90 reads "Fig 33.4 - IC tube placement"; by sequence it is Fig 32.4. Caption on the image says "Fig 32.4 (printed as Fig 33.4)".'),
    (31, 'Handwritten margin notes on pp. 86-88 (e.g. "Pin loosening", "NV bundle", "Fixator rings") are part of the page images only; they are NOT typed into the note text.'),
]

# ============================ CASE 12  (book pp. 33-35) ============================
EXAM12 = """Examination of a patient who had undergone a mastectomy some time ago is quite different from a patient who had a mastectomy in the same hospital admission. Although some of the steps are common for both cases, there are slight differences.
1. Examine the scar for late wound related complications. Look for hypertrophic scar or keloid formation.
2. Comment on radiotherapy (RT) marks.
3. Examine both breasts and axillae and comment on any palpable lumps or lymph nodes. (Local recurrence?).
4. Ask the patient to straighten both upper limbs and look for lymphoedema of the ipsilateral one.
5. Clinically exclude any intraoperative nerve injuries.
- a. Intercostobrachial nerve - An area of sensory loss over the medial aspect of upper arm.
- b. Long Thoracic nerve - Check for winged scapula (Ask the patient push against a wall/ against resistance and look for elevation of the medial border of the scapula).
- c. Thoracodorsal nerve - Assess Latissimus dorsi (Instruct the patient to cough while feeling the posterior axillary fold).
6. Look for features of metastatic disease.
- a. Palpable scalp lump?
- b. Jaundice?
- c. Enlarged Virchow's node?
- d. Spinal tenderness?
- e. Pleural effusion?
- f. Enlarged liver?"""
PRES12 = """I examined this lady who has undergone a right sided mastectomy 6 months ago. The scar is completely healed and there is no hypertrophic scar or keloid formation. There are no visible radiotherapy marks. There are no palpable lumps or lymph nodes in contralateral breast and axilla. There is no lymphoedema of the ipsilateral upper limb and the right intercostobrachial nerve, long thoracic nerve and thoracodorsal nerve are clinically intact. There are no clinical features suggestive of the metastatic disease."""
QA12 = """Q: What is the difference between a hypertrophic scar and keloid?
Hypertrophic scars are confined to wound margins where as Keloid scars extend beyond wound margins.

Q: How do you manage lymphoedema?
- 1. Limb elevation.
- 2. Massaging.
- 3. Compressive stockings.
- 4. Prophylactic antibiotics (Penicillin).

Q: What are the drugs commonly used for adjuvant chemotherapy?
- 1. Cyclophosphamide (CYC).
- 2. Methotrexate (MTX).
- 3. 5-Fluorouracil (5FU).

Q: What are the side effects of chemotherapy?
- 1. General - Anorexia, Nausea & Vomiting, Metallic taste.
- 2. Skin - Hair loss, Rashes.
- 3. BM - Bone marrow suppression.
- 4. Renal - Cystitis.
- 5. GIT - Oral ulcerations, Diarrhoea.
- 6. Reproductive - Sterility, Mutations.
- 7. Oncogenicity - 20-fold increase of other malignancies!

Q: What are the side effects of radiotherapy?
- 1. General - Tiredness.
- 2. Skin - Desquamation.
- 3. Vessels - Endarteritis obliterans.
- 4. Renal - Cystitis.
- 5. GIT - Radiation proctitis.

Q: What are the methods available for breast reconstruction?
- 1. Tissue flaps.
- i. Latissimus dorsi flap.
- ii. Transverse Rectus Abdominis Musculocutaneous (TRAM) flap.
- iii. Inner thigh / Buttock.
- 2. Oncoplastic techniques.
- i. Bilateral breast reduction.
- ii. Fat injection.
- 3. Silicone Prosthesis."""

# ============================ CASE 17  (book pp. 46-47) ============================
EXAM17 = """1. Examine the lump as usual (Site, Size, Shape, Surface, Consistency, Margins).
2. Look for skin attachment.
3. Look for muscle attachment (Masseter) - Ask the patient to clench the teeth to contract Masseter.
4. Instruct to open the mouth and look for,
- a. Opening of the parotid duct (opposite the 2nd upper molar) - Inflammation or pus?
- b. Bulging of the tonsil of the affected side (Deep lobe of the gland).
5. Assess the integrity of facial nerve (Ask to wrinkle the forehead, close the eyes tightly, blowout the cheeks, and show the teeth).
6. Look for cervical Lymphadenopathy.
7. Offer to palpate the parotid duct for a stone wearing a pair of gloves."""
PRES17 = """There is a hemispherical lump in the right preauricular area which is 2.5 cm in diameter. It is of firm consistency with regular surface and distinct margins. The lump is not attached to skin or underlying Masseter. Facial Nerve is intact and there is no cervical lymphadenopathy. So my clinical diagnosis is a benign parotid tumour most probably a pleomorphic adenoma."""
QA17 = """Q: What are the differential diagnoses for unilateral parotid lump?
- 1. Benign parotid neoplasm.
- 2. Malignant parotid neoplasm.
- 3. Parotid lymph node.
- 4. Sialolithiasis.
- 5. Sialadenitis.
- 6. Sarcoidosis.
- 7. Facial nerve neuroma.
- 8. Outside - Lipoma / Sebaceous cyst / Hypertrophied masseter.

Q: What are the types of benign parotid tumours?
- 1. Pleomorphic adenoma.
- 2. Monomorphic adenoma.
- 3. Adenolymphoma (Warthin's tumour).

Q: What are the types of malignant parotid tumours?
- 1. Mucoepidermoid carcinoma.
- 2. Adenocystic carcinoma.
- 3. Oncocytoma.

Q: What do you know about epidemiology of parotid tumours?
- 1. 80% salivary neoplasms affect the parotid gland.
- 2. 80% of them are benign.
- 3. 80% of the benign parotid neoplasms are pleomorphic adenomas.

Q: What are the clinical features of a malignant lump?
- 1. Pain and recent rapid growth.
- 2. Hard in consistency.
- 3. Irregular surface and ill defined edge.
- 4. Fixed to skin and underlying muscle.
- 5. Facial nerve involvement.

Q: What is the operation for pleomorphic adenoma?
Conservative superficial parotidectomy.

Q: What are the specific complications of parotidectomy?
- 1. Facial nerve palsy.
- 2. Salivary fistula.
- 3. Frey's syndrome (Gustatory sweating)."""

# ============================ CASE 18  (book pp. 48-49) ============================
EXAM18 = """1. Examine the lump as usual (Site, Size, Shape, Surface, Consistency, Margins).
2. Look for skin attachment.
3. Look for muscle attachment (Mylohyoid) - Ask the patient to press the tongue against the hard palate to contract Mylohyoid and look for reduction in mobility of the lump.
4. Instruct to open the mouth and look for the opening of the Submandibular duct (either side of the frenulum linguae) - Inflammation or pus?
5. Look for cervical Lymphadenopathy.
6. Wear gloves & palpate bimanually- If it is submandibular gland it is bimanually palpable.
7. Palpate along the submandibular duct for a stone."""
PRES18 = """There is an oval shaped lump in the right submandibular fossa which is 2 cm x 3 cm in size. It is of firm consistency with regular surface and distinct margins. The lump is not attached to skin, but to the underlying Mylohyoid. There is no cervical lymphadenopathy. The lump is bimanually palpable and I could not feel any stone along the submandibular duct. So my clinical diagnosis is a submandibular gland tumour."""
QA18 = """Q: What are your main differential diagnosis for a lump in the submandibular area?
- 1. Submandibular lymph node.
- 2. Palpable enlarged submandibular gland.
- 3. Other skin lumps (lipomas, sebaceous cysts, dermoids).

Q: What are the common reasons for a palpable enlarged submandibular gland?
- 1. Submandibular sialadenitis and sialectasis.
- 2. Submandibular tumours.

Q: How would you differentiate a submandibular lymph node from a submandibular gland tumour?
- 1. Not bimanually palpable.
- 2. Not attached to Mylohyoid.
- 3. Can be delivered to cheek, past the lower border of the jaw!

Q: What is sialectasis?
Irregular dilatation and stenosis of the intraductular duct system due to recurrent infection.

Q: What is the presentation of submandibular calculi?
- 1. Pain while seeing or thinking of food.
- 2. Referred pain in the tongue (Lingual colic).
- 3. Lump increases in size during meals.
- 4. Duct is inflamed & swollen.

Q: Why submandibular gland is commonly affected by calculi in contrast to Parotid?
- 1. Longer duct.
- 2. Thick secretions.
- 3. Drains upwards (Against gravity).

Q: What are the radiological investigations done to visualize submandibular calculi?
- 1. Intraoral plain X-ray.
- 2. Submandibular sialogram.

Q: What is the treatment?
- 1. If the stone is within the intraglandular ducts - Submandibular sialadenectomy.
- 2. If the stone can be felt - Stone is removed under LA & the duct is kept open.

Q: What are the nerves that can be damaged during submandibular sialadenectomy?
- 1. Marginal mandibular branch of the facial nerve.
- 2. Lingual nerve.
- 3. Hypoglossal nerve.

Q: How many salivary calculi are radio-opaque?
80%."""

# ============================ CASE 29  (book pp. 78-81) ============================
EXAM29 = """You may be shown a patient who is having a POP cast and asked to comment. Be prepared to discuss the indications, advantages and complications of POP casts.
1. First identify whether it is a complete POP cast or an incomplete one (Backslab).
2. Then identify whether it is an above elbow POP cast or a below elbow cast.
3. If it is a below elbow POP cast, there are two main possibilities,
- a. Colles' POP cast
- i. Ball of the thumb is not incorporated.
- ii. Forearm is pronated and the wrist is semiflexed & ulnar deviated.
- b. Scaphoid POP cast
- i. Ball of the thumb is incorporated.
- ii. The hand is held in "Glass holding position".
4. If it is an above elbow POP cast, it usually indicates a fracture in radius or ulnar (forearm is semipronated and elbow is flexed to 90 degrees).
5. Exclude compartment syndrome
- i. Check for active finger movements.
- ii. Check for pain in passive finger extension.
- iii. Check whether fingers are pink in colour and warm.
- iv. Check capillary refilling time (CRFT)."""
PRES29 = """Patient is having a below elbow complete POP cast down to midpalm without incorporating the heads of metacarpals of the fingers or the ball of the thumb. The forearm is held in semiprone position and the wrist is semiflexed and ulnar deviated. So this is a Colles' POP.

He can move the fingers actively without any pain and there is no pain to passive extension of fingers. Tips of the fingers are pink in colour and capillary refilling time is less than two seconds."""
QA29 = """Q: What is Colles' fracture?
It is an extra-articular transverse fracture involving the distal end of the radius within 2.5cm from the distal articular surface with distal segment is displaced & angulated posterolaterally, driven proximally and supinated.
It usually occurs in elderly postmenopausal women when falling on out-stretched hand.

Q: What is Smith's fracture?
It is a reversed Colles' fracture. In contrast to Colles' fracture, the distal fragment gets displaced anteriorly.

Q: How do you reduce Colles' fracture before applying the POP cast?
Displaced fracture segment is manipulated under anesthesia (GA or Hematoma block). Distal fragment is disimpacted, palmarflexed and ulnar deviated. Then the forearm is kept semipronated and a POP cast is applied from below elbow down to midpalm without incorporating the ball of the thumb or the metacarpal heads of the fingers.

Q: Does it comply with the law of fracture immobilization?
No. As a rule when immobilizing fractures the two adjacent joints should be immobilized. But the Colles' fracture is an exception in which the proximal joint (elbow) is not immobilized.

Q: What are the complications of Colles' fracture?
Early
- 1. Vascular damage (Volkman's ischemic contracture).
- 2. Nerve damage (Median nerve).
Late
- 1. Malunion.
- 2. Carpal Tunnel Syndrome (CTS).
- 3. Rupture of Extensor Pollicis Longus tendon.
- 4. Joint stiffness.
- 5. Reflex sympathetic dystrophy (Sudeck's atrophy).

Q: How do you clinically detect a fracture scaphoid?
Wrist is swollen & painful and the patient has a severe tenderness on applying deep pressure over the anatomical snuffbox.

Q: What are the important concepts in scaphoid fracture imaging?
The fracture line may not be visible in early stages. So the fracture should be re-radiographed in two weeks and treatment should be commenced if clinically suspected.

Q: What is the specific complication of scaphoid fracture?
Avascular necrosis of the proximal fragment.

Q: What is Monteggia fracture?
It is a fracture involving distal shaft of the Ulnar associated with dislocation of superior radioulnar joint.

Q: What is Galeazzi fracture?
It is a fracture involving proximal shaft of the Radius associated with dislocation of inferior radioulnar joint.

Q: What is POP stands for?
Plaster of Paris which consists of muslin strip impregnated with anhydrous Calcium Sulphate. On addition of water an exothermic reaction occurs and Calcium Sulphate becomes hydrated & rapidly sets.

Q: What are the complications of POP?
- 1. Compartment syndrome & vascular compression due to tight cast.
- 2. Pressure sores.
- 3. Abrasions on removal.
- 4. Allergy reaction.

Q: What are the advantages of newer cast materials?
- 1. Lighter.
- 2. Stronger.
- 3. Waterproof.
- 4. More radiolucent.

Q: What is "Compartment syndrome"?
It is defined as elevated pressure within a closed fascial compartment which in turn results in vascular compromise and tissue ischemia.

Q: What is the treatment for compartment syndrome?
Immediate fasciotomy to decompress the compartment is the choice. If having a POP cast bivalve the cast in full length distal to proximal using an oscillatory saw."""

# ============================ CASE 30  (book pp. 82-85) ============================
EXAM30 = """You may be shown a patient who is having a POP cast and asked to comment. Be prepared to discuss the indications, advantages and complications of POP casts.
1. First identify whether it is a complete POP cast or an incomplete one (Backslab).
2. Then identify whether it is an above knee POP cast, a POP cylinder or a POP boot.
3. Following features may help you identifying it.
- a. Above Knee POP (# Tibia & Fibula)
- i. It involves from groin to heads of metatarsals of toes.
- ii. Knee is kept slightly flexed (30°) and the ankle is held in flexed to 90°.
- iii. Look for a window in that POP cast which will usually indicate an open fracture tibia.
- b. POP Cylinder (# Patella)
- i. It extends from mid-thigh downwards and involves only the knee joint, not the ankle joint.
- ii. It is indicated in fractured patella and patellar ligament injury.
- c. POP Boot (# Ankle)
- i. Runs from tibial tuberosity to heads of metatarsals.
- ii. Ankle is flexed to 90° (But held in plantar flexion when Achilles tendon is damaged).
- iii. Indicated in malleoli fracture and collateral ligament injury of ankle.
- d. Non rotator POP Boot (# Neck of Femur)
This is indicated in conservative management of fracture neck of femur with tibial skeletal traction.
4. Exclude compartment syndrome
- i. Check active toe movements.
- ii. Check pain in passive toe extension.
- iii. Check whether toes are pink in colour and warm.
- iv. Check capillary refilling time."""
PRES30 = """Patient is having an above ankle complete POP cast from groin down to the heads of metatarsals of toes on left lower limb. Metatarso-phalangeal joints are not incorporated. Knee is kept slightly flexed and ankle is held in 90° of flexion. There is a window over the anterior aspect of the left tibia.

He can move the toes actively without any pain and there is no pain to passive extension of toes. Tips of the toes are pink in colour and capillary refilling time is less than two seconds. So my probable diagnosis is he has had an open fracture tibia."""
QA30 = """Q: What are the three steps in fracture management?
- 1. Reduction when necessary.
- 2. Immobilization when necessary.
- 3. Rehabilitation always.

Q: How do you classify open fractures?
Using the Gustilo Classification.
- Gustilo I - Skin defect less than 1cm.
- Gustilo II - Skin defect between 1-10cm.
- Gustilo IIIa - Skin defect > 10cm & Primary approximation is feasible.
- Gustilo IIIb - Skin defect > 10cm & Primary approximation is not feasible.
- Gustilo IIIc - Any open fracture associated with a major vascular injury.

Q: How do you manage an open tibial fracture?
- 1. Wound is kept covered with sterile dressing until the patient is transferred to the OT.
- 2. Skin wound is explored to see the full extent.
- 3. Wound is thoroughly washed with large amounts of Normal Saline.
- 4. Wound is cleaned with Povidone iodine.
- 5. All the devitalized tissue is excised (thorough debridement).
- 6. Apply an external fixator or an above knee POP cast with a window.
- 7. Do not suture the skin of wound and allow it to heal by secondary intention.
- 8. Later close the wound with skin grafts/ flaps.

Q: How do you apply the POP for open tibial fracture?
POP is applied extending from the groin to metatarsal heads without incorporating metatarsophalangeal joints. Anterior superior iliac spine, Patella and the tip of the second toe should be in one straight line. To achieve that knee is slightly flexed and the ankle is flexed to 90 degrees. A window is cut over the wound of the open fracture to allow cleaning and dressing.

Q: What are the advantages of external fixator over above knee POP in the management of an open tibial fracture?
- 1. Allow early mobilization.
- 2. Allow skin grafting.

Q: What are the types of patella fractures?
- 1. Undisplaced linear fracture.
- 2. Comminuted fracture.
- 3. Displaced transverse fracture.

Q: How do you manage each of them?
- 1. Undisplaced linear fracture - POP cylinder for 6 weeks.
- 2. Comminuted fracture - Patellectomy.
- 3. Displaced transverse fracture - Open reduction and internal fixation with tension band wiring.

Q: What is the use of non rotating boot?
It is used in the conservative management of extracapsular fractures of neck of the femur.

Q: What are the other methods of managing fracture neck of femur?
Intracapsular fractures
- 1. Lag screws (Young).
- 2. Austin Moore Hemiarthroplasty (Elderly).
Extracapsular fractures
- 3. Dynamic Hip Screws (DHS).
- 4. Non rotator boot with sliding skeletal traction using a tibial pin.

Q: What is the classification used to describe the types of ankle fractures?
Weber's classification."""

# ============================ CASE 31  (book pp. 86-88) ============================
EXAM31 = """You may be shown a patient who is having an external fixator in situ and asked to comment. Be prepared to discuss the indications, advantages and complications of external fixators.
1. Identify the type of external fixator.
2. Comment on the bones involved and the probable fracture site.
3. Look for shortening of the affected limb, areas of bony loss, wounds and skin grafted sites.
4. Look for pin site infection.
5. Offer to assess the joint stiffness."""
PRES31 = """This patient is having a unilateral frame type external fixator on the left lower limb probably due to underlying fracture shaft of the tibia. There is an area of bony loss in the middle of the shaft of the left tibia but no apparent shortening of the left leg. There is a superficial ulcer with healthy granulation tissue over the fracture site which is ready for skin grafting. No sign of pin site infection and he can move the affected lower limb without any pain."""
QA31 = """Q: What are the main two types of external fixators (EF)?
- 1. Unilateral frame.
- 2. Cylindrical frame (Ilizarov).

Q: What is unilateral frame?
Screw threaded half pins are inserted from one side of the bone and they are anchored to a rigid external bar.

Q: What is Ilizarov frame?
Thin transfixation wires are inserted through the bone and they are attached to fixator rings which are interconnected by longitudinal metal rods.

Q: What are the types of internal fixators (IF) you know of?
- 1. Plate & Screws.
- 2. Intramedullary nails (K nails).
- 3. Compression screw plates.

Q: What are the indications for external fixators?
- 1. For severe open fractures in tibia (Gustilo 3b ,3c).
- 2. For open fractures with bony loss.
- 3. For closed fractures with severe soft tissue injury.
- 4. For compartment syndrome after fasciotomy.
- 5. As an adjunct to internal fixation.
- 6. For unstable pelvic fractures (in damage control surgery).
- 7. For limb lengthening & bone transport.

Q: What are the advantages of EF over POP?
- 1. More comfortable.
- 2. Early Mobilization possible.
- 3. Less joint stiffness & DVT risk.
- 4. Allow management of other injuries/ wounds.
- 5. Allow skin grafting.

Q: What are the advantages of EF over IF?
- 1. Can use in open or infected fractures.
- 2. Less expensive.
- 3. Need less expertise.

Q: What are the complications of EF?
- 1. Pin site infection.
- 2. Pin loosening.
- 3. Non union.
- 4. Neurovascular damage.
- 5. Chronic pain.
- 6. Joint stiffness."""

# ============================ CASE 32  (book pp. 89-91) ============================
EXAM32 = """You may be shown a patient who is having an IC tube inserted and asked to do relevant examination & comment. In case of a left sided IC tube, inspect the drain and tube from the left side and approach the patient from the right side (as usual) for the rest of the examination.
1. Inspect the IC tube & drain carefully and comment on its side, volume and colour of the drainage.
2. Check whether it is functioning (look for the swinging movements of the fluid column. If not swinging, ask the patient to cough).
3. Palpate around the site of insertion of the IC tube and look for surgical emphysema.
4. Auscultate the lungs and look for lung re-expansion."""
PRES32 = """This patient is having an IC tube inserted to left side of the chest and it is functioning. The drain contains 150ml of blood stained fluid. There is subcutaneous emphysema. Breath sounds are reduced over left lower zone."""
QA32 = """Q: What are the Indications to insert an IC tube?
- 1. Drainage of haemothorax,
- 2. Drainage of Empyema (Pyothorax).
- 3. Drainage of large pneumothorax.
- 4. Drainage of large pleural effusion.
- 5. Flail chest / pulmonary contusion requiring ventilator support.
- 6. Prophylactically in a patient with chest trauma before transportation.

Q: What are the contraindications to insert an IC tube?
- 1. Infection over the insertion site.
- 2. Uncontrolled bleeding diathesis.

Q: What is the site of insertion?
At the safe triangle (Between the anterior axillary line, mid axillary line and the upper border of the fifth rib).

Q: Briefly describe the procedure of insertion.
- 1. Take informed consent.
- 2. Obtain the pre-procedure chest X-ray.
- 3. Mark the site of insertion in safe triangle.
- 4. Position the patient-supine with elevated head, and ask the patient to put the arm over the head to open up the ribs.
- 5. Clean and drape the patient.
- 6. Anesthetize with 2% Lignocaine down to the parietal pleura.
- 7. Make a small incision close to upper border of fifth rib.
- 8. Extend the tract using an artery forcep and enter the pleural cavity puncturing the parietal pleura.
- 9. Insert a finger and confirm the entry to the pleural cavity.
- 10. Insert the IC tube and connect to the underwater sealed chest drain.
- 11. Suture the tube with non-absorbable sutures.
- 12. Obtain the post-procedure Chest X-ray.

Q: Briefly describe the after care in the ward.
- 1. Keep the patient propped up.
- 2. Keep the bottle at a lower level.
- 3. Look for fluid swing.
- 4. Check the amount and colour of the fluid or check for bubbling in case of a pneumothorax.
- 5. Reassess patient's clinical state (RR, chest expansion, percussion, air entry)
- 6. Never clamp the tube.

Q: What could be the reasons if the fluid level does not swing with respiration?
- 1. Malposition of the tube.
- 2. Obstructed tube - Blood clot.
- 3. Kinked tube - too long tube.

Q: When a thoracotomy is indicated?
- 1. Initial drainage more than 1000ml (in trauma).
- 2. Drainage is more than 1500ml in first hour.
- 3. Drainage is more than 200ml for four consecutive hours.

Q: When to remove the IC tube?
- 1. Hydrothorax - When the drainage is minimal (<20ml/24h).
- 2. Pneumothorax - When the bubbling is stopped even with coughing.
- 3. Radiological evidence of fully expanded lungs."""
