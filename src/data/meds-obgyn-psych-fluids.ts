import { Medication } from '../types/medication';

export const MEDS_OBGYN_PSYCH_FLUIDS: Medication[] = [
  // ================= OB/GYN ESSENTIALS =================
  {
    slug: 'oxytocin',
    name: 'Oxytocin',
    aliases: ['Syntocinon', 'Pitocin'],
    category: 'obgyn',
    drugClass: 'Uterotonic Hormone',
    levelOfCare: 'C',
    isEmergency: true,
    isHighAlert: true,
    forms: ['Injection 5 IU/mL, 10 IU/mL ampoule'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Active Management of 3rd Stage & PPH',
    description: {
      source: 'edliz-2020',
      content:
        'First-line uterotonic that contracts uterine smooth muscle to prevent and treat postpartum haemorrhage (PPH).',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Active management of third stage of labour (AMTSL)', 'Postpartum haemorrhage (PPH)', 'Induction/augmentation of labour (hospital only)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'AMTSL (Prevention of PPH)',
          dose: '10 IU',
          route: 'IM (within 1 min of delivery)',
          frequency: 'Single stat dose',
        },
        {
          ageGroup: 'PPH Treatment',
          dose: '20 IU in 1 L IV crystalloid (or 10 IU IM)',
          route: 'IV infusion',
          frequency: '60 drops/min initially, then titrate to uterine tone',
          maxOrNote: 'Max 60 IU total in 24 hrs',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Nausea', 'Vomiting', 'Abdominal cramping', 'Flushing'],
        serious: ['Water intoxication (prolonged high-dose IV)', 'Uterine rupture / foetal distress (if misused in labour)', 'Hypotension (rapid IV bolus)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Store in refrigerator (2–8°C) to preserve potency (check heat-stability label).',
        'Before giving IM for AMTSL, confirm NO undiagnosed second twin.',
        'Monitor uterine tone, vaginal bleeding, BP, HR, and strict fluid balance.',
      ],
    },
  },
  {
    slug: 'misoprostol',
    name: 'Misoprostol',
    aliases: ['Cytotec'],
    category: 'obgyn',
    drugClass: 'Prostaglandin E1 Analogue / Uterotonic',
    levelOfCare: 'C',
    forms: ['Tablets 200 mcg'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'PPH & Incomplete Miscarriage',
    description: {
      source: 'edliz-2020',
      content:
        'Heat-stable prostaglandin used to prevent and treat PPH (especially where cold-chain oxytocin is unavailable) and manage incomplete miscarriage.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['PPH prevention (when oxytocin unavailable)', 'PPH treatment (adjunct)', 'Incomplete miscarriage / post-abortion care'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'PPH Prevention',
          dose: '600 mcg (3 × 200 mcg)',
          route: 'PO or sublingual',
          frequency: 'Single stat dose',
        },
        {
          ageGroup: 'PPH Treatment',
          dose: '800 mcg (4 × 200 mcg)',
          route: 'Sublingual',
          frequency: 'Single dose',
        },
        {
          ageGroup: 'Incomplete miscarriage',
          dose: '600 mcg PO or 400 mcg sublingual',
          route: 'PO / SL',
          frequency: 'Per MoHCC PAC protocol',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Shivering / chills', 'Fever (transient)', 'Diarrhoea', 'Abdominal cramps', 'Nausea'],
        serious: ['Uterine hyperstimulation / rupture (in intact pregnancy with scar)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Reassure mother that shivering and transient fever are common expected effects—distinguish from sepsis if persistent.',
        'Heat-stable: store in dry blister packs away from humidity.',
      ],
    },
  },
  {
    slug: 'magnesium-sulphate',
    name: 'Magnesium Sulphate (MgSO₄)',
    aliases: ['MgSO4', 'Mag Sulph'],
    category: 'obgyn',
    drugClass: 'Anticonvulsant / Electrolyte',
    levelOfCare: 'C',
    isEmergency: true,
    isHighAlert: true,
    forms: ['Injection 50% (5 g/10 mL or 1 g/2 mL)'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Pre-eclampsia & Eclampsia (Pritchard/Zuspan)',
    description: {
      source: 'edliz-2020',
      content:
        'Drug of choice for preventing and treating eclamptic seizures in severe pre-eclampsia and eclampsia.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Eclampsia (first-line)', 'Severe pre-eclampsia seizure prophylaxis', 'Severe refractory acute asthma (IV adjunct, specialist)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Loading (Pritchard regimen)',
          dose: '4 g slow IV (over 10–15 min) + 10 g IM (5 g each buttock)',
          route: 'IV + Deep IM',
          frequency: 'Stat loading dose',
          maxOrNote: 'Verify exact dilution (4 g in 20 mL NS/water for slow IV)',
        },
        {
          ageGroup: 'Maintenance (Pritchard)',
          dose: '5 g IM (alternate buttocks)',
          route: 'Deep IM',
          frequency: 'Every 4 hours × 24 hrs after last fit or delivery',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Warm flushing sensation', 'Pain at IM site', 'Nausea', 'Mild muscle weakness'],
        serious: ['Magnesium toxicity: loss of patellar reflexes, respiratory depression (<16/min), oliguria, cardiac arrest'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'BEFORE EVERY MAINTENANCE DOSE check the 3 SAFETY CRITERIA: (1) Respiratory rate ≥16/min, (2) Patellar/knee-jerk reflexes PRESENT, (3) Urine output ≥30 mL/hr (≥100 mL in 4 hrs).',
        'If any criterion fails: HOLD the next dose and escalate immediately.',
        'ALWAYS keep **Calcium Gluconate 10% (10 mL = 1 g IV)** at the bedside as the antidote.',
      ],
    },
  },
  {
    slug: 'ferrous-sulphate-folic',
    name: 'Ferrous Sulphate + Folic Acid',
    aliases: ['Iron & Folic Acid', 'IFA', 'Fefol'],
    category: 'obgyn',
    drugClass: 'Haematinic / Antenatal Supplement',
    levelOfCare: 'C',
    forms: ['Tablets 200 mg ferrous sulphate (60 mg elemental iron) + 400 mcg folic acid'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Antenatal Care & Anaemia',
    description: {
      source: 'edliz-2020',
      content:
        'Routine antenatal iron and folate supplement preventing maternal anaemia and neural tube defects.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Antenatal prophylaxis of iron/folate deficiency', 'Iron-deficiency anaemia'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Pregnant woman (Prophylaxis)',
          dose: '1 tablet',
          route: 'PO',
          frequency: 'Once daily throughout pregnancy',
        },
        {
          ageGroup: 'Adult (Anaemia treatment)',
          dose: '200 mg ferrous sulphate',
          route: 'PO',
          frequency: '2–3 times daily (or alternate days if GI upset)',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Black/dark green stools', 'Constipation', 'Nausea', 'Epigastric discomfort'],
        serious: ['Severe acute iron poisoning in children (overdose)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Keep STRICTLY out of reach of children (accidental overdose can be fatal).',
        'Avoid taking with tea, coffee, milk, or antacids; vitamin C (e.g., orange juice) boosts absorption.',
        'Reassure mother that dark stools are harmless and expected.',
      ],
    },
  },

  // ================= IV FLUIDS & ELECTROLYTES =================
  {
    slug: 'normal-saline',
    name: 'Normal Saline (0.9% Sodium Chloride)',
    aliases: ['NS', '0.9% NaCl', 'Saline'],
    category: 'iv-fluids',
    drugClass: 'Isotonic Crystalloid IV Fluid',
    levelOfCare: 'C',
    forms: ['IV bag 500 mL, 1000 mL (1 L)'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Fluid Resuscitation & Dilution',
    description: {
      source: 'edliz-2020',
      content:
        'Isotonic saline solution used for intravascular volume resuscitation, shock, dehydration, and IV medication dilution.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Hypovolaemic/septic shock resuscitation', 'Severe dehydration', 'DKA initial fluid resuscitation', 'IV drug diluent & line flush'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Shock bolus)',
          dose: '500–1000 mL (reassess after each bolus)',
          route: 'IV rapid infusion',
          frequency: 'Per haemodynamic response',
        },
        {
          ageGroup: 'Child (Shock bolus)',
          dose: '20 mL/kg (10 mL/kg in severe malnutrition/cardiac)',
          route: 'IV bolus',
          frequency: 'Reassess perfusion after each bolus',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Rare when properly monitored'],
        serious: ['Fluid overload / pulmonary oedema', 'Hyperchloraemic metabolic acidosis (large volumes)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Use caution in heart failure, renal failure, severe anaemia, and severe acute malnutrition.',
        'Monitor lung bases (crackles), SpO2, BP, pulse, and strict I/O chart.',
      ],
    },
  },
  {
    slug: 'ringers-lactate',
    name: 'Ringer’s Lactate (Hartmann’s)',
    aliases: ['RL', 'Hartmanns', 'Lactated Ringers'],
    category: 'iv-fluids',
    drugClass: 'Balanced Isotonic Crystalloid',
    levelOfCare: 'C',
    forms: ['IV bag 500 mL, 1000 mL (1 L)'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Plan C Dehydration, Burns & Trauma',
    description: {
      source: 'edliz-2020',
      content:
        'Balanced isotonic crystalloid containing sodium, chloride, potassium, calcium, and lactate (buffers acidosis). Preferred for burns, cholera, and Plan C dehydration.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Severe dehydration (Plan C)', 'Cholera rehydration', 'Burns (Parkland formula)', 'Trauma & surgical resuscitation'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Plan C (Infant <12 mo)',
          dose: '100 mL/kg total (30 mL/kg over 1 hr, then 70 mL/kg over 5 hrs)',
          route: 'IV',
          frequency: 'Reassess every 1–2 hrs',
        },
        {
          ageGroup: 'Plan C (Child ≥12 mo & Adult)',
          dose: '100 mL/kg total (30 mL/kg over 30 min, then 70 mL/kg over 2.5 hrs)',
          route: 'IV',
          frequency: 'Reassess frequently',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Rare when properly monitored'],
        serious: ['Fluid overload / pulmonary oedema', 'Precipitation if mixed with ceftriaxone'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'NEVER infuse simultaneously with ceftriaxone in the same IV line (contains calcium).',
        'Assess pulse, capillary refill, urine output, and lung sounds frequently during rapid resuscitation.',
      ],
    },
  },
  {
    slug: 'dextrose-5',
    name: 'Dextrose 5% in Water (D5W)',
    aliases: ['D5W', '5% Glucose'],
    category: 'iv-fluids',
    drugClass: 'Maintenance Fluid / Carbohydrate',
    levelOfCare: 'C',
    forms: ['IV bag 500 mL, 1000 mL'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Maintenance Hydration & Drug Dilution',
    description: {
      source: 'edliz-2020',
      content:
        'Provides free water and modest calories; isotonic in the bag but becomes hypotonic once glucose is metabolised.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Preventing hypoglycaemia during fasting/IV therapy', 'IV drug dilution (e.g., oxytocin, artesunate)', 'Part of maintenance fluid regimen'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Maintenance)',
          dose: 'Individualised (typically 1.5–2.5 L/day combined)',
          route: 'IV infusion',
          frequency: 'Continuous per chart',
          maxOrNote: 'NOT suitable for hypovolaemic shock resuscitation',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Mild vein irritation'],
        serious: ['Hyponatraemia / cerebral oedema (if given alone in excess)', 'Hyperglycaemia'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'NEVER use D5W as a resuscitation bolus for shock—use Normal Saline or Ringer’s Lactate.',
        'Monitor blood glucose and serum sodium when used as continuous maintenance.',
      ],
    },
  },
  {
    slug: 'potassium-chloride-iv',
    name: 'Potassium Chloride (KCl) IV',
    aliases: ['KCl', 'Potassium'],
    category: 'iv-fluids',
    drugClass: 'Electrolyte Concentrate (HIGH-ALERT)',
    levelOfCare: 'B',
    isHighAlert: true,
    forms: ['Ampoule 15% (20 mmol/10 mL) — MUST DILUTE'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Hypokalaemia & DKA',
    description: {
      source: 'edliz-2020',
      content:
        'Essential electrolyte replacement for severe hypokalaemia and DKA management. Lethal if given undiluted.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Moderate-to-severe hypokalaemia', 'DKA potassium replacement (once urine output confirmed)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Peripheral IV)',
          dose: '20–40 mmol added to 1 L NS/fluid (max 40 mmol/L peripheral)',
          route: 'Slow IV infusion ONLY',
          frequency: 'Max rate 10 mmol/hr peripherally',
          maxOrNote: 'NEVER GIVE UNDILUTED IV BOLUS',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Pain/burning along peripheral vein'],
        serious: ['Fatal hyperkalaemia / cardiac arrest if given too fast or undiluted', 'Phlebitis'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'HIGH-ALERT MEDICATION: NEVER give KCl IV push/undiluted—always dilute thoroughly and invert bag to mix.',
        'Confirm adequate urine output BEFORE adding potassium to IV fluids.',
        'Monitor serum K+, ECG (if high-dose/severe), and IV site for extravasation.',
      ],
    },
  },

  // ================= ANTIPSYCHOTICS & MENTAL HEALTH =================
  {
    slug: 'haloperidol',
    name: 'Haloperidol',
    aliases: ['Haldol', 'Serenace'],
    category: 'antipsychotics',
    drugClass: 'Typical (1st-Generation) Antipsychotic',
    levelOfCare: 'B',
    isEmergency: true,
    isHighAlert: true,
    forms: ['Tablets 1.5 mg, 5 mg', 'Injection 5 mg/mL (acute IM)', 'Depot (haloperidol decanoate 50 mg/mL)'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Acute Psychosis, Mania & Severe Agitation',
    description: {
      source: 'edliz-2020',
      content:
        'High-potency first-generation (typical) dopamine D2 antagonist widely used in E.D., wards, and clinics for acute psychosis, severe agitation/delirium, and schizophrenia.',
    },
    uses: {
      source: 'edliz-2020',
      content: [
        'Schizophrenia & chronic psychotic disorders',
        'Acute severe agitation / violent psychosis (IM)',
        'Hyperactive delirium (low dose, short-term)',
        'Acute mania (adjunct)',
      ],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Acute agitation)',
          dose: '2.5–5 mg',
          route: 'IM (often combined with diazepam/promethazine per protocol)',
          frequency: 'Reassess after 30–60 min; max 15–20 mg/24 hrs',
        },
        {
          ageGroup: 'Adult (Maintenance PO)',
          dose: '1.5–5 mg',
          route: 'PO',
          frequency: 'Once or twice daily (elderly: start 0.5–1.5 mg)',
        },
        {
          ageGroup: 'Elderly / Frail (Delirium)',
          dose: '0.5–1 mg',
          route: 'PO or IM',
          frequency: 'PRN; lowest effective dose',
          maxOrNote: 'High fall & EPS sensitivity',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: [
          'Extrapyramidal symptoms (EPS): acute dystonia, akathisia, parkinsonism',
          'Sedation / drowsiness',
          'Dry mouth, constipation',
          'Orthostatic hypotension',
        ],
        serious: [
          'Neuroleptic Malignant Syndrome (NMS: fever, rigidity, confusion, autonomic instability — EMERGENCY)',
          'QT prolongation / Torsades de Pointes',
          'Tardive dyskinesia (prolonged use)',
        ],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Always rule out reversible medical causes of agitation first (hypoglycaemia, hypoxia, infection, head injury, intoxication).',
        'Watch closely for EPS (stiff neck, jaw spasm, tremor, pacing)—keep an anticholinergic (e.g., biperiden/benztropine) protocol available.',
        'Monitor vital signs, SpO2, temperature, and hydration; STOP immediately if high fever + severe muscle rigidity (possible NMS).',
        'Avoid in Parkinson’s disease and dementia with Lewy bodies; use extreme caution with other QT-prolonging drugs.',
      ],
    },
  },
  {
    slug: 'chlorpromazine',
    name: 'Chlorpromazine',
    aliases: ['CPZ', 'Largactil'],
    category: 'antipsychotics',
    drugClass: 'Typical (1st-Generation) Antipsychotic',
    levelOfCare: 'C',
    forms: ['Tablets 25 mg, 50 mg, 100 mg', 'Injection 25 mg/mL (50 mg/2 mL)'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Psychosis & Severe Agitation',
    description: {
      source: 'edliz-2020',
      content:
        'Low-potency, strongly sedating first-generation antipsychotic commonly available at primary and district level in Zimbabwe for psychosis and severe agitation.',
    },
    uses: {
      source: 'edliz-2020',
      content: [
        'Schizophrenia & acute psychotic episodes',
        'Severe acute agitation / restlessness',
        'Bipolar mania',
        'Intractable hiccups (selected cases)',
      ],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (PO)',
          dose: '25–100 mg initially; typical maintenance 100–300 mg/day',
          route: 'PO',
          frequency: 'Once at night or divided 2–3 times daily',
          maxOrNote: 'Lower dose in elderly (start 25 mg)',
        },
        {
          ageGroup: 'Adult (Acute IM)',
          dose: '25–50 mg',
          route: 'Deep IM',
          frequency: 'Every 6–8 hrs PRN if needed',
          maxOrNote: 'Keep patient lying down for 30 min post-IM',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: [
          'Marked sedation / drowsiness',
          'Orthostatic hypotension / dizziness',
          'Dry mouth, constipation, blurred vision, urinary retention',
          'Photosensitivity & weight gain',
        ],
        serious: [
          'Neuroleptic Malignant Syndrome (NMS)',
          'EPS / tardive dyskinesia',
          'Agranulocytosis (rare — report fever/sore throat)',
          'Cholestatic jaundice',
        ],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Check lying/standing BP before and after IM doses—strong postural hypotension and fall risk.',
        'Advise patient to rise slowly from bed/chair, avoid alcohol, and wear sun protection (photosensitivity).',
        'Lower doses reduce seizure threshold—use caution in epilepsy.',
        'Report unexplained fever, sore throat, or yellowing of eyes immediately.',
      ],
    },
  },
  {
    slug: 'risperidone',
    name: 'Risperidone',
    aliases: ['Risperdal'],
    category: 'antipsychotics',
    drugClass: 'Atypical (2nd-Generation) Antipsychotic',
    levelOfCare: 'B',
    forms: ['Tablets 1 mg, 2 mg, 4 mg', 'Oral solution (where available)'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Schizophrenia, Psychosis & Mania',
    description: {
      source: 'edliz-2020',
      content:
        'Second-generation (atypical) antipsychotic effective for both positive and negative symptoms of psychosis, with lower EPS risk than typical agents at low doses.',
    },
    uses: {
      source: 'edliz-2020',
      content: [
        'Schizophrenia & first-episode psychosis',
        'Acute bipolar mania',
        'Severe behavioural disturbance (specialist direction)',
      ],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult',
          dose: '1–2 mg/day initially; typical maintenance 2–6 mg/day',
          route: 'PO',
          frequency: 'Once daily or divided BID',
          maxOrNote: 'EPS rises sharply above 6 mg/day',
        },
        {
          ageGroup: 'Elderly',
          dose: '0.5 mg initially, titrate slowly',
          route: 'PO',
          frequency: 'Twice daily',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: [
          'Weight gain',
          'Insomnia or mild sedation',
          'Hyperprolactinaemia (galactorrhoea, missed periods, sexual dysfunction)',
          'Dizziness / orthostatic hypotension',
        ],
        serious: [
          'Metabolic syndrome (diabetes, dyslipidaemia)',
          'EPS (at higher doses >6 mg/day)',
          'NMS (rare)',
          'QT prolongation',
        ],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Monitor baseline and periodic weight/BMI, blood pressure, fasting blood glucose, and lipid profile.',
        'Ask gently about prolactin-related symptoms (breast milk discharge, irregular periods) at clinic follow-ups.',
        'Encourage adherence—never stop abruptly due to relapse risk.',
      ],
    },
  },
  {
    slug: 'olanzapine',
    name: 'Olanzapine',
    aliases: ['Zyprexa'],
    category: 'antipsychotics',
    drugClass: 'Atypical (2nd-Generation) Antipsychotic',
    levelOfCare: 'A',
    forms: ['Tablets 5 mg, 10 mg', 'Orodispersible tablets (where available)'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Schizophrenia & Bipolar Disorder',
    description: {
      source: 'edliz-2020',
      content:
        'Effective second-generation antipsychotic with very low EPS risk, commonly used in specialist/tertiary care for schizophrenia and bipolar mania.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Schizophrenia', 'Acute mania & bipolar maintenance', 'Psychosis intolerant to typical antipsychotics'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult',
          dose: '5–10 mg initially; typical range 5–20 mg/day',
          route: 'PO (usually at night)',
          frequency: 'Once daily',
          maxOrNote: 'Max 20 mg/day',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Significant weight gain', 'Increased appetite', 'Sedation / somnolence', 'Dry mouth, constipation'],
        serious: ['New-onset diabetes / DKA (metabolic risk)', 'Dyslipidaemia', 'NMS (rare)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Highest metabolic/weight-gain risk among common EDLIZ antipsychotics: monitor weight, waist circumference, BP, blood glucose, and lipids regularly.',
        'Counsel on healthy diet and physical activity from initiation.',
        'Smoking speeds up olanzapine clearance—note smoking status changes.',
      ],
    },
  },
  {
    slug: 'fluphenazine-decanoate',
    name: 'Fluphenazine Decanoate (Depot)',
    aliases: ['Modecate', 'Fluphenazine depot'],
    category: 'antipsychotics',
    drugClass: 'Long-acting Depot Antipsychotic (1st-Gen)',
    levelOfCare: 'B',
    forms: ['Oily injection 25 mg/mL (ampoule)'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Maintenance Schizophrenia (Depot)',
    description: {
      source: 'edliz-2020',
      content:
        'Long-acting oil-based injectable (depot) first-generation antipsychotic used in outpatient clinics to support adherence in chronic schizophrenia.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Maintenance therapy of chronic schizophrenia (especially poor oral adherence)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Test dose)',
          dose: '12.5 mg (0.5 mL)',
          route: 'Deep IM (Z-track technique)',
          frequency: 'Initial test dose; observe 4–7 days',
        },
        {
          ageGroup: 'Adult (Maintenance)',
          dose: '12.5–50 mg (titrated by specialist/doctor)',
          route: 'Deep IM (gluteal, Z-track)',
          frequency: 'Every 2–4 weeks',
          maxOrNote: 'Do NOT use for acute agitation',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['EPS (parkinsonism, akathisia, dystonia)', 'Injection-site pain/induration', 'Sedation', 'Anticholinergic effects'],
        serious: ['Tardive dyskinesia', 'NMS (prolonged risk due to depot release)', 'Depression / suicidal ideation (rare)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Use Z-TRACK deep IM technique into the gluteal muscle to prevent oil leakage and skin irritation; rotate sides each visit.',
        'NEVER administer IV.',
        'Record exact next due date on the patient’s clinic card and screen for EPS, tremor, and abnormal involuntary movements at every visit.',
      ],
    },
  },
  {
    slug: 'biperiden',
    name: 'Biperiden (or Benztropine)',
    aliases: ['Akineton', 'Anticholinergic EPS'],
    category: 'antipsychotics',
    drugClass: 'Anticholinergic (Anti-EPS)',
    levelOfCare: 'B',
    forms: ['Tablets 2 mg', 'Injection 5 mg/mL'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Drug-induced EPS / Acute Dystonia',
    description: {
      source: 'edliz-2020',
      content:
        'Anticholinergic medicine used to rapidly treat acute dystonia and relieve antipsychotic-induced parkinsonism (EPS).',
    },
    uses: {
      source: 'edliz-2020',
      content: [
        'Acute dystonic reactions (e.g., torticollis, oculogyric crisis from haloperidol/metoclopramide)',
        'Drug-induced parkinsonism / EPS',
      ],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Acute dystonia)',
          dose: '2.5–5 mg',
          route: 'IM or slow IV',
          frequency: 'Single stat dose; may repeat in 30 min if needed',
        },
        {
          ageGroup: 'Adult (Maintenance EPS)',
          dose: '2 mg',
          route: 'PO',
          frequency: '1–3 times daily (max 6–8 mg/day)',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Dry mouth', 'Blurred vision', 'Constipation', 'Drowsiness', 'Urinary hesitancy'],
        serious: ['Delirium / confusion (especially elderly)', 'Acute urinary retention', 'Angle-closure glaucoma'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Do NOT prescribe routinely to every patient on antipsychotics—use when EPS occurs or high risk per protocol; review need periodically.',
        'Avoid in elderly patients where possible due to confusion/fall risk.',
      ],
    },
  },
];
