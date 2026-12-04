"""Typed text from "Surgery Cases Made Easy for Undergraduates" (Dr Rajith Eranga) - Cases 20-28 (book pp. 53-77).
Faithful to the book. Only obvious spelling typos are corrected (see CORRECTIONS, echoed into import-report.md).
Lists: "- item" = bullet, "Q:" = question line, other lines = paragraph (renderer rules in web/src/components/Rich.tsx)."""
BOOK = 'Surgery Cases Made Easy for Undergraduates (Dr Rajith Eranga)'
def src(case, pp): return f'Source: {BOOK}, Case {case:02d}, pp. {pp}'

CORRECTIONS = [
    (20, 'coexsisting (x3), vericocele / vericocle', 'coexisting, varicocele'), (20, 'Fig 20.2 caption: Transillumiation', 'Transillumination'),
    (21, 'Shawn neck deformity', 'Swan neck deformity'), (21, "Boutnier's deformity", "Boutonniere's deformity"), (21, 'Hypothyrodism', 'Hypothyroidism'),
    (21, 'Name one investigationto confirm', 'Name one investigation to confirm'),
    (22, 'metacarphalangeal', 'metacarpophalangeal'), (22, '1stinterdigital', '1st interdigital'), (22, 'Lubricals', 'Lumbricals'),
    (23, 'Dosrsal', 'Dorsal'), (23, 'depigemented', 'depigmented'), (23, "Forment's", "Froment's"), (23, 'epicodyle', 'epicondyle'),
    (23, 'Tardae Ulna nerve palsy', 'Tardy ulnar nerve palsy'), (23, 'Fig 23.3 caption: neve', 'nerve'),
    (24, 'tenosinovitis (x3)', 'tenosynovitis'),
    (25, 'trasilluminant', 'transilluminant'), (25, 'boundries', 'boundaries'), (25, 'Gastrcnemius / Gastracnemius', 'Gastrocnemius'),
    (25, 'Semimembranoses', 'Semimembranosus'), (25, 'Sabeceous', 'Sebaceous'), (25, 'articulate surfaces', 'articular surfaces'),
    (26, 'nicotin (x3)', 'nicotine'), (26, 'Aneurism', 'Aneurysm'), (26, "Beurger's / Berger's disease", "Buerger's"), (26, 'amupatations', 'amputations'),
    (26, 'Bleow knee', 'Below knee'), (26, 'celluilitis', 'cellulitis'), (26, 'Osteomelitis', 'Osteomyelitis'), (26, 'Paralyisis', 'Paralysis'),
    (26, 'Intermitant', 'Intermittent'), (26, 'Thomboangitis / Thromboangitis', 'Thromboangiitis'), (26, 'aetological', 'aetiological'),
    (26, 'Sympathetectomy', 'Sympathectomy'), (26, 'comorbiditiesassociated', 'comorbidities associated'), (26, 'Fig 26.4 caption: ressection', 'resection'),
    (27, 'cellulites', 'cellulitis'), (27, 'lymphnodes', 'lymph nodes'), (27, 'lymphoedma', 'lymphoedema'), (27, 'aeitiological', 'aetiological'),
    (27, 'oedma', 'oedema'), (27, 'pyogens', 'pyogenes'), (27, 'evidenceof', 'evidence of'), (27, 'antibiotic resistant has been reported', 'antibiotic resistance has been reported'),
    (27, 'Paniculitis', 'Panniculitis'), (27, 'Fascitis', 'Fasciitis'), (27, 'nessasary', 'necessary'), (27, 'Immunodeficinecy', 'Immunodeficiency'),
    (28, 'Illiac', 'Iliac'), (28, 'laparatomy', 'laparotomy'), (28, "pervious Hartman's procedure", "previous Hartman's procedure"), (28, 'Ceacostomy', 'Caecostomy'),
    (28, 'proceure', 'procedure'), (28, 'anastamosis', 'anastomosis'), (28, 'Parastormal', 'Parastomal'), (28, 'Fig 28.6 caption: seperation', 'separation'),
]

