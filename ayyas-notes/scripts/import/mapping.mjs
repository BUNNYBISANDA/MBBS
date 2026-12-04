// Placement of old docs into categories. Paths are category slugs. `review` => listed in import-report.md.
const P = 'surgery/professorial-appointment/surge';
const LC = `${P}/lc`, SC = `${P}/sc`;
const IP = 'surgery/professorial-appointment/instruments-and-procedures';

const group = (cat, slugs, review) => Object.fromEntries(slugs.map(s => [s, { cat, review }]));

export const NOTES = {
  ...group(`${LC}/dysphagia`, ['dysphagia-history', 'dysphagia-viva-questions', 'achalasia', 'plummer-vinson', 'crest-scleroderma']),
  ...group(`${LC}/dyspepsia`, ['abdominal-pain-dyspepsia-history', 'gastric-carcinoma', 'peptic-ulcer-disease', 'gastric-ulcer', 'duodenal-ulcer', 'h-pylori']),
  ...group(`${LC}/obstructive-jaundice`, ['gallstones', 'acute-cholecystitis', 'pancreatitis', 'long-case-rhc-pain'],
    'Placed under Obstructive jaundice per Bunny; gallstones/cholecystitis/pancreatitis/RHC pain are not strictly obstructive jaundice. Ayya to confirm.'),
  ...group(`${LC}/pr-bleeding`, ['pr-bleeding']),
  ...group(`${LC}/pvd`, ['peripheral-arterial-disease']),
  ...group(`${LC}/haematuria`, ['haematuria-history', 'urinary-calculi', 'uti', 'urinary-tract-carcinoma']),
  ...group(`${LC}/luts`, ['bph']),
  ...group(`${SC}/lumps`, ['examination-of-a-lump', 'lipoma', 'sebaceous-cyst', 'dermoid-cyst', 'ganglion']),
  ...group(`${SC}/ulcers`, ['examination-of-an-ulcer', 'venous-ulcer', 'neuropathic-ulcer', 'ischemic-ulcer', 'malignant-ulcer', 'malignant-melanoma']),
  ...group(`${SC}/thyroid`, ['thyroid-examination', 'thyroidectomy-post-op']),
  ...group(`${SC}/hernia`, ['inguinal-hernia', 'femoral-hernia', 'paraumbilical-hernia', 'lumbar-hernia']),
  ...group(`${SC}/breast`, ['breast-examination', 'mastectomy-post-op', 'post-mastectomy', 'gynaecomastia']),
  ...group(`${SC}/ul-ll`, ['varicose-veins']),
  ...group(IP, ['endoscopic-procedures']),
  // short-case batch (Cases 12, 17, 18, 29-32): external fixators move from Instruments & procedures to SC > Orthopaedics
  ...group(`${SC}/orthopaedics`, ['external-fixators', 'linear-fixator', 'ilizarov-fixator', 'pop-casts-upper-limb', 'pop-casts-lower-limb']),
  ...group(`${SC}/head-neck`, ['parotid-lump', 'submandibular-lump']),
  ...group(`${SC}/thorax`, ['intercostal-tube']),
  // short-case batch 3 (Cases 20-28)
  ...group(`${SC}/scrotal-lumps`, ['scrotal-lumps']),
  ...group(`${SC}/nerve-palsies`, ['carpal-tunnel-syndrome', 'radial-nerve-palsy', 'ulnar-nerve-palsy']),
  ...group(`${SC}/ul-ll`, ['trigger-finger', 'bakers-cyst', 'amputated-stump', 'cellulitis']),
  ...group(`${SC}/stomas`, ['stomas']),
  'surgery-long-cases-quick-revision': { cat: LC, review: 'No category given: overview note placed at the Long cases level. Ayya to confirm.' },
};

export const MAPS = {
  dysphagia: { cat: `${LC}/dysphagia` },
  'abdominal-pain': { cat: `${LC}/dyspepsia` },
  'peptic-ulcer-disease': { cat: `${LC}/dyspepsia` },
  'long-case-rhc-pain': { cat: `${LC}/obstructive-jaundice`, review: NOTES['long-case-rhc-pain'].review },
  haematuria: { cat: `${LC}/haematuria` },
  'peripheral-arterial-disease': { cat: `${LC}/pvd` },
  lumps: { cat: `${SC}/lumps` },
  ulcers: { cat: `${SC}/ulcers` },
  'malignant-melanoma': { cat: `${SC}/ulcers` },
  'thyroid-examination': { cat: `${SC}/thyroid` },
  'thyroidectomy-post-op': { cat: `${SC}/thyroid` },
  'varicose-veins': { cat: `${SC}/ul-ll` },
  'external-fixators': { cat: `${SC}/orthopaedics` },
  'pop-casts': { cat: `${SC}/orthopaedics` },
  'parotid-lump': { cat: `${SC}/head-neck` },
  'submandibular-lump': { cat: `${SC}/head-neck` },
  'intercostal-tube': { cat: `${SC}/thorax` },
  'post-mastectomy': { cat: `${SC}/breast` },
  'scrotal-lumps': { cat: `${SC}/scrotal-lumps` },
  'carpal-tunnel-syndrome': { cat: `${SC}/nerve-palsies` },
  'radial-nerve-palsy': { cat: `${SC}/nerve-palsies` },
  'ulnar-nerve-palsy': { cat: `${SC}/nerve-palsies` },
  'trigger-finger': { cat: `${SC}/ul-ll` },
  'bakers-cyst': { cat: `${SC}/ul-ll` },
  'amputated-stump': { cat: `${SC}/ul-ll` },
  cellulitis: { cat: `${SC}/ul-ll` },
  stomas: { cat: `${SC}/stomas` },
  'surgery-long-cases': { cat: LC, review: 'No category given: overview map placed at the Long cases level. Ayya to confirm.' },
};
