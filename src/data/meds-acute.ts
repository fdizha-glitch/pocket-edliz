import { Medication } from '../types/medication';

export const MEDS_ACUTE: Medication[] = [
  // ================= EMERGENCY & RESUSCITATION =================
  {
    slug: 'adrenaline-epinephrine',
    name: 'Adrenaline (Epinephrine)',
    aliases: ['Epinephrine', 'Epi'],
    category: 'emergency',
    drugClass: 'Sympathomimetic / Vasopressor',
    levelOfCare: 'C',
    isEmergency: true,
    isHighAlert: true,
    forms: ['Injection 1 mg/mL (1:1000)', 'Injection 1 mg/10 mL (1:10,000)'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Anaphylaxis & Resuscitation',
    description: {
      source: 'edliz-2020',
      content:
        'First-line emergency catecholamine that stimulates alpha and beta adrenergic receptors to reverse airway swelling, bronchospasm, and shock.',
    },
    uses: {
      source: 'edliz-2020',
      content: [
        'Anaphylaxis (first-line treatment)',
        'Cardiac arrest (ALS resuscitation)',
        'Severe acute asthma not responding to bronchodilators (specialist/emergency)',
        'Severe croup (nebulised in hospital)',
      ],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Anaphylaxis)',
          dose: '0.5 mg (0.5 mL of 1:1000)',
          route: 'IM (anterolateral thigh)',
          frequency: 'Repeat every 5 min if needed',
          maxOrNote: 'NEVER give 1:1000 undiluted IV',
        },
        {
          ageGroup: 'Child >12 yrs (Anaphylaxis)',
          dose: '0.5 mg (0.5 mL of 1:1000)',
          route: 'IM',
          frequency: 'Repeat every 5 min if needed',
        },
        {
          ageGroup: 'Child 6–12 yrs (Anaphylaxis)',
          dose: '0.3 mg (0.3 mL of 1:1000)',
          route: 'IM',
          frequency: 'Repeat every 5 min if needed',
        },
        {
          ageGroup: 'Child <6 yrs (Anaphylaxis)',
          dose: '0.15 mg (0.15 mL of 1:1000) or 0.01 mg/kg',
          route: 'IM',
          frequency: 'Repeat every 5 min if needed',
        },
        {
          ageGroup: 'Adult (Cardiac arrest)',
          dose: '1 mg (10 mL of 1:10,000)',
          route: 'IV push',
          frequency: 'Every 3–5 min during CPR',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Tachycardia', 'Palpitations', 'Tremor', 'Anxiety', 'Headache', 'Pallor'],
        serious: ['Ventricular arrhythmias', 'Severe hypertension', 'Myocardial ischaemia', 'Pulmonary oedema'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Double-check concentration before drawing up: IM anaphylaxis uses 1:1000 (1 mg/mL); IV arrest uses 1:10,000 (0.1 mg/mL).',
        'Administer IM into the mid-outer thigh (vastus lateralis) for fastest absorption.',
        'Monitor HR, BP, SpO2, respiratory effort, and skin perfusion continuously.',
        'Keep patient supine with legs elevated unless in respiratory distress.',
      ],
    },
  },
  {
    slug: 'diazepam',
    name: 'Diazepam',
    aliases: ['Valium'],
    category: 'emergency',
    drugClass: 'Benzodiazepine (Anticonvulsant / Anxiolytic)',
    levelOfCare: 'C',
    isEmergency: true,
    isHighAlert: true,
    forms: ['Injection 5 mg/mL (10 mg/2 mL)', 'Rectal gel / solution', 'Tablets 5 mg, 10 mg'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Status Epilepticus & Acute Seizures',
    description: {
      source: 'edliz-2020',
      content:
        'Fast-acting benzodiazepine that enhances GABA activity in the CNS to rapidly terminate active seizures and relieve severe acute agitation or muscle spasm.',
    },
    uses: {
      source: 'edliz-2020',
      content: [
        'Acute seizures / status epilepticus',
        'Febrile convulsions (prolonged)',
        'Alcohol withdrawal syndrome',
        'Severe acute agitation (adjunct)',
      ],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Active seizure)',
          dose: '10 mg',
          route: 'Slow IV (max 2–5 mg/min) or Rectal',
          frequency: 'May repeat once after 10–15 min',
          maxOrNote: 'Max 20 mg initially without specialist support',
        },
        {
          ageGroup: 'Child (Active seizure)',
          dose: '0.2–0.3 mg/kg IV or 0.5 mg/kg Rectal',
          route: 'Slow IV / Rectal',
          frequency: 'May repeat once after 10 min',
          maxOrNote: 'Max 10 mg per dose',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Drowsiness', 'Dizziness', 'Ataxia', 'Hypotension', 'Pain at IV site'],
        serious: ['Respiratory depression / apnoea', 'Severe sedation', 'Cardiac arrest (rapid IV)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Have airway/bag-valve-mask resuscitation equipment ready at bedside before giving IV.',
        'Monitor respiratory rate, SpO2, BP, and GCS closely after every dose.',
        'Always check blood glucose in a seizing patient to rule out hypoglycaemia.',
        'Use rectal route when IV access cannot be obtained quickly (especially in children).',
      ],
    },
  },
  {
    slug: 'dextrose-50',
    name: 'Dextrose 50% (Glucose)',
    aliases: ['D50', 'Dextrose 10%', 'Glucose IV'],
    category: 'emergency',
    drugClass: 'Carbohydrate / Antihypoglycaemic',
    levelOfCare: 'C',
    isEmergency: true,
    isHighAlert: true,
    forms: ['Dextrose 50% injection (50 mL ampoule/vial)', 'Dextrose 10% IV solution'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Hypoglycaemia',
    description: {
      source: 'edliz-2020',
      content:
        'Concentrated IV glucose solution that rapidly restores blood glucose levels in symptomatic or severe hypoglycaemia.',
    },
    uses: {
      source: 'edliz-2020',
      content: [
        'Severe symptomatic hypoglycaemia (blood glucose <3.0 mmol/L or altered consciousness)',
        'Hypoglycaemic coma / seizures',
        'Severe hyperkalaemia (with insulin, hospital setting)',
      ],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult',
          dose: '25 g (50 mL of 50% Dextrose)',
          route: 'Slow IV into large vein',
          frequency: 'Recheck glucose after 15 min; repeat if still <4 mmol/L',
        },
        {
          ageGroup: 'Child / Infant',
          dose: '5 mL/kg of 10% Dextrose (0.5 g/kg)',
          route: 'Slow IV',
          frequency: 'Recheck glucose after 15 min',
          maxOrNote: 'Dilute 50% 1:4 with water/saline to make 10% for children',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Warmth/pain at IV site', 'Phlebitis / venous irritation'],
        serious: ['Tissue necrosis if extravasated', 'Hyperglycaemia', 'Fluid overload'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Always verify IV patency first—extravasation of 50% dextrose causes severe tissue injury.',
        'Recheck capillary blood glucose 15 minutes post-dose and follow with oral snack/meal once awake.',
        'In malnourished or alcohol-dependent adults, consider thiamine before/with dextrose where indicated.',
      ],
    },
  },
  {
    slug: 'atropine',
    name: 'Atropine Sulphate',
    aliases: ['Atropine'],
    category: 'emergency',
    drugClass: 'Anticholinergic / Antimuscarinic',
    levelOfCare: 'B',
    isEmergency: true,
    isHighAlert: true,
    forms: ['Injection 0.6 mg/mL', 'Injection 1 mg/mL'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Organophosphate Poisoning & Bradycardia',
    description: {
      source: 'edliz-2020',
      content:
        'Anticholinergic agent that blocks vagal stimulation to increase heart rate and dries excessive secretions in organophosphate poisoning.',
    },
    uses: {
      source: 'edliz-2020',
      content: [
        'Symptomatic bradycardia',
        'Organophosphate / carbamate poisoning (first-line antidote)',
        'Reversal of cholinergic excess',
      ],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Symptomatic bradycardia)',
          dose: '0.5–1 mg',
          route: 'IV push',
          frequency: 'Repeat every 3–5 min as needed',
          maxOrNote: 'Max total 3 mg',
        },
        {
          ageGroup: 'Adult (Organophosphate poisoning)',
          dose: '1–2 mg (higher if severe)',
          route: 'IV',
          frequency: 'Double/repeat every 5–10 min until secretions clear',
          maxOrNote: 'Titrate to clear lungs ("atropinisation")',
        },
        {
          ageGroup: 'Child (Organophosphate poisoning)',
          dose: '0.02–0.05 mg/kg',
          route: 'IV',
          frequency: 'Repeat every 5–10 min until secretions clear',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Dry mouth', 'Tachycardia', 'Blurred vision', 'Urinary retention', 'Flushing'],
        serious: ['Delirium/agitation (anticholinergic toxicity)', 'Arrhythmias', 'Hyperthermia'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'In organophosphate poisoning, auscultate chest frequently—endpoint is clear lungs/reduced secretions, NOT dilated pupils alone.',
        'Monitor ECG/heart rate, blood pressure, temperature, and urine output.',
        'Staff should wear PPE when caring for organophosphate-exposed patients.',
      ],
    },
  },
  {
    slug: 'naloxone',
    name: 'Naloxone',
    aliases: ['Narcan'],
    category: 'emergency',
    drugClass: 'Opioid Receptor Antagonist',
    levelOfCare: 'B',
    isEmergency: true,
    isHighAlert: true,
    forms: ['Injection 0.4 mg/mL'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Poisoning & Opioid Overdose',
    description: {
      source: 'edliz-2020',
      content:
        'Specific opioid antagonist that rapidly reverses respiratory depression and sedation caused by opioid overdose.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Opioid-induced respiratory depression / overdose', 'Suspected opioid coma'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Opioid overdose)',
          dose: '0.4–2 mg',
          route: 'IV, IM, or SC',
          frequency: 'Repeat every 2–3 min if no response',
          maxOrNote: 'Max 10 mg; reassess if no response',
        },
        {
          ageGroup: 'Child',
          dose: '0.01 mg/kg (if no response: 0.1 mg/kg)',
          route: 'IV or IM',
          frequency: 'Repeat every 2–3 min as needed',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Nausea', 'Vomiting', 'Sweating', 'Agitation', 'Return of pain'],
        serious: ['Acute opioid withdrawal syndrome', 'Hypertension', 'Pulmonary oedema', 'Arrhythmias'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Naloxone wears off faster (30–60 min) than most opioids—continue monitoring RR and SpO2 for at least 2–4 hours.',
        'Titrate gently in opioid-dependent patients to restore breathing without precipitating violent withdrawal.',
      ],
    },
  },
  {
    slug: 'hydrocortisone-iv',
    name: 'Hydrocortisone',
    aliases: ['Solu-Cortef'],
    category: 'emergency',
    drugClass: 'Corticosteroid (Short-acting)',
    levelOfCare: 'C',
    isEmergency: true,
    forms: ['Powder for injection 100 mg vial'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Anaphylaxis & Severe Asthma',
    description: {
      source: 'edliz-2020',
      content:
        'Rapid-acting systemic corticosteroid used to reduce severe inflammation, airway oedema, and adrenal insufficiency.',
    },
    uses: {
      source: 'edliz-2020',
      content: [
        'Severe acute asthma (when unable to take oral prednisolone)',
        'Adjunct in severe anaphylaxis (after adrenaline)',
        'Acute adrenal crisis',
      ],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Severe asthma / Anaphylaxis)',
          dose: '100–200 mg',
          route: 'Slow IV or IM',
          frequency: 'Every 6 hours',
        },
        {
          ageGroup: 'Child (Severe asthma / Anaphylaxis)',
          dose: '4 mg/kg',
          route: 'Slow IV or IM',
          frequency: 'Every 6 hours',
          maxOrNote: 'Max 100 mg per dose',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Hyperglycaemia', 'Fluid retention', 'Mood changes', 'GI upset'],
        serious: ['GI bleeding', 'Increased infection risk', 'Electrolyte disturbances (hypokalaemia)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'In anaphylaxis, hydrocortisone NEVER replaces adrenaline—always give adrenaline IM first.',
        'Monitor blood glucose in diabetic patients and switch to oral prednisolone once able to swallow.',
      ],
    },
  },
  {
    slug: 'activated-charcoal',
    name: 'Activated Charcoal',
    aliases: ['Charcoal'],
    category: 'emergency',
    drugClass: 'Adsorbent / Antidote',
    levelOfCare: 'C',
    isEmergency: true,
    forms: ['Oral powder / suspension 25 g, 50 g'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Acute Poisoning',
    description: {
      source: 'edliz-2020',
      content:
        'Porous carbon powder that binds many ingested toxins inside the GI tract to reduce systemic absorption.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Recent acute oral poisoning/overdose (ideally within 1 hour of ingestion)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult',
          dose: '50 g (mixed in water)',
          route: 'PO (or NG tube if intubated)',
          frequency: 'Single dose (repeated only for specific toxins)',
        },
        {
          ageGroup: 'Child',
          dose: '1 g/kg',
          route: 'PO',
          frequency: 'Single dose',
          maxOrNote: 'Max 50 g',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Black stools', 'Nausea', 'Vomiting', 'Constipation'],
        serious: ['Aspiration pneumonitis (if drowsy/unprotected airway)', 'Bowel obstruction'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'CONTRAINDICATED in drowsy/unconscious patients without a protected airway, and in corrosive (acid/alkali), petroleum/paraffin, iron, or lithium ingestion.',
        'Warn patients that stools will turn black—this is harmless.',
      ],
    },
  },

  // ================= ANALGESICS & ANTIPYRETICS =================
  {
    slug: 'paracetamol',
    name: 'Paracetamol',
    aliases: ['Acetaminophen', 'Panadol', 'PCM'],
    category: 'analgesics',
    drugClass: 'Non-opioid Analgesic / Antipyretic',
    levelOfCare: 'C',
    forms: ['Tablets 500 mg', 'Syrup 120 mg/5 mL', 'Suppositories 125 mg, 250 mg, 500 mg', 'IV 10 mg/mL (hospital)'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Pain & Fever',
    description: {
      source: 'edliz-2020',
      content:
        'First-line analgesic and antipyretic for mild-to-moderate pain and fever across all age groups, with minimal GI irritation.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Mild-to-moderate pain', 'Fever reduction', 'Headache, toothache, musculoskeletal pain', 'Safe first-line option in pregnancy'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult',
          dose: '500–1000 mg (1–2 tablets)',
          route: 'PO',
          frequency: 'Every 4–6 hours PRN',
          maxOrNote: 'Max 4 g (8 tablets) in 24 hours',
        },
        {
          ageGroup: 'Child (≥3 months)',
          dose: '15 mg/kg/dose',
          route: 'PO or PR',
          frequency: 'Every 6 hours PRN',
          maxOrNote: 'Max 4 doses in 24 hours (max 60 mg/kg/day)',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Rare at therapeutic doses', 'Mild rash (rare)'],
        serious: ['Severe hepatotoxicity / liver failure in overdose'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Always check for hidden paracetamol in combination cold/flu preparations to prevent accidental overdose.',
        'Reduce max daily dose in severe liver disease, chronic alcohol use, or weight <50 kg.',
        'Counsel parents on exact mL dose using a syringe rather than kitchen spoons.',
      ],
    },
  },
  {
    slug: 'ibuprofen',
    name: 'Ibuprofen',
    aliases: ['Brufen', 'Advil'],
    category: 'analgesics',
    drugClass: 'NSAID (Anti-inflammatory)',
    levelOfCare: 'C',
    forms: ['Tablets 200 mg, 400 mg', 'Oral suspension 100 mg/5 mL'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Mild–Moderate Pain & Inflammation',
    description: {
      source: 'edliz-2020',
      content:
        'Non-steroidal anti-inflammatory drug (NSAID) that reduces pain, fever, and inflammation by inhibiting prostaglandin synthesis.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Musculoskeletal pain and sprains', 'Dysmenorrhoea (period pain)', 'Dental pain', 'Fever in children >3 months'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult',
          dose: '200–400 mg',
          route: 'PO (with food)',
          frequency: 'Every 8 hours (TID)',
          maxOrNote: 'Max 1200–2400 mg/day depending on severity',
        },
        {
          ageGroup: 'Child (>3 months)',
          dose: '5–10 mg/kg/dose',
          route: 'PO (with food/milk)',
          frequency: 'Every 6–8 hours',
          maxOrNote: 'Max 30 mg/kg/day; avoid if dehydrated',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Dyspepsia / heartburn', 'Nausea', 'Abdominal pain', 'Dizziness'],
        serious: ['GI ulceration / bleeding', 'Acute kidney injury', 'Asthma exacerbation', 'Fluid retention / elevated BP'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Give with food or milk to reduce stomach irritation.',
        'AVOID in active peptic ulcer disease, severe dehydration/AKI, NSAID-sensitive asthma, and 3rd trimester of pregnancy.',
        'Screen for renal impairment or concurrent anticoagulants/other NSAIDs.',
      ],
    },
  },
  {
    slug: 'diclofenac',
    name: 'Diclofenac',
    aliases: ['Voltaren'],
    category: 'analgesics',
    drugClass: 'NSAID (Anti-inflammatory)',
    levelOfCare: 'B',
    forms: ['Tablets 25 mg, 50 mg', 'Injection 75 mg/3 mL IM', 'Suppositories 100 mg'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Acute Pain / Renal Colic',
    description: {
      source: 'edliz-2020',
      content:
        'Potent NSAID widely used in E.D./OPD for acute musculoskeletal pain, postoperative pain, and renal colic.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Renal / ureteric colic', 'Acute gout', 'Moderate-to-severe musculoskeletal pain', 'Postoperative pain'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (PO)',
          dose: '50 mg',
          route: 'PO (with food)',
          frequency: 'Every 8 hours (TID)',
          maxOrNote: 'Max 150 mg/day',
        },
        {
          ageGroup: 'Adult (Acute IM)',
          dose: '75 mg',
          route: 'Deep IM (gluteal)',
          frequency: 'Once daily (max 2 days)',
          maxOrNote: 'Max 150 mg/day total',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Gastric irritation', 'Nausea', 'Headache', 'Pain at IM injection site'],
        serious: ['GI bleeding/perforation', 'Renal impairment', 'Cardiovascular thrombotic risk', 'Severe skin reactions'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Use lowest effective dose for the shortest possible duration.',
        'Avoid in dehydration, CKD, heart failure, peptic ulcer history, and 3rd trimester pregnancy.',
        'Give IM deeply into the upper outer quadrant to prevent sterile abscess/necrosis.',
      ],
    },
  },
  {
    slug: 'tramadol',
    name: 'Tramadol',
    aliases: ['Tramal'],
    category: 'analgesics',
    drugClass: 'Weak Opioid Analgesic',
    levelOfCare: 'B',
    forms: ['Capsules/tablets 50 mg', 'Injection 50 mg/mL (100 mg/2 mL)'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Moderate Pain',
    description: {
      source: 'edliz-2020',
      content:
        'Centrally acting synthetic opioid analgesic used for moderate-to-severe acute or chronic pain.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Moderate-to-severe acute pain', 'Postoperative pain', 'Fractures / trauma pain (OPD/E.D.)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult',
          dose: '50–100 mg',
          route: 'PO, IM, or slow IV',
          frequency: 'Every 6–8 hours PRN',
          maxOrNote: 'Max 400 mg/day',
        },
        {
          ageGroup: 'Child (<12 yrs)',
          dose: 'Not routinely recommended',
          route: '—',
          frequency: '—',
          maxOrNote: 'Use paracetamol/ibuprofen or specialist advice',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Nausea/vomiting', 'Dizziness', 'Drowsiness', 'Sweating', 'Constipation'],
        serious: ['Seizures (lowers seizure threshold)', 'Respiratory depression', 'Serotonin syndrome', 'Dependence'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Use with caution in patients with epilepsy or on serotonergic drugs (e.g., SSRIs).',
        'Assess pain score and sedation/respiratory rate before and after administration.',
        'Warn ambulatory OPD patients not to drive or operate machinery.',
      ],
    },
  },
  {
    slug: 'morphine',
    name: 'Morphine Sulphate',
    aliases: ['Morphine', 'MST'],
    category: 'analgesics',
    drugClass: 'Strong Opioid Analgesic',
    levelOfCare: 'B',
    isHighAlert: true,
    forms: ['Injection 10 mg/mL, 15 mg/mL', 'Oral solution 10 mg/5 mL', 'Immediate-release tablets 10 mg'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Severe Pain & Palliative Care',
    description: {
      source: 'edliz-2020',
      content:
        'Gold-standard strong opioid analgesic for severe acute pain, trauma, myocardial infarction, and palliative care.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Severe acute trauma/postoperative pain', 'Acute myocardial infarction', 'Severe cancer/palliative pain', 'Acute pulmonary oedema (adjunct)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Acute IV)',
          dose: '2.5–5 mg (titrate slowly)',
          route: 'Slow IV',
          frequency: 'Repeat every 5–10 min until pain controlled',
          maxOrNote: 'Then 5–10 mg q4h PRN; monitor RR',
        },
        {
          ageGroup: 'Adult (PO IR)',
          dose: '5–10 mg',
          route: 'PO',
          frequency: 'Every 4 hours PRN',
          maxOrNote: 'Lower dose in elderly/frail',
        },
        {
          ageGroup: 'Child (>1 yr)',
          dose: '0.1–0.2 mg/kg',
          route: 'Slow IV / IM / PO',
          frequency: 'Every 4 hours PRN',
          maxOrNote: 'Max 10 mg single dose',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Constipation', 'Nausea/vomiting', 'Drowsiness', 'Pruritus', 'Pinpoint pupils (miosis)'],
        serious: ['Respiratory depression', 'Hypotension', 'Severe sedation / coma', 'Dependence'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'HIGH-ALERT CONTROLLED DRUG: Double-check dose and co-sign register per facility policy.',
        'Monitor respiratory rate (hold if RR <10–12/min in adults), SpO2, BP, sedation, and pain score.',
        'Keep naloxone immediately available.',
        'Co-prescribe/recommend a laxative for patients on regular oral morphine.',
      ],
    },
  },
  {
    slug: 'aspirin',
    name: 'Aspirin (Acetylsalicylic Acid)',
    aliases: ['ASA', 'Acetylsalicylic acid'],
    category: 'analgesics',
    drugClass: 'NSAID / Antiplatelet',
    levelOfCare: 'C',
    forms: ['Tablets 75 mg, 150 mg (low-dose)', 'Tablets 300 mg'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'ACS / Antiplatelet & Pain',
    description: {
      source: 'edliz-2020',
      content:
        'Salicylate analgesic and irreversible antiplatelet agent essential in acute coronary syndrome and secondary cardiovascular prevention.',
    },
    uses: {
      source: 'edliz-2020',
      content: [
        'Acute chest pain / suspected myocardial infarction (loading dose)',
        'Secondary prevention of stroke & ischaemic heart disease (low-dose)',
        'Mild-to-moderate pain (adults only)',
      ],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Suspected MI / ACS)',
          dose: '300 mg (chewed)',
          route: 'PO chewed immediately',
          frequency: 'Single loading dose',
        },
        {
          ageGroup: 'Adult (Secondary prevention)',
          dose: '75–150 mg',
          route: 'PO',
          frequency: 'Once daily',
        },
        {
          ageGroup: 'Child (<16 yrs)',
          dose: 'CONTRAINDICATED',
          route: '—',
          frequency: '—',
          maxOrNote: 'Risk of Reye syndrome',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Dyspepsia', 'Heartburn', 'Easy bruising'],
        serious: ['GI bleeding / peptic ulcer', 'Bronchospasm (aspirin-sensitive asthma)', 'Reye syndrome in children'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'For acute MI/chest pain, instruct the patient to CHEW the 300 mg tablet for rapid absorption.',
        'Never give to children/adolescents <16 years for fever/viral illness (Reye syndrome).',
        'Avoid in active GI bleeding, severe haemophilia, or known aspirin allergy.',
      ],
    },
  },

  // ================= ANTIBIOTICS & ANTIMICROBIALS =================
  {
    slug: 'amoxicillin',
    name: 'Amoxicillin',
    aliases: ['Amoxil'],
    category: 'antibiotics',
    drugClass: 'Penicillin Antibiotic',
    levelOfCare: 'C',
    forms: ['Capsules/tablets 250 mg, 500 mg', 'Oral suspension 125 mg/5 mL, 250 mg/5 mL'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Respiratory, ENT & Urinary Infections',
    description: {
      source: 'edliz-2020',
      content:
        'Broad-spectrum beta-lactam penicillin widely used as first-line oral antibiotic in Zimbabwean primary care and OPD.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Community-acquired pneumonia (mild/moderate)', 'Acute otitis media & sinusitis', 'Dental abscess', 'Uncomplicated UTI (selected cases)', 'H. pylori eradication (combination)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult',
          dose: '500 mg',
          route: 'PO',
          frequency: 'Every 8 hours (TID) for 5–7 days',
        },
        {
          ageGroup: 'Child (Pneumonia)',
          dose: '40 mg/kg/dose (or 25–45 mg/kg/dose)',
          route: 'PO',
          frequency: 'Every 12 hours (BID) for 5 days',
          maxOrNote: 'Verify exact band in EDLIZ pneumonia chart',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Diarrhoea', 'Nausea', 'Skin rash', 'Oral/vaginal thrush'],
        serious: ['Anaphylaxis (penicillin allergy)', 'C. difficile colitis', 'Severe cutaneous reactions'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'ALWAYS ask about previous penicillin allergy before administering.',
        'Counsel patient to complete the full prescribed course even if feeling better.',
        'Reconstituted suspension usually expires in 7 days (refrigerate or store cool per label).',
      ],
    },
  },
  {
    slug: 'amoxicillin-clavulanate',
    name: 'Amoxicillin / Clavulanic Acid',
    aliases: ['Co-amoxiclav', 'Augmentin'],
    category: 'antibiotics',
    drugClass: 'Beta-lactam / Beta-lactamase Inhibitor',
    levelOfCare: 'B',
    forms: ['Tablets 625 mg (500/125), 1 g (875/125)', 'Suspension 228.5 mg/5 mL, 457 mg/5 mL', 'IV 1.2 g vial'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Resistant/Moderate Bacterial Infections',
    description: {
      source: 'edliz-2020',
      content:
        'Amoxicillin combined with clavulanic acid to overcome beta-lactamase producing bacteria.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Human/animal bite wounds', 'Moderate-to-severe pneumonia', 'Complicated skin/soft tissue infections', 'Sinusitis/otitis not responding to amoxicillin'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (PO)',
          dose: '625 mg',
          route: 'PO (with food)',
          frequency: 'Every 8 hours (TID) for 5–7 days',
        },
        {
          ageGroup: 'Adult (Severe IV)',
          dose: '1.2 g',
          route: 'IV',
          frequency: 'Every 8 hours',
        },
        {
          ageGroup: 'Child',
          dose: '25–45 mg/kg/day (amoxicillin component)',
          route: 'PO',
          frequency: 'Divided every 8–12 hours',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Diarrhoea (more common than amoxicillin alone)', 'Nausea', 'Rash', 'Candidiasis'],
        serious: ['Anaphylaxis', 'Cholestatic jaundice / hepatitis', 'C. difficile colitis'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Screen for penicillin allergy and previous co-amoxiclav-associated jaundice.',
        'Advise taking at the start of a meal to reduce GI upset and improve absorption.',
      ],
    },
  },
  {
    slug: 'ceftriaxone',
    name: 'Ceftriaxone',
    aliases: ['Rocephin'],
    category: 'antibiotics',
    drugClass: '3rd-Generation Cephalosporin',
    levelOfCare: 'B',
    forms: ['Powder for injection 250 mg, 500 mg, 1 g, 2 g vials'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Sepsis, Meningitis, Severe Pneumonia, STI',
    description: {
      source: 'edliz-2020',
      content:
        'Long-acting parenteral cephalosporin with excellent CSF penetration; cornerstone empiric antibiotic in E.D. and inpatient care.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Bacterial meningitis', 'Severe sepsis / severe pneumonia', 'Typhoid fever (severe)', 'Gonorrhoea (single IM dose)', 'Complicated pyelonephritis'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Severe infection)',
          dose: '1–2 g',
          route: 'IV or IM',
          frequency: 'Once daily (2 g BID for meningitis)',
        },
        {
          ageGroup: 'Adult (Gonorrhoea)',
          dose: '250–500 mg',
          route: 'IM',
          frequency: 'Single stat dose',
          maxOrNote: 'Verify current national STI guideline dose',
        },
        {
          ageGroup: 'Child (Severe/Meningitis)',
          dose: '50–100 mg/kg/day',
          route: 'IV or IM',
          frequency: 'Once daily (or divided q12h in meningitis)',
          maxOrNote: 'Max 4 g/day',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Pain at IM site', 'Diarrhoea', 'Mild rash', 'Elevated LFTs'],
        serious: ['Anaphylaxis', 'C. difficile colitis', 'Biliary sludging', 'Calcium-ceftriaxone precipitation in neonates'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'NEVER mix or infuse in the same IV line as calcium-containing fluids (e.g., Ringer’s Lactate) — especially dangerous in neonates.',
        'Avoid in neonates with jaundice/hyperbilirubinaemia (use cefotaxime).',
        'For IM use, dissolve in 1% lignocaine if supplied; NEVER give lignocaine-mixed solution IV.',
      ],
    },
  },
  {
    slug: 'metronidazole',
    name: 'Metronidazole',
    aliases: ['Flagyl'],
    category: 'antibiotics',
    drugClass: 'Nitroimidazole Antibiotic / Antiprotozoal',
    levelOfCare: 'C',
    forms: ['Tablets 200 mg, 400 mg', 'Suspension 200 mg/5 mL', 'IV infusion 500 mg/100 mL'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Anaerobic & Protozoal Infections',
    description: {
      source: 'edliz-2020',
      content:
        'Essential anaerobic antibacterial and antiprotozoal medicine used for GI, dental, pelvic, and parasitic infections.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Trichomoniasis & bacterial vaginosis', 'Amoebiasis & giardiasis', 'Dental & pelvic inflammatory infections', 'Intra-abdominal anaerobic infections'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Anaerobic / PID)',
          dose: '400 mg',
          route: 'PO (or 500 mg IV)',
          frequency: 'Every 8 hours (TID) for 5–7 days',
        },
        {
          ageGroup: 'Adult (BV / Trichomonas)',
          dose: '2 g stat OR 400 mg BID × 7 days',
          route: 'PO',
          frequency: 'Per STI protocol',
        },
        {
          ageGroup: 'Child',
          dose: '7.5 mg/kg/dose',
          route: 'PO or IV',
          frequency: 'Every 8 hours (TID)',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Metallic taste', 'Nausea', 'Dark urine', 'Headache'],
        serious: ['Peripheral neuropathy (prolonged use)', 'Disulfiram-like reaction with alcohol', 'Seizures (rare)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'STRICTLY advise NO ALCOHOL during treatment and for at least 48 hours after the last dose (severe vomiting/flushing).',
        'Take tablets with or after food to reduce nausea and metallic taste.',
        'Warn patient urine may look darker brown/reddish (harmless).',
      ],
    },
  },
  {
    slug: 'ciprofloxacin',
    name: 'Ciprofloxacin',
    aliases: ['Cipro'],
    category: 'antibiotics',
    drugClass: 'Fluoroquinolone Antibiotic',
    levelOfCare: 'B',
    forms: ['Tablets 250 mg, 500 mg', 'IV infusion 200 mg/100 mL'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'UTI, GI & Gram-negative Infections',
    description: {
      source: 'edliz-2020',
      content:
        'Broad-spectrum fluoroquinolone active against Gram-negative pathogens including Pseudomonas and Shigella.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Complicated UTI / acute pyelonephritis', 'Dysentery (bloody diarrhoea / Shigella)', 'Typhoid fever', 'STI syndromic protocols (where sensitive)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (UTI / GI)',
          dose: '500 mg',
          route: 'PO',
          frequency: 'Every 12 hours (BID) for 3–7 days',
        },
        {
          ageGroup: 'Child (Dysentery only if needed)',
          dose: '15 mg/kg/dose',
          route: 'PO',
          frequency: 'Every 12 hours for 3 days',
          maxOrNote: 'Max 500 mg/dose; reserve for clear indications',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Nausea', 'Diarrhoea', 'Headache', 'Dizziness', 'Photosensitivity'],
        serious: ['Tendinitis / Achilles tendon rupture', 'QT prolongation', 'Peripheral neuropathy', 'CNS confusion'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Separate from milk, antacids, iron, or zinc supplements by at least 2 hours (they block absorption).',
        'Avoid routinely in pregnancy, breastfeeding, and children unless benefits clearly outweigh risks.',
        'Advise patient to stop and report any sudden tendon/heel pain or swelling.',
      ],
    },
  },
  {
    slug: 'doxycycline',
    name: 'Doxycycline',
    aliases: ['Vibramycin'],
    category: 'antibiotics',
    drugClass: 'Tetracycline Antibiotic',
    levelOfCare: 'C',
    forms: ['Capsules/tablets 100 mg'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'STIs, Cholera, Atypical Pneumonia',
    description: {
      source: 'edliz-2020',
      content:
        'Oral tetracycline antibiotic widely used for STIs, atypical respiratory infections, cholera, and tick-bite fever.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Chlamydia / urethral & vaginal discharge / PID', 'Cholera (adults)', 'Atypical pneumonia', 'Tick-bite fever / rickettsial infections', 'Malaria prophylaxis'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Standard / STI)',
          dose: '100 mg',
          route: 'PO',
          frequency: 'Every 12 hours (BID) for 7–14 days',
        },
        {
          ageGroup: 'Adult (Cholera)',
          dose: '300 mg',
          route: 'PO',
          frequency: 'Single stat dose',
        },
        {
          ageGroup: 'Child <8 yrs',
          dose: 'Generally avoided',
          route: '—',
          frequency: '—',
          maxOrNote: 'Risk of permanent tooth discolouration',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Nausea', 'Heartburn / oesophagitis', 'Photosensitivity rash'],
        serious: ['Severe oesophageal ulceration', 'Benign intracranial hypertension (rare)', 'Tooth staining (<8 yrs)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Take with a full glass of water and stay UPRIGHT for at least 30 minutes (prevents oesophageal ulcers).',
        'Advise sun protection (increases sunburn risk).',
        'Avoid in pregnancy and generally in children under 8 years.',
      ],
    },
  },
  {
    slug: 'azithromycin',
    name: 'Azithromycin',
    aliases: ['Zithromax'],
    category: 'antibiotics',
    drugClass: 'Macrolide Antibiotic',
    levelOfCare: 'B',
    forms: ['Tablets 250 mg, 500 mg', 'Oral suspension 200 mg/5 mL'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'STIs, Cholera, Respiratory Infections',
    description: {
      source: 'edliz-2020',
      content:
        'Long-acting macrolide antibiotic offering convenient once-daily or single-dose therapy.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Chlamydia / gonorrhoea dual therapy', 'Community-acquired pneumonia (atypical)', 'Cholera (children/pregnant women)', 'Typhoid fever (uncomplicated)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Chlamydia / STI)',
          dose: '1 g',
          route: 'PO',
          frequency: 'Single stat dose',
        },
        {
          ageGroup: 'Adult (Respiratory)',
          dose: '500 mg',
          route: 'PO',
          frequency: 'Once daily for 3 days',
        },
        {
          ageGroup: 'Child',
          dose: '10 mg/kg',
          route: 'PO',
          frequency: 'Once daily for 3 days (or 20 mg/kg stat for cholera)',
          maxOrNote: 'Max 500 mg/day',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Abdominal cramps', 'Nausea', 'Diarrhoea', 'Headache'],
        serious: ['QT prolongation / arrhythmia', 'Hepatotoxicity', 'Severe allergic reaction'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Safe alternative in penicillin-allergic patients for many respiratory infections.',
        'Use with caution in patients taking other QT-prolonging drugs (e.g., haloperidol).',
      ],
    },
  },
  {
    slug: 'cotrimoxazole',
    name: 'Co-trimoxazole (TMP-SMX)',
    aliases: ['Septrin', 'Bactrim', 'TMP-SMX'],
    category: 'antibiotics',
    drugClass: 'Sulphonamide / Trimethoprim',
    levelOfCare: 'C',
    forms: ['Tablets 480 mg, 960 mg', 'Oral suspension 240 mg/5 mL'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'HIV Prophylaxis (CPT) & PCP',
    description: {
      source: 'edliz-2020',
      content:
        'Essential antibiotic combination central to Zimbabwe’s HIV programme for prophylaxis and treatment of opportunistic infections.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['HIV opportunistic infection prophylaxis (CPT)', 'Pneumocystis pneumonia (PCP) treatment', 'Toxoplasmosis prophylaxis', 'Selected UTIs'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (HIV prophylaxis)',
          dose: '960 mg (1 double-strength tab)',
          route: 'PO',
          frequency: 'Once daily',
        },
        {
          ageGroup: 'Child (HIV prophylaxis)',
          dose: 'Weight-band dosing (EDLIZ/ART chart)',
          route: 'PO',
          frequency: 'Once daily',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Nausea', 'Rash', 'Mild hyperkalaemia', 'Photosensitivity'],
        serious: ['Stevens-Johnson syndrome (SJS)', 'Severe bone marrow suppression', 'Anaphylaxis'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'STOP immediately and escalate if patient develops mucosal sores, blistering rash, or high fever (possible SJS).',
        'Encourage good fluid intake to reduce crystalluria risk.',
        'Monitor FBC and renal function on high-dose treatment.',
      ],
    },
  },
  {
    slug: 'gentamicin',
    name: 'Gentamicin',
    aliases: ['Garamycin'],
    category: 'antibiotics',
    drugClass: 'Aminoglycoside Antibiotic',
    levelOfCare: 'B',
    isHighAlert: true,
    forms: ['Injection 40 mg/mL (80 mg/2 mL)', 'Paediatric 20 mg/2 mL'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Neonatal Sepsis & Severe Gram-negative Infections',
    description: {
      source: 'edliz-2020',
      content:
        'Bactericidal aminoglycoside used with beta-lactams (e.g., benzylpenicillin/ampicillin) for severe sepsis and neonatal infections.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Neonatal sepsis (first-line with penicillin)', 'Severe pyelonephritis / urosepsis', 'Severe pelvic or intra-abdominal sepsis'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (normal renal function)',
          dose: '5–7 mg/kg (once daily) OR 80 mg q8h',
          route: 'IV or IM',
          frequency: 'Once daily preferred per protocol',
          maxOrNote: 'Adjust for renal impairment',
        },
        {
          ageGroup: 'Neonate / Child',
          dose: 'Neonate: 3–5 mg/kg; Child: 5–7.5 mg/kg',
          route: 'IV or IM',
          frequency: 'Once daily (preterm q36–48h)',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Injection site discomfort'],
        serious: ['Nephrotoxicity (AKI)', 'Ototoxicity (hearing loss / vertigo)', 'Neuromuscular blockade (rare)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Monitor urine output, serum creatinine/urea, and signs of hearing loss or dizziness.',
        'Limit duration (typically ≤5–7 days) unless specialist directs otherwise.',
        'NEVER mix in the same syringe or IV bag as penicillins/cephalosporins.',
      ],
    },
  },
  {
    slug: 'benzylpenicillin',
    name: 'Benzylpenicillin (Penicillin G)',
    aliases: ['Pen G', 'Crystalline penicillin'],
    category: 'antibiotics',
    drugClass: 'Natural Penicillin (Parenteral)',
    levelOfCare: 'B',
    forms: ['Powder for injection 1 MU, 5 MU vials'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Severe Pneumonia & Neonatal Sepsis',
    description: {
      source: 'edliz-2020',
      content:
        'Parenteral penicillin used in inpatient settings for severe streptococcal, pneumococcal, and neonatal infections.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Severe pneumonia (often with gentamicin)', 'Neonatal sepsis', 'Severe cellulitis / erysipelas', 'Meningitis (selected pathogens)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Severe infection)',
          dose: '2–4 MU',
          route: 'IV',
          frequency: 'Every 4–6 hours',
        },
        {
          ageGroup: 'Child',
          dose: '50,000 units/kg/dose',
          route: 'IV or IM',
          frequency: 'Every 6 hours',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Pain at IM site', 'Diarrhoea', 'Mild rash'],
        serious: ['Anaphylaxis', 'Neurotoxicity/seizures (very high doses in renal failure)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Confirm NO penicillin allergy prior to administration.',
        'Step down to oral amoxicillin once clinically improving and able to tolerate PO.',
      ],
    },
  },
];