# clinically doubtful / inconsistent in the book: typed AS PRINTED, flagged in the report only
FLAGS = [
    (20, 'Handwritten and highlighted annotations on pp. 53-54 (e.g. "spermatic cord", "cross fluctuation", "transillumination") are in the page images only; not typed.'),
    (21, 'The figure label "Fig 21.1" is printed twice on p. 57 (wasting of thenar eminence and severe wasting of bilateral thenar muscles); the second is presumably Fig 21.2. Typed as printed.'),
    (21, 'Q2 lists "Scaphoid and Trapezius" as the lateral boundary (the bone is the trapezium) and Q3 lists the tendon of Flexor Carpi Ulnaris in the carpal tunnel (it does not run in it; Flexor Carpi Radialis runs in its own sheath). Typed as printed.'),
    (22, 'Q6 recommends "Immediate nerve suturing and tendon transfer" for radial nerve palsy; most closed injuries are neurapraxias managed by observation and splinting, with suturing for lacerations and tendon transfer later. Typed as printed.'),
    (22, 'Q5 gives "Compression at axilla - Crutch palsy (Saturday night Palsy)"; Saturday night palsy is compression of the radial nerve in the arm, not the axilla. Typed as printed.'),
    (25, 'Examination step 1 places the cyst "below the joint line"; Q5 lists "above the joint line, towards the medial side" as the features of the popliteal (semimembranosus bursa) cyst. Typed as printed.'),
    (26, 'Q12 expands ABPI as "Ankle Brachial Pulse Index"; the usual term is Ankle Brachial Pressure Index. Typed as printed.'),
    (27, 'Examination step 4a refers to the "QHT chart" (probably BHT = bed head ticket). Typed as printed.'),
    (28, 'The model presentation (p. 75) describes an end colostomy at the Right Iliac Fossa, while Q4 (p. 77) says a colostomy is usually in the LIF and an ileostomy in the RIF. Typed as printed.'),
    (28, 'Fig 28.1 (p. 75) is labelled "End ileostomy" although the model presentation describes an end colostomy. Typed as printed.'),
    (28, "Heavy handwritten annotations on pp. 75-77 (stoma types, Hartmann's, \"B N S\", etc.) are in the page images only; not typed."),
]

# ============================ CASE 20 Scrotal lumps (book pp. 53-55) ============================
EXAM20 = """Take consent. Expose well. Remember to examine the contralateral hemiscrotum and for a coexisting inguinal hernia which is not uncommon.
1. Palpate the Spermatic cord to differentiate a scrotal lump from an inguino-scrotal lump.
- Scrotal lumps - Hydroceles, Epididymal cysts, Cysts of the cord.
- Inguino-scrotal lumps - Inguinal hernia (usually indirect).
2. Check whether you can feel the testis separately from the lump.
- a. If yes, check whether there is a distinct gap between the testis and lump (Cyst of the cord) or not (Epididymal cyst).
- b. If no, it's a hydrocele (But in "Lax hydrocele" testis can be palpable due to small amount of fluid).
3. Stabilize the lump (against the thigh using your fingers of both hands) and elicit cross fluctuations.
4. Stretch the scrotal skin and keep a pen light away from the testis to look for transillumination (Transillumination will not be elicited across the testis).
5. Examine the contralateral hemiscrotum as well.
6. Get the patient out of the bed and look for coexisting inguinal hernia and varicocele."""
PRES20 = """Hydrocele - He is having a lump confined to the right hemiscrotum which is fluctuant and transilluminant. The right testis cannot be separately palpable (The Left hemiscrotum and testis is normal and he does not have coexisting inguinal hernia or varicocele).

Epididymal Cyst - This patient is having a lump confined to right hemiscrotum which is fluctuant and brilliantly transilluminant. The right testis is separately palpable and there is no distinct gap between the lump and testis.

Cyst of the Cord - He is having a lump confined to the right hemiscrotum which is fluctuant and brilliantly transilluminant. The right testis is separately palpable and there is a distinct gap between the lump and testis."""
QA20 = """Q: What are the types of hydroceles?
- 1. Primary Hydrocele (Idiopathic Hydrocele).
- 2. Secondary Hydrocele (Lax Hydrocele) - Due to testicular tumours, torsion, infection, trauma or following inguinal hernia repair.

Q: Do all hydroceles transilluminate?
No. Chronic hydroceles are not transilluminant due to calcified sac wall.

Q: Why do we operate on hydroceles?
- 1. Cosmetically unacceptable and interfere with intercourse.
- 2. Liable to trauma and infection.

Q: What are the surgical procedures?
- 1. Jaboulay's procedure - Sac is everted.
- 2. Lord's procedure - Sac is plicated.

Q: What is the management of an epididymal cyst?
- 1. Reassurance is the choice in young due to risk of post-operative subfertility.
- 2. Surgery may be indicated in elderly in the presence of large or painful cysts.

Q: What are the main types of testicular malignancies?
- 1. Teratoma - young (< 30 years).
- 2. Seminoma - older (> 30 years).

Q: What is the management of them?
High ligation orchidectomy using a transinguinal approach.
Transscrotal approach is avoided due to risk of skin contamination.

Q: What are the causes for painful scrotal swellings?
- 1. Testicular torsion.
- 2. Epididymo-orchitis."""

# ============================ CASE 21 Carpal tunnel syndrome (book pp. 56-58) ============================
EXAM21 = """Usually the command is to examine the hands of the patient, but sometimes you might be given a clue like "This lady presented with tingling sensation in her hands". The disease is often bilateral.
1. Ask the patient to spread out the hands for you.
2. Look for,
- a. Wasting of thenar muscles.
- b. Scar of a previous carpal tunnel decompression surgery.
3. Examine functions of the muscles supplied by the Median nerve.
- a. Abductor Pollicis Brevis - Ask the patient to place the dorsum of the hand on a flat surface and lift the thumb towards the ceiling against resistance (Pen touch test).
- b. Opponens Pollicis - This muscle is usually not tested as it may also be supplied by the ulnar nerve (an anatomical variation).
4. Examine the sensory distribution.
- a. There is an area of sensory loss over the palmar aspect of the lateral three and half fingers.
- b. However the sensation over the thenar eminence is preserved.
5. Special Signs to elicit,
- a. Tinel's Test - Tap over the flexor aspect of the wrist over the midline. If the patient feels a tingling sensation over the distribution of the median nerve, the test is positive.
- b. Phalen's Test - Ask the patient to flex the wrists maximally and keep for one minute. If the patient feels pain in the hands, the test is considered positive.
6. Try to identify a probable aetiology.
- a. Obesity.
- b. Hypothyroidism - Goiter? Facial puffiness? Loss of lateral third of eye brows?
- c. Rheumatoid arthritis - Swan neck deformity? Boutonniere's deformity? Z thumb?
7. Offer assessment of the patient's quality of life (QOL).
- a. Nocturnal and early morning worsening of symptoms.
- b. Effects on occupation or activities of daily living (eg: Washing clothes)."""
PRES21 = """This patient who presented with tingling sensation of hands, has bilateral thenar muscle wasting but there is no wasting of hypothenar eminence or dorsal guttering. There are no visible surgical scars, suggestive of previous carpal tunnel decompression surgery. Her opposition of the thumbs is weak and the pen touch test is positive, but there is no weakness in finger adduction or extension. There is an area of sensory loss over the palmar aspect of the lateral three and half fingers and no other areas of sensory loss. Tinel's test and Phalen's test are positive. So my tentative diagnosis is bilateral Carpal Tunnel Syndrome (CTS) and I would like to assess her functional disability and probable aetiology."""
QA21 = """Q: What is Carpal Tunnel Syndrome?
It is the symptomatic compression of the median nerve at the carpal tunnel where it runs deep to the flexor retinaculum (Commonest entrapment neuropathy).

Q: What are the boundaries of carpal tunnel?
Roof - Flexor retinaculum.
Medial (Ulnar) - Pisiform & Hook of Hamate.
Lateral (Radial) - Scaphoid and Trapezius.
Palmar aspect - Transverse carpal ligament.

Q: What are the structures that pass through the carpal tunnel?
- 1. Median nerve.
- 2. Four tendons of Flexor Digitorum Superficialis.
- 3. Four tendons of Flexor Digitorum Profundus.
- 4. Tendon of Flexor Pollicis Longus.
- 5. Tendon of Flexor Carpi Ulnaris (in a separate compartment).

Q: What are the structures that pass over the carpal tunnel?
- 1. Palmar cutaneous branch of the Median nerve.
- 2. Ulnar nerve.
- 3. Ulnar artery.
- 4. Tendon of Palmaris Longus.

Q: Why not the sensation over the radial aspect of the palm is affected?
Because the palmar cutaneous branch of the Median nerve is given away proximal to the flexor retinaculum and which passes over it.

Q: What are the muscles in hand which are innervated by the Median nerve?
- 1. All thenar muscles except Adductor Pollicis.
- 2. Radial two Lumbricals.

Q: Name one investigation to confirm your clinical diagnosis?
Nerve conduction studies (NCS).

Q: What are the known causes for carpal tunnel syndrome?
- 1. Obesity.
- 2. Pregnancy.
- 3. Hypothyroidism.
- 4. Diabetes Mellitus.
- 5. Rheumatoid Arthritis.

Q: What are the differential diagnosis?
- 1. Cervical rib.
- 2. Cervical spondylosis.
- 3. Pancoast's syndrome.

Q: What is the surgery?
Carpal tunnel decompression by longitudinally dividing the flexor retinaculum in full length in a bloodless field under local anesthesia.

Q: What are other non surgical treatment options?
- 1. Local steroid injection.
- 2. Splinting of the wrist at night.
- 3. Treating the underlying cause."""

# ============================ CASE 22 Radial nerve palsy (book pp. 59-60) ============================
EXAM22 = """1. Ask the patient to spread out the arms for you and look for a "Wrist drop" (flexion of wrist and fingers of the affected hand).
2. Examine the functions of the muscles supplied by the Radial nerve.
- a. Long extensors in forearm (wrist and MCPJ extensors) - Ask the patient to extend the wrist & fingers against resistance.
- b. Triceps - Ask the patient to extend the elbow against resistance.
- c. Brachioradialis - Ask to flex the elbow in the semipronated position against resistance.
- d. Supinator - Ask to supinate the forearm with extended elbow against resistance.
3. Examine the sensory distribution.
- a. There is an area of sensory loss over the 1st interdigital space on the dorsum of the hand."""
PRES22 = """There is a wrist drop in the right side compared to the left side and he cannot extend the wrist or fingers at metacarpophalangeal joints against resistance. Extension of the elbow is weak as well as the flexion of elbow in the semipronated position compared to the other side. Supination is also impaired with extended elbow against resistance. There is an area of sensory loss over the dorsal aspect of the 1st web space. Opposition of thumb, adduction and abduction of the fingers are intact. So my probable diagnosis is right sided radial nerve palsy."""
QA22 = """Q: What are the muscles innervated by the Radial nerve?
- 1. Triceps.
- 2. Brachioradialis.
- 3. All the muscles in the extensor compartment of forearm.

Q: What are the muscles in hand supplied by Radial nerve?
None.

Q: Why the extension of proximal interphalangeal joints (PIPJ) are preserved?
Due to intact Lumbricals and Interossei which are supplied by the Ulnar nerve and Median nerve.

Q: What is the area of sensory loss in Radial nerve palsy?
Over the dorsal aspect of the 1st interdigital space.

Q: What are the causes for Radial nerve palsy?
- 1. Compression at axilla - Crutch palsy (Saturday night Palsy).
- 2. Fracture shaft of humerus.
- 3. Tight tourniquet.
- 4. Supracondylar fracture of humerus.
- 5. Dislocation of elbow.
- 6. Fracture head of the radius.

Q: What is the treatment?
Immediate nerve suturing and tendon transfer using the Palmaris Longus tendon followed by physiotherapy."""

# ============================ CASE 23 Ulnar nerve palsy (book pp. 61-63) ============================
EXAM23 = """Given below is a targeted examination for Ulnar nerve palsy. But remember to examine other nerves (Median & Radial) to exclude multiple nerve involvement.
1. Ask the patient to spread out the hands for you and try to spot diagnose the "Ulnar claw hand" (Clawing of the medial two fingers of the hand).
2. Inspect carefully both the palmar and dorsal aspect of the hands and look for,
- a. Wasting of hypothenar eminence (compare with the other side).
- b. Dorsal guttering (due to wasted Interossei muscles) - Palpate the 1st finger web where the wasting is often obvious.
3. Examine the functions of the muscles supplied by the Ulnar nerve.
- a. Palmar Interossei - Ask the patient hold a card between two fingers while you attempt pull it away using the same two fingers.
- b. Dorsal Interossei - Ask the patient to keep the hand on a flat surface and spread out the fingers against resistance.
- c. Adductor Pollicis - Ask the patient hold a paper between the thumb and the radial aspect of the index fingers while you attempting to pull it away. Flexion of the terminal phalanx of the thumb to hold the paper indicates a positive Froment's sign.
4. Examine the sensory distribution.
- a. High lesions - There is an area of sensory loss over the both palmar & dorsal aspects of the medial side of the hand and medial one and half fingers.
- b. Low lesions - There is an area of sensory loss only over the palmar aspect of the medial side of the hand and medial one and half fingers.
5. Try to identify a probable aetiology.
- a. Look for depigmented anaesthetic patches and Ulnar nerve thickening at elbow (Leprosy).
- b. Look for scars on the forearm (trauma).
6. Offer to assess the patient's quality of life."""
PRES23 = """There is marked clawing of the ring and little fingers of the right hand and there is wasting of hypothenar eminence with dorsal guttering, but the thenar eminence is not affected. The actions of palmar and dorsal interossei are impaired and Froment's sign is positive. Opposition of the thumb and finger extension is intact. There is an area of sensory loss over the palmar aspect of the medial side of the hand and medial one and half fingers. There is no hypopigmented patches or ulnar nerve thickening and there is no visible scars on the forearm. So my tentative diagnosis is right sided Ulnar nerve palsy, probably a lower lesion."""
QA23 = """Q: What is "Clawing"?
It is the hyperextension of the metacarpophalangeal joints and flexion of proximal and distal interphalangeal joints.

Q: Why does it occur?
It is due to paralyzed Interossei and Lumbricals with unopposed action of long flexors and extensors.

Q: What is "Ulnar claw hand"?
The clawing is only obvious in medial two fingers (Because lateral two Lumbricals which are supplied by the median nerve are spared).

Q: What is "Ulnar paradox"?
Surprisingly, high division of the ulnar nerve (anywhere hand's breadth above the wrist) causes less clawing than the lower lesions.

Q: Why does it occur?
In higher lesions the innervation to medial half of Flexor Digitorum Profundus is also lost, causing less intense flexion of the fingers.

Q: How do you differentiate?
From the degree of clawing and the area of sensory involvement (see examination).

Q: What are the muscles that are innervated by the Ulnar nerve?
- 1. Flexor Carpi Ulnaris.
- 2. Medial half of Flexor Digitorum Profundus.
- 3. All Palmar Interossei.
- 4. All dorsal Interossei.
- 5. 3rd & 4th Lumbricals.
- 6. Adductor Pollicis.

Q: What is the basis of Froment's sign?
Patient tries to compensate the 'lost' adduction of the thumb by flexion of it (with Flexor Pollicis Longus which is supplied by the Median nerve).

Q: What are the causes for Ulnar nerve palsy?
- 1. Leprosy (often bilateral).
- 2. Laceration over the wrist or anywhere along its course.
- 3. Fracture medial epicondyle.
- 4. Dislocation of elbow.
- 5. Cubital tunnel syndrome.
- 6. Degenerative arthritis.
- 7. Malunion of fractures of the lower end of humerus (Tardy ulnar nerve palsy).

Q: What are the surgical options for Ulnar nerve palsy you know of?
- 1. Ulnar nerve decompression.
- 2. Ulnar nerve anterior transposition.
- 3. Medial epicondylectomy."""

# ============================ CASE 24 Trigger finger (book pp. 64-65) ============================
EXAM24 = """1. Ask the patient to spread out the hands with palmar surface facing upwards as for any hand examination. Note any degree of flexion in ring (and middle) fingers.
2. Then ask the patient to flex and extend the fingers.
3. After flexion of the fingers, extension will be painful and there will be an obvious rapid phase (triggering) in finger extension.
4. Then palpate gently over the palmar surface, proximal to the finger affected and feel for a small tender nodule along the tendon (commonly found over the metacarpal heads)."""
PRES24 = """This patient is having difficulty in extending the ring finger of the right hand after flexion and there is a sudden extension when attempting to do so. There is a small tender nodule over the 4th metacarpal head of the right hand. So my probable diagnosis is stenosing tenosynovitis in the right ring finger."""
QA24 = """Q: What is the scientific name for "trigger finger"?
Stenosing tenosynovitis.

Q: What is the pathophysiology?
It is caused by the fibrosis and thickening of flexor tendon sheaths as the tendons enters the digit.

Q: What are the causes?
- 1. Mostly idiopathic.
- 2. Trauma.
- 3. Congenital.

Q: What are the non-surgical treatment options?
- 1. Heat fomentation.
- 2. A short course of analgesics.

Q: What is the surgical treatment?
Tendon release surgery.
A longitudinal incision over the tendon sheath is made under local anesthesia in a bloodless field."""

# ============================ CASE 25 Baker's cyst (book pp. 66-67) ============================
EXAM25 = """The principle steps of an examination of a lump should be followed as outlined below. Remember to examine both knees.
1. Site - Over the popliteal fossa, in the midline below the joint line of the knee.
2. Size - Medium to large.
3. Shape - Hemispherical / oval.
4. Skin - No punctum.
5. Surface - Smooth.
6. Tissue plane - Not attached to skin or underlying muscle.
7. Consistency - Soft.
8. Pulsatility - Not Pulsatile.
9. Compressibility - Can be emptied to the knee joint.
10. Fluctuance - Fluctuant.
11. Transillumination - Transilluminant.
12. Examine the knee for Osteoarthritis - Swollen knee / Patellar tap / Crepitus."""
PRES25 = """This patient has a hemispherical shaped lump measuring 4 cm in diameter, over the left popliteal fossa in the midline below the line of the knee joint. Surface is smooth, edge is well defined and it is not attached to the skin or the underlying muscle. It is soft in consistency, fluctuant and transilluminant. It can be emptied to the knee joint and it is not pulsatile. There is no lump over the right side and both of the knee joints show degenerative features like crepitus.

So my probable diagnosis is a Baker's cyst in a background of osteoarthritis."""
QA25 = """Q: What are the boundaries of popliteal fossa?
- 1. Superomedially - Semimembranosus & Semitendinosus tendons.
- 2. Superolaterally - Biceps Femoris tendon.
- 3. Inferomedially - Medial head of Gastrocnemius.
- 4. Inferolaterally - Lateral head of Gastrocnemius.
- 5. Roof - Fascia Lata.

Q: What are the differential diagnosis for a lump in popliteal fossa?
- 1. Baker's cyst.
- 2. Semimembranosus bursa (Popliteal cyst).
- 3. Popliteal aneurysm.
- 4. Saphena varix at sapheno-popliteal junction.
- 5. Lipoma / Sebaceous cyst.

Q: What is the critical condition that you should rule out first?
Deep vein thrombosis (DVT).

Q: What is a Baker's cyst?
Baker's cyst is a posterior herniation of the capsule of the knee joint which occurs secondary to osteoarthritis of the knee.

Q: How do you differentiate a Popliteal cyst from a Baker's cyst?
- 1. Above the joint line of knee, NOT below it.
- 2. Towards the medial side, NOT in the midline.
- 3. Occurs in young adults, NOT common in elderly.

Q: How do you confirm your diagnosis of Baker's cyst?
By an ultrasound scan.

Q: What is the treatment for a Baker's cyst?
Aspiration is possible, but recurrence rate is high.
If the lump is large, excision under a bloodless field is done.

Q: What are the radiological features of Osteoarthritis?
- 1. Joint space narrowing.
- 2. Osteophytes formation.
- 3. Sclerotic articular surfaces."""

# ============================ CASE 26 Amputated stump (book pp. 68-71) ============================
EXAM26 = """You may be given a patient with peripheral vascular disease (PVD) who is having an amputated limb, with or without gangrenous toes. Remember to examine the both lower limbs, especially assess the peripheral pulses of the non-amputated limb which could be vital, but easily forgotten.
01. Examine the amputation stump first.
- a. Describe the anatomical level of amputation.
- b. Comment on the skin wound. Healed completely?
- c. Ask the patient to flex and extend the knee in a below knee amputation (to exclude fixed flexion deformity).
- d. Move the skin over the stump and check whether it is freely movable.
02. Look for the scars of previous vascular bypass surgeries. Scars may be in the abdomen!
03. Examine the peripheral pulses of the affected limb. Comment on the presence or absence of pulse and the pulse volume.
04. Examine the contralateral limb.
- a. Carefully examine toes (Toe amputations, Gangrenous toes, Ischemic Ulcers).
- b. Feel the skin temperature.
- c. Check the capillary refilling time (CRFT).
- d. Examine all peripheral pulses (femoral, popliteal, posterior tibial & dorsalis pedis) and comment on pulse volume.
- e. Perform Buerger's test. (Lift the straightened leg up while patient is lying flat on the bed, and look for colour change in the leg to white as the perfusion drops. Then ask to lower the leg over the side of the bed and look for reactive hyperaemia).
- f. Auscultate for a femoral bruit.
05. Look for nicotine stains in the right hand.
06. Examine / Offer to examine comorbidities associated with PVD.
- a. Carotid bruit.
- b. Deviated heaving apex.
- c. Pulsatile epigastric lump (Abdominal Aortic Aneurysm)."""
PRES26 = """The left lower limb of the patient is amputated at below knee level and the skin wound is completely healed. The skin over the amputation stump is freely movable and there is no fixed flexion deformity.

There are no scars suggestive of previous vascular bypass surgeries. Both femoral pulses are felt and good in volume, but distal pulses are weak in the contralateral limb. There are no partial amputations, gangrenous toes or ischemic ulcerations of the right lower limb. The peripheries are warm and capillary refilling time is less than 2 seconds. Buerger's test is negative. There are no femoral or carotid bruits, no nicotine stains, pulsatile epigastric lumps and the apex beat in the normal position and it is normal in character."""
QA26 = """Q: What are the Indications for amputation?
- 1. Dead - Dry gangrene.
- 2. Deadly - Wet gangrene, Spreading cellulitis, Osteomyelitis, Trauma.
- 3. Dead loss - Paralysis.

Q: What are the levels of amputation of lower limb?
- 1. Partial toe amputation.
- 2. Toe disarticulation.
- 3. Partial foot (Ray) amputation.
- 4. Trans-metatarsal amputation.
- 5. Ankle disarticulation (Syme's).
- 6. Trans-tibial (Below knee) amputation.
- 7. Trans-femoral (Above knee) amputation.
- 8. Hip disarticulation.

Q: What are the specific complications of amputation?
- 1. Haematoma formation & wound dehiscence.
- 2. Phantom Limb Pain.
- 3. Osteomyelitis.
- 4. Stump ulceration.
- 5. Stump neuroma & osteophytes formation.
- 6. Psychological disturbances.

Q: What is "Gangrene"?
It is the tissue death due to persistent ischemia.

Q: What is "Dry gangrene"?
It is a hard, shrunken, non-infected patch of gangrene with a clear line of demarcation.

Q: What is "Wet gangrene"?
It is a soft, swollen, infected patch of gangrene without a clear line of demarcation.

Q: What is "Fournier's gangrene"?
A necrotizing subcutaneous infection of the scrotum and perineal skin.

Q: What are the causes for gangrene?
- 1. Diabetes Mellitus.
- 2. Thrombosis & Embolism.
- 3. Raynaud's syndrome.
- 4. Thromboangiitis Obliterans.
- 5. Trauma.

Q: What is critical limb ischemia?
It is the advanced form of peripheral vascular disease (PVD) where the patient has rest pain and tissue loss (gangrene & ischemic ulceration).

Q: What is Fontaine classification?
- I. Asymptomatic
- II. Intermittent Claudication
- IIa. Claudication distance > 200m
- IIb. Claudication distance < 200m
- III. Rest pain
- IV. Tissue loss

Q: What is "Buerger's angle"?
The angle which the leg should be raised before it becomes white in a patient with PVD is known as the Buerger's angle or vascular angle. In a normal person, even if the straightened leg raised to 90 degrees, the toes will stay pink.

Q: How do you measure Ankle Brachial Pulse Index (ABPI)?
It is measured by placing a cuff just above the patient's ankle and using a hand held Doppler probe, Dorsalis pedis or Posterior tibial pulses are detected. The cuff is then inflated above the systolic pressure and deflated until the signal returns. Brachial artery pressure is then measured and the ratio is taken as the ABPI.

Q: What are the main two aetiological entities of PVD?
- 1. Heavy cigarette smoking.
- 2. Thromboangiitis Obliterans (Buerger's disease).

Q: What are the treatment options available for Peripheral Vascular Disease (PVD)?
- 1. Conservative management
- i. Risk factor modification.
- ii. Graded exercise.
- iii. Foot care.
- iv. Medications (Statins, Aspirin).
- 2. Percutaneous Transluminal Angioplasty (PTA)
- 3. Surgery
- i. Vascular bypass.
- ii. Endarterectomy.
- iii. Profundaplasty.
- iv. Sympathectomy.
- v. Limb Amputation.

Q: What are the indications for angiography?
- 1. Disabling claudications.
- 2. Critical limb ischemia.
- 3. Refractory to medical treatment.

Q: When do you do angiography?
Only when an intervention is planned (due to its own risks like anaphylaxis and acute renal failure)."""

# ============================ CASE 27 Cellulitis (book pp. 72-74) ============================
EXAM27 = """Consider yourself lucky if you are given a patient with cellulitis as one of your exam cases. But always remember that the easier cases may get tricky. Often the diagnosis is evident, but still the methodical examination and the presentation may carry the bulk of the marks.
1. Comment on the area affected and up to which level. Lower limbs are the most affected.
2. Examine for cardinal signs of local inflammation.
- a. Redness (Erythema) - Look for area of redness and especially comment on the line of demarcation (whether it is distinct or not). In Erysipelas there is sharp line of demarcation between reddened skin and the normal skin. Red streaks indicates lymphangitis.
- b. Warmth - First feel the temperature of the contralateral lower limb with the dorsum of the hand Then compare it with the affected limb.
- c. Tenderness - Elicit the tenderness gently by applying firm pressure (This may be evident while you are eliciting pitting oedema).
- d. Oedema - Look for ankle or pedal pitting oedema. If the oedema is non-pitting, there may be underlying chronic lymphoedema.
3. Look for regional lymphadenopathy - Check for enlarged tender inguinal lymph nodes.
4. Look for systemic signs of inflammation.
- a. Fever - Check whether patient is febrile or just look at the QHT chart at bedside.
- b. Tachycardia
5. Look for local complications
- a. Blisters
- b. Necrosis of skin
6. Try to find an aetiological cause.
- a. Source of infection - Look for wound in the foot especially in interdigital spaces.
- b. Chronic lymphoedema - Look for non-pitting oedema, thickened dark skin, ulceration.
- c. Immunodeficiency - Look for signs of steroid excess, Diabetes Mellitus."""
PRES27 = """This patient is having swelling and erythema of right leg with indistinct demarcation. The affected limb is warmer, tender and there is pitting ankle oedema. There is tender right inguinal lymphadenopathy. She is febrile to touch and having a pulse rate of 110bpm. So she is having right leg cellulitis and there is no blister formation."""
QA27 = """Q: What is cellulitis?
Spreading inflammation of skin and subcutaneous connective tissue due to non suppurative bacterial invasion

Q: What are the causative organisms?
Streptococcus pyogenes
Staphylococcus aureus

Q: What are the cardinal signs of acute inflammation?
- 1. Erythema
- 2. Warmth
- 3. Oedema
- 4. Tenderness
- 5. Loss of function

Q: What are the differential diagnosis?
- 1. Erysipelas
- 2. Deep vein thrombosis (DVT)
- 3. Dermatitis
- 4. Superficial thrombophlebitis
- 5. Panniculitis

Q: How do you diagnose "Erysipelas"?
There is an erythematous patch with a sharp line of demarcation commonly due to streptococcal infection. Treatment is the same as for cellulitis.

Q: What is the treatment for cellulitis?
- 1. Limb elevation
- 2. Oral Paracetamol
- 3. Oral Diclofenac Sodium
- 4. IV Benzylpenicillin is the gold standard choice of empirical antibiotic. But recently antibiotic resistance has been reported. Hence IV Augmentin, IV Clindamycin are frequently been used. Oral Roxithromycin is a good alternative for patients with multiple drug allergies.
- 5. If there is evidence of suppuration, IV Cloxacillin is indicated.

Q: What are the complications of cellulitis?
- 1. Suppuration and abscess formation
- 2. Blister formation
- 3. Skin necrosis
- 4. Septicemia & septic shock

Q: What are the predisposing factors?
- a. Immunodeficiency - Diabetes Mellitus, Steroid therapy
- b. Chronic lymphoedema

Q: What is "Necrotizing Fasciitis"?
Typically caused by a mixture of aerobic and anaerobic organisms that cause necrosis of subcutaneous tissue usually including the deep fascia. Without timely treatment (broad spectrum antibiotics, surgical debridement, amputation if necessary) the area becomes gangrenous."""

# ============================ CASE 28 Stomas (book pp. 75-77) ============================
EXAM28 = """1. Look at the site and morphology of the stoma and try to identify it.
2. Check whether it is functioning or not (presence of effluent or gas).
3. Comment on the effluent (consistency, colour and amount).
4. Look for possible complication of the stoma (offer the removal of colostomy bag with gloved hands).
5. Try to figure out the possible surgery patient might have undergone (look at the abdominal scar / perineal scar)."""
PRES28 = """This patient is having an end colostomy at Right Iliac Fossa (RIF). The Mucosa appears pink and healthy. It is functioning and contains moderate amount of faeculent effluent with gas. There is no evidences of bleeding or necrosis. There is a midline laparotomy scar evidencing previous Hartman's procedure or Abdominoperineal Resection (APR). I would like to inspect for a perineal scar to differentiate it."""
QA28 = """Q: What are the types of stomas?
- 1. Input and Output stomas.
- 2. Temporary and Permanent stomas.
- 3. According to the site.
- a. Gastrostomy.
- b. Jejunostomy.
- c. Ileostomy.
- d. Caecostomy.
- e. Colostomy.
- i. Ascending colostomy.
- ii. Transverse colostomy.
- iii. Descending colostomy.
- iv. Sigmoid colostomy.
- f. Urostomy.

Q: What are the morphological types of colostomies?
- 1. End colostomy.
- 2. Loop colostomy.
- 3. Double barrel colostomy.

Q: What are the indications for colostomy / ileostomy?
- 1. Permanent, End colostomy - in Abdomino-perineal resection (APR).
- 2. Temporary, End colostomy - in Hartman's procedure.
- 3. Permanent, End ileostomy - in Panproctocolectomy in ulcerative colitis (UC) or FAP.
- 4. Loop ileostomy (Defunctioning ileostomy) - to protect a distal anastomosis (eg: AR).

Q: How do you differentiate a colostomy from an ileostomy?
- 1. Colostomy is flushed with skin whereas ileostomy is a spout.
- 2. Colostomy is usually located in LIF whereas ileostomy is in RIF.
- 3. Colostomy effluent is faeculent whereas in ileostomy effluent is liquid.

Q: What are the factors to consider when selecting the stoma site?
- 1. Easily accessible.
- 2. At least 5 cm away from the umbilicus.
- 3. Should not overlie the skin creases and waist line of clothes.
- 4. Should not overlie past surgical scars.
- 5. In a place where the stoma bag does not come in contact with anterior superior iliac spine.

Q: What are the complications of colostomy?
Early
- 1. Bleeding.
- 2. Necrosis.
- 3. Suture detachment.
Late
- 1. Stenosis.
- 2. Retraction.
- 3. Prolapse.
- 4. Parastomal herniation.
- 5. Fistula formation.
- 6. Skin excoriation.
- 7. Stoma diarrhea."""
