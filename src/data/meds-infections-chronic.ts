import { Medication } from '../types/medication';

export const MEDS_INFECTIONS_CHRONIC: Medication[] = [
  // ================= ANTIMALARIALS & ANTIPARASITICS =================
  {
    slug: 'artemether-lumefantrine',
    name: 'Artemether / Lumefantrine',
    aliases: ['AL', 'Coartem'],
    category: 'antimalarials',
    drugClass: 'ACT (Artemisinin Combination Therapy)',
    levelOfCare: 'C',
    forms: ['Tablets 20 mg / 120 mg (weight-based blister packs)'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Uncomplicated Malaria (First-line)',
    description: {
      source: 'edliz-2020',
      content:
        'First-line oral antimalarial combination in Zimbabwe for uncomplicated Plasmodium falciparum malaria.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Uncomplicated P. falciparum malaria (confirmed by RDT or blood slide)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult & Child ≥35 kg',
          dose: '4 tablets (80/480 mg)',
          route: 'PO (with fatty meal/milk)',
          frequency: 'At 0, 8, 24, 36, 48, 60 hrs (6 doses total)',
        },
        {
          ageGroup: 'Child 25–34 kg',
          dose: '3 tablets',
          route: 'PO',
          frequency: '6 doses over 3 days (0, 8, 24, 36, 48, 60 hrs)',
        },
        {
          ageGroup: 'Child 15–24 kg',
          dose: '2 tablets',
          route: 'PO',
          frequency: '6 doses over 3 days (0, 8, 24, 36, 48, 60 hrs)',
        },
        {
          ageGroup: 'Child 5–14 kg',
          dose: '1 tablet',
          route: 'PO',
          frequency: '6 doses over 3 days (0, 8, 24, 36, 48, 60 hrs)',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Headache', 'Dizziness', 'Anorexia', 'Nausea', 'Muscle/joint ache'],
        serious: ['QT prolongation (rare)', 'Hypersensitivity rash'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Take with milk or fatty food—dramatically improves lumefantrine absorption.',
        'If patient vomits within 30 minutes of a dose, repeat the full dose.',
        'Educate patient to finish ALL 6 doses even if fever resolves quickly.',
      ],
    },
  },
  {
    slug: 'artesunate-iv',
    name: 'Artesunate (Injectable)',
    aliases: ['IV Artesunate'],
    category: 'antimalarials',
    drugClass: 'Artemisinin Antimalarial',
    levelOfCare: 'B',
    isEmergency: true,
    forms: ['Powder for injection 60 mg vial (+ sodium bicarbonate & saline)'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Severe Malaria (First-line)',
    description: {
      source: 'edliz-2020',
      content:
        'First-line life-saving parenteral antimalarial for severe malaria in adults, children, and pregnant women in all trimesters.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Severe / complicated P. falciparum malaria (altered consciousness, persistent vomiting, shock, severe anaemia, renal failure)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult & Child ≥20 kg',
          dose: '2.4 mg/kg',
          route: 'IV (or IM)',
          frequency: 'At 0, 12, 24 hrs, then daily until able to take PO',
          maxOrNote: 'Min 24 hrs parenteral before switching to full 3-day AL',
        },
        {
          ageGroup: 'Child <20 kg',
          dose: '3 mg/kg',
          route: 'IV (or IM)',
          frequency: 'At 0, 12, 24 hrs, then daily',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Dizziness', 'Nausea', 'Metallic taste', 'Injection site discomfort'],
        serious: ['Post-artesunate delayed haemolysis (1–3 wks post-treatment)', 'Rare hypersensitivity'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Reconstitute fresh immediately before use—do NOT use if cloudy or left standing >1 hour.',
        'Monitor blood glucose, GCS, urine output, and haemoglobin closely.',
        'ALWAYS follow parenteral artesunate with a complete 3-day oral ACT course (AL) once patient can swallow.',
      ],
    },
  },
  {
    slug: 'albendazole',
    name: 'Albendazole',
    aliases: ['Zentel'],
    category: 'antimalarials',
    drugClass: 'Anthelmintic (Dewormer)',
    levelOfCare: 'C',
    forms: ['Tablets 400 mg (chewable)', 'Oral suspension 200 mg/5 mL'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Intestinal Helminths',
    description: {
      source: 'edliz-2020',
      content:
        'Broad-spectrum anti-worm medication used for common intestinal nematodes and mass deworming.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Roundworm (Ascaris), hookworm, whipworm', 'Threadworm/pinworm', 'Taenia / tapeworm (3-day course)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult & Child >2 yrs',
          dose: '400 mg',
          route: 'PO (chewed/crushed)',
          frequency: 'Single stat dose (3 days for tapeworm)',
        },
        {
          ageGroup: 'Child 1–2 yrs',
          dose: '200 mg',
          route: 'PO',
          frequency: 'Single stat dose',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Mild abdominal pain', 'Nausea', 'Headache'],
        serious: ['Elevated LFTs / neutropenia (prolonged high-dose therapy only)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Avoid in the first trimester of pregnancy.',
        'Counsel on handwashing, wearing shoes (hookworm), and treating household contacts for pinworm.',
      ],
    },
  },
  {
    slug: 'benzyl-benzoate',
    name: 'Benzyl Benzoate Emulsion',
    aliases: ['BBE', 'Scabies lotion'],
    category: 'antimalarials',
    drugClass: 'Topical Scabicide',
    levelOfCare: 'C',
    forms: ['Emulsion 25% (topical)'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Scabies',
    description: {
      source: 'edliz-2020',
      content:
        'Topical antiparasitic lotion for treating Sarcoptes scabiei (scabies) infestation.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Scabies (adults and children, diluted in children/infants)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult',
          dose: '25% emulsion (apply neck to toes)',
          route: 'Topical',
          frequency: 'Leave on 24 hrs; repeat at day 2 or 7 per protocol',
        },
        {
          ageGroup: 'Child',
          dose: 'Dilute 1:1 with water (12.5%)',
          route: 'Topical',
          frequency: 'Wash off after 12–24 hrs',
          maxOrNote: 'Avoid eyes, mouth, and broken skin',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Burning/stinging sensation', 'Skin irritation / dryness'],
        serious: ['Contact dermatitis', 'CNS toxicity if ingested'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Treat ALL close household/sexual contacts at the same time to prevent re-infestation.',
        'Wash all bedding, towels, and clothes in hot water and dry in the sun.',
        'Warn patients itching may persist for 1–2 weeks even after successful treatment.',
      ],
    },
  },

  // ================= ASTHMA & RESPIRATORY =================
  {
    slug: 'salbutamol',
    name: 'Salbutamol',
    aliases: ['Albuterol', 'Ventolin'],
    category: 'respiratory',
    drugClass: 'Short-acting Beta-2 Agonist (SABA)',
    levelOfCare: 'C',
    isEmergency: true,
    forms: ['MDI inhaler 100 mcg/puff', 'Nebuliser solution 2.5 mg/2.5 mL, 5 mg/mL'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Acute Asthma & COPD',
    description: {
      source: 'edliz-2020',
      content:
        'Rapid-onset reliever bronchodilator that relaxes airway smooth muscle to relieve acute wheezing and shortness of breath.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Acute asthma exacerbation', 'Chronic asthma reliever', 'COPD flare / bronchospasm'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Acute flare)',
          dose: '5 mg nebulised OR 4–10 puffs via spacer',
          route: 'Inhaled / Nebulised',
          frequency: 'Every 20 min × 3 doses initially, then PRN',
        },
        {
          ageGroup: 'Child (Acute flare)',
          dose: '2.5 mg nebulised (<5 yrs) or 5 mg (≥5 yrs); OR 2–6 puffs via spacer',
          route: 'Inhaled / Nebulised',
          frequency: 'Every 20 min × 3 doses initially',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Fine tremor', 'Tachycardia', 'Palpitations', 'Headache'],
        serious: ['Hypokalaemia (high/repeated doses)', 'Arrhythmias', 'Paradoxical bronchospasm (rare)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Use a SPACER with MDI whenever available—as effective as nebulisation with fewer side effects and lower aerosol risk.',
        'Monitor SpO2, respiratory rate, work of breathing, and heart rate.',
        'Teach proper inhaler technique and check the patient’s asthma action plan before discharge.',
      ],
    },
  },
  {
    slug: 'ipratropium-bromide',
    name: 'Ipratropium Bromide',
    aliases: ['Atrovent'],
    category: 'respiratory',
    drugClass: 'Short-acting Muscarinic Antagonist (SAMA)',
    levelOfCare: 'B',
    forms: ['Nebuliser solution 250 mcg/mL, 500 mcg/2 mL', 'MDI 20 mcg/puff'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Severe Acute Asthma & COPD',
    description: {
      source: 'edliz-2020',
      content:
        'Anticholinergic bronchodilator added to salbutamol in moderate-to-severe acute asthma or COPD exacerbations.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Severe acute asthma (combined with salbutamol)', 'Acute exacerbation of COPD'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Acute severe)',
          dose: '500 mcg (0.5 mg)',
          route: 'Nebulised',
          frequency: 'Every 20 min × 3 doses, then q4–6h PRN',
        },
        {
          ageGroup: 'Child',
          dose: '250 mcg (0.25 mg)',
          route: 'Nebulised',
          frequency: 'Every 20 min × 3 doses',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Dry mouth', 'Cough', 'Bitter taste', 'Headache'],
        serious: ['Acute angle-closure glaucoma (if mist gets into eyes)', 'Urinary retention'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Ensure nebuliser mask fits snugly so mist does not escape into the eyes (glaucoma risk).',
        'Can be mixed in the same nebuliser chamber with salbutamol.',
      ],
    },
  },
  {
    slug: 'prednisolone',
    name: 'Prednisolone',
    aliases: ['Pred'],
    category: 'respiratory',
    drugClass: 'Oral Corticosteroid',
    levelOfCare: 'C',
    forms: ['Tablets 5 mg, 20 mg'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Acute Asthma Exacerbation',
    description: {
      source: 'edliz-2020',
      content:
        'Oral systemic corticosteroid used short-term to rapidly suppress airway inflammation in acute asthma and COPD flares.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Acute asthma exacerbation', 'COPD exacerbation', 'Severe allergic reactions', 'Autoimmune / inflammatory disorders'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Acute asthma)',
          dose: '40–50 mg',
          route: 'PO (with food, morning)',
          frequency: 'Once daily for 5–7 days',
        },
        {
          ageGroup: 'Child (Acute asthma)',
          dose: '1–2 mg/kg',
          route: 'PO',
          frequency: 'Once daily for 3–5 days',
          maxOrNote: 'Max 40 mg/day',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Increased appetite', 'Insomnia / restlessness', 'GI upset', 'Mild hyperglycaemia'],
        serious: ['GI bleeding/ulceration', 'Masked infection', 'Adrenal suppression (prolonged use >2–3 wks)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Give in the morning with food to reduce insomnia and stomach irritation.',
        'Short courses (≤7 days) generally do not require tapering.',
        'Monitor blood glucose in diabetic patients.',
      ],
    },
  },
  {
    slug: 'beclometasone',
    name: 'Beclometasone Dipropionate',
    aliases: ['Becotide', 'BDP', 'Inhaled steroid'],
    category: 'respiratory',
    drugClass: 'Inhaled Corticosteroid (ICS)',
    levelOfCare: 'B',
    forms: ['MDI inhaler 50 mcg, 100 mcg, 200 mcg/puff'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Chronic Asthma Controller',
    description: {
      source: 'edliz-2020',
      content:
        'Preventive controller inhaler that reduces chronic airway inflammation and prevents asthma attacks.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Persistent asthma maintenance therapy (NOT for acute relief)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult',
          dose: '100–400 mcg',
          route: 'Inhaled (MDI ± spacer)',
          frequency: 'Twice daily (BID)',
        },
        {
          ageGroup: 'Child',
          dose: '50–200 mcg',
          route: 'Inhaled via spacer',
          frequency: 'Twice daily (BID)',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Oral thrush (candidiasis)', 'Hoarse voice (dysphonia)', 'Throat irritation'],
        serious: ['Rare systemic steroid effects at very high long-term doses'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'ALWAYS instruct patient to rinse mouth and spit out water after every use to prevent oral thrush.',
        'Emphasise it must be used every day—it does NOT relieve sudden wheezing.',
      ],
    },
  },

  // ================= GI & ANTIEMETICS =================
  {
    slug: 'ors',
    name: 'Oral Rehydration Salts (ORS)',
    aliases: ['ORS', 'Low-osmolarity ORS'],
    category: 'gi',
    drugClass: 'Electrolyte / Fluid Replacement',
    levelOfCare: 'C',
    forms: ['Sachets (reconstitute in 1 L clean water)'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Acute Diarrhoea & Dehydration',
    description: {
      source: 'edliz-2020',
      content:
        'Balanced glucose-electrolyte solution that prevents and treats mild-to-moderate dehydration from diarrhoea and vomiting.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Dehydration prevention & Plan A/B treatment in acute diarrhoea', 'Cholera mild-to-moderate dehydration'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Plan A (No dehydration)',
          dose: 'Child <2 yrs: 50–100 mL; 2–10 yrs: 100–200 mL; >10 yrs/Adult: as much as wanted',
          route: 'PO',
          frequency: 'After every loose stool',
        },
        {
          ageGroup: 'Plan B (Some dehydration)',
          dose: '75 mL/kg',
          route: 'PO (small frequent sips)',
          frequency: 'Over 4 hours, then reassess',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Mild bloating or vomiting if drunk too rapidly'],
        serious: ['Hypernatraemia if mixed with too little water'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Always mix 1 sachet in the EXACT volume stated (usually 1 L of clean boiled/cooled water).',
        'Discard unused solution after 24 hours.',
        'If child vomits, wait 10 minutes then resume slowly by teaspoon.',
      ],
    },
  },
  {
    slug: 'zinc-sulphate',
    name: 'Zinc Sulphate',
    aliases: ['Zinc'],
    category: 'gi',
    drugClass: 'Mineral Supplement (Diarrhoea Adjunct)',
    levelOfCare: 'C',
    forms: ['Dispersible tablets 20 mg'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Paediatric Acute Diarrhoea',
    description: {
      source: 'edliz-2020',
      content:
        'Essential adjunct to ORS in paediatric diarrhoea that reduces stool duration, severity, and recurrence.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Acute diarrhoea in children <5 years (given alongside ORS)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Infant <6 months',
          dose: '10 mg (half a 20 mg tab)',
          route: 'PO (dissolved in breast milk/water)',
          frequency: 'Once daily for 10–14 days',
        },
        {
          ageGroup: 'Child 6 months – 5 yrs',
          dose: '20 mg (1 tablet)',
          route: 'PO (dispersed in clean water)',
          frequency: 'Once daily for 10–14 days',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Metallic taste', 'Mild nausea/vomiting'],
        serious: ['Rare at recommended doses'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Complete the full 10–14 day course even after diarrhoea stops.',
        'Separate from iron supplements or tetracycline/fluoroquinolone antibiotics by 2 hours.',
      ],
    },
  },
  {
    slug: 'omeprazole',
    name: 'Omeprazole',
    aliases: ['Losec', 'PPI'],
    category: 'gi',
    drugClass: 'Proton Pump Inhibitor (PPI)',
    levelOfCare: 'B',
    forms: ['Capsules 20 mg', 'IV vial 40 mg (hospital)'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Peptic Ulcer Disease & GERD',
    description: {
      source: 'edliz-2020',
      content:
        'Potent gastric acid suppressant for peptic ulcer disease, GERD, and upper GI bleeding.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Peptic ulcer disease', 'GERD / severe dyspepsia', 'H. pylori eradication (triple therapy)', 'Upper GI bleeding (IV in hospital)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (GERD / Ulcer)',
          dose: '20 mg',
          route: 'PO (before breakfast)',
          frequency: 'Once daily (up to 40 mg/day)',
        },
        {
          ageGroup: 'Adult (Upper GI bleed)',
          dose: '40 mg',
          route: 'IV',
          frequency: 'Once or twice daily per protocol',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Headache', 'Nausea', 'Abdominal pain', 'Diarrhoea', 'Constipation'],
        serious: ['C. difficile infection (long-term)', 'Hypomagnesaemia / B12 deficiency (chronic)', 'Nephritis (rare)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Best taken 30–60 minutes before a meal (usually breakfast).',
        'Swallow capsule whole—do not crush or chew enteric-coated pellets.',
        'Screen for red flags in dyspepsia (weight loss, dysphagia, melaena/haematemesis).',
      ],
    },
  },
  {
    slug: 'metoclopramide',
    name: 'Metoclopramide',
    aliases: ['Maxolon', 'Plasil'],
    category: 'gi',
    drugClass: 'Prokinetic Antiemetic (D2 Antagonist)',
    levelOfCare: 'C',
    forms: ['Tablets 10 mg', 'Injection 10 mg/2 mL'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Nausea & Vomiting',
    description: {
      source: 'edliz-2020',
      content:
        'Dopamine-blocking antiemetic that speeds gastric emptying and relieves nausea and vomiting.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Acute nausea and vomiting', 'Migraine-associated nausea', 'Postoperative nausea'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult',
          dose: '10 mg',
          route: 'PO, IM, or slow IV',
          frequency: 'Every 8 hours PRN (max 5 days)',
          maxOrNote: 'Max 30 mg/day',
        },
        {
          ageGroup: 'Child / Young adult (<20 yrs)',
          dose: 'Avoid routine use',
          route: '—',
          frequency: '—',
          maxOrNote: 'High risk of acute dystonia / EPS',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Drowsiness', 'Restlessness', 'Fatigue', 'Diarrhoea'],
        serious: ['Acute dystonic reaction (oculogyric crisis, torticollis)', 'Tardive dyskinesia (long-term)', 'NMS (rare)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'AVOID in bowel obstruction, perforation, or Parkinson’s disease.',
        'Watch for sudden neck stiffness, jaw spasm, or upward eye deviation (acute dystonia—treat promptly).',
      ],
    },
  },
  {
    slug: 'hyoscine-butylbromide',
    name: 'Hyoscine Butylbromide',
    aliases: ['Buscopan'],
    category: 'gi',
    drugClass: 'Antispasmodic / Anticholinergic',
    levelOfCare: 'C',
    forms: ['Tablets 10 mg', 'Injection 20 mg/mL'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Abdominal Colic / Spasm',
    description: {
      source: 'edliz-2020',
      content:
        'Smooth muscle relaxant used to relieve cramping pain in the GI, biliary, and urinary tracts.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Biliary and renal colic (adjunct)', 'GI cramping / spasm', 'Dysmenorrhoea (selected cases)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (PO)',
          dose: '10–20 mg',
          route: 'PO',
          frequency: '3–4 times daily PRN',
          maxOrNote: 'Max 80 mg/day PO',
        },
        {
          ageGroup: 'Adult (Acute colic)',
          dose: '20 mg',
          route: 'IM or slow IV',
          frequency: 'May repeat after 30 min PRN',
          maxOrNote: 'Max 100 mg/day parenteral',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Dry mouth', 'Blurred vision', 'Tachycardia', 'Constipation'],
        serious: ['Urinary retention', 'Angle-closure glaucoma exacerbation'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Rule out surgical acute abdomen (appendicitis, peritonitis, obstruction) before masking pain.',
        'Use with caution in BPH, glaucoma, and tachyarrhythmias.',
      ],
    },
  },

  // ================= CARDIOVASCULAR & ANTIHYPERTENSIVES =================
  {
    slug: 'amlodipine',
    name: 'Amlodipine',
    aliases: ['Norvasc'],
    category: 'cardiovascular',
    drugClass: 'Calcium Channel Blocker (CCB)',
    levelOfCare: 'C',
    forms: ['Tablets 5 mg, 10 mg'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Hypertension (First-line)',
    description: {
      source: 'edliz-2020',
      content:
        'Long-acting dihydropyridine calcium channel blocker widely used as first-line antihypertensive in Zimbabwe.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Essential hypertension', 'Chronic stable angina'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult',
          dose: '5 mg (may increase to 10 mg)',
          route: 'PO',
          frequency: 'Once daily',
          maxOrNote: 'Max 10 mg/day',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Ankle/pedal oedema', 'Headache', 'Flushing', 'Dizziness'],
        serious: ['Severe hypotension (rare)', 'Worsening angina on initiation (rare)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Monitor BP and heart rate; reassure patients that mild ankle swelling is a common side effect (not necessarily heart failure).',
        'Counsel patient to take daily at the same time—do NOT stop abruptly.',
      ],
    },
  },
  {
    slug: 'hydrochlorothiazide',
    name: 'Hydrochlorothiazide (HCTZ)',
    aliases: ['HCTZ', 'HCT'],
    category: 'cardiovascular',
    drugClass: 'Thiazide Diuretic',
    levelOfCare: 'C',
    forms: ['Tablets 12.5 mg, 25 mg'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Hypertension (First-line)',
    description: {
      source: 'edliz-2020',
      content:
        'First-line low-dose thiazide diuretic for hypertension that reduces blood volume and vascular resistance.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Hypertension (alone or combined with amlodipine/enalapril)', 'Mild oedema'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Hypertension)',
          dose: '12.5–25 mg',
          route: 'PO (morning)',
          frequency: 'Once daily',
          maxOrNote: 'Higher doses increase side effects with little extra BP drop',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Increased urination', 'Dizziness', 'Mild hypokalaemia', 'Hyperuricaemia (gout)'],
        serious: ['Severe hyponatraemia/hypokalaemia', 'Acute gout flare', 'Dehydration'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Give in the MORNING so urination does not disturb sleep.',
        'Monitor BP, serum electrolytes (K+, Na+), and renal function periodically.',
        'Use cautiously in gout, diabetes, or severe renal impairment.',
      ],
    },
  },
  {
    slug: 'enalapril',
    name: 'Enalapril',
    aliases: ['ACEi'],
    category: 'cardiovascular',
    drugClass: 'ACE Inhibitor',
    levelOfCare: 'B',
    forms: ['Tablets 5 mg, 10 mg, 20 mg'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Hypertension & Heart Failure',
    description: {
      source: 'edliz-2020',
      content:
        'ACE inhibitor that lowers blood pressure, reduces cardiac workload in heart failure, and protects the kidneys in diabetes.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Hypertension', 'Chronic heart failure', 'Diabetic nephropathy'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Hypertension)',
          dose: '5–10 mg (titrate up to 20–40 mg)',
          route: 'PO',
          frequency: 'Once or twice daily',
        },
        {
          ageGroup: 'Adult (Heart failure)',
          dose: '2.5 mg initially, titrate slowly',
          route: 'PO',
          frequency: 'Once or twice daily',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Persistent dry cough', 'Dizziness / first-dose hypotension', 'Headache'],
        serious: ['Angioedema (swollen lips/tongue/airway — EMERGENCY)', 'Hyperkalaemia', 'Acute kidney injury'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'CONTRAINDICATED in pregnancy (teratogenic — switch to nifedipine/methyldopa).',
        'Check urea, creatinine, and potassium 1–2 weeks after starting or increasing dose.',
        'Stop immediately and seek emergency care for lip, tongue, or facial swelling.',
      ],
    },
  },
  {
    slug: 'furosemide',
    name: 'Furosemide',
    aliases: ['Frusemide', 'Lasix'],
    category: 'cardiovascular',
    drugClass: 'Loop Diuretic',
    levelOfCare: 'C',
    forms: ['Tablets 40 mg', 'Injection 20 mg/2 mL'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Heart Failure & Acute Pulmonary Oedema',
    description: {
      source: 'edliz-2020',
      content:
        'Fast-acting potent loop diuretic used to rapidly clear fluid overload in heart failure, pulmonary oedema, and renal disease.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Acute pulmonary oedema', 'Congestive heart failure', 'Fluid overload / nephrotic oedema'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Acute pulmonary oedema)',
          dose: '40–80 mg',
          route: 'Slow IV',
          frequency: 'Stat, repeat per response',
        },
        {
          ageGroup: 'Adult (Maintenance)',
          dose: '20–40 mg',
          route: 'PO (morning)',
          frequency: 'Once daily (or BID)',
        },
        {
          ageGroup: 'Child',
          dose: '1 mg/kg',
          route: 'PO or slow IV',
          frequency: 'Once or twice daily',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Polyuria', 'Hypotension', 'Dizziness', 'Muscle cramps'],
        serious: ['Severe hypokalaemia', 'Dehydration / AKI', 'Ototoxicity (rapid high-dose IV)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Monitor strict input/output chart, daily weight, BP, and serum K+/creatinine.',
        'Give IV slowly (max ~4 mg/min) to protect hearing.',
        'Look for signs of hypokalaemia (weakness, cramps, irregular pulse).',
      ],
    },
  },
  {
    slug: 'nifedipine',
    name: 'Nifedipine (SR / Modified Release)',
    aliases: ['Adalat', 'Nifedipine MR'],
    category: 'cardiovascular',
    drugClass: 'Calcium Channel Blocker',
    levelOfCare: 'B',
    forms: ['Modified-release tablets 20 mg, 30 mg'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Hypertension in Pregnancy & Severe HTN',
    description: {
      source: 'edliz-2020',
      content:
        'Calcium channel blocker widely used for hypertension—especially in pregnancy and pre-eclampsia.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Hypertension in pregnancy / pre-eclampsia', 'Severe hypertension (oral slow-release)', 'Chronic hypertension'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (Pregnancy / HTN)',
          dose: '20–30 mg SR',
          route: 'PO (swallow whole)',
          frequency: 'Once or twice daily',
          maxOrNote: 'Do NOT use sublingual/crushed nifedipine (sudden BP crash)',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Headache', 'Flushing', 'Palpitations', 'Ankle oedema'],
        serious: ['Severe hypotension (if crushed/immediate-release)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'NEVER crush or give sublingually—causes dangerous sudden hypotension and stroke/foetal distress risk.',
        'Monitor BP closely after initiating in pre-eclampsia.',
      ],
    },
  },

  // ================= DIABETES & ENDOCRINE =================
  {
    slug: 'metformin',
    name: 'Metformin',
    aliases: ['Glucophage'],
    category: 'diabetes',
    drugClass: 'Biguanide (Oral Hypoglycaemic)',
    levelOfCare: 'C',
    forms: ['Tablets 500 mg, 850 mg'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Type 2 Diabetes (First-line)',
    description: {
      source: 'edliz-2020',
      content:
        'First-line oral medication for Type 2 diabetes that improves insulin sensitivity without causing weight gain or hypoglycaemia alone.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Type 2 diabetes mellitus (first-line)', 'Gestational diabetes (specialist/protocol)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult',
          dose: '500 mg initially, titrate slowly to 850–1000 mg',
          route: 'PO (with meals)',
          frequency: 'Once to twice daily (up to TID)',
          maxOrNote: 'Max 2000–2550 mg/day',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Nausea', 'Abdominal bloating', 'Diarrhoea', 'Metallic taste'],
        serious: ['Lactic acidosis (rare, usually in severe renal failure/sepsis)', 'Vitamin B12 deficiency (long-term)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'ALWAYS take with meals to minimise GI side effects.',
        'Hold during acute severe illness, dehydration, sepsis, or before/after IV contrast if renal function is impaired.',
        'Avoid when eGFR <30 mL/min.',
      ],
    },
  },
  {
    slug: 'glibenclamide',
    name: 'Glibenclamide',
    aliases: ['Glyburide', 'Daonil'],
    category: 'diabetes',
    drugClass: 'Sulphonylurea',
    levelOfCare: 'C',
    forms: ['Tablets 5 mg'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'Type 2 Diabetes (Second-line)',
    description: {
      source: 'edliz-2020',
      content:
        'Oral sulphonylurea that stimulates pancreatic insulin release to lower blood glucose in Type 2 diabetes.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Type 2 diabetes mellitus (added to metformin or if metformin contraindicated)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult',
          dose: '2.5–5 mg initially',
          route: 'PO (with breakfast)',
          frequency: 'Once daily (max 15 mg/day divided)',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Weight gain', 'Mild nausea'],
        serious: ['Prolonged severe hypoglycaemia (especially in elderly/renal impairment)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'Take WITH food (breakfast)—never skip meals after taking it.',
        'Teach patient hypoglycaemia warning signs (sweating, shaking, confusion) and to carry glucose/sugar.',
        'Avoid in elderly patients or chronic kidney disease due to prolonged hypoglycaemia risk.',
      ],
    },
  },
  {
    slug: 'soluble-insulin',
    name: 'Soluble (Regular) Insulin',
    aliases: ['Actrapid', 'Regular insulin', 'Short-acting insulin'],
    category: 'diabetes',
    drugClass: 'Short-acting Insulin',
    levelOfCare: 'B',
    isEmergency: true,
    isHighAlert: true,
    forms: ['Vial 100 units/mL (10 mL)'],
    edition: 'EDLIZ 2020 (8th Ed)',
    edlizReference: 'DKA, Hyperglycaemia & Type 1/2 DM',
    description: {
      source: 'edliz-2020',
      content:
        'Short-acting human insulin used for mealtime control, inpatient sliding scales, and emergency treatment of DKA/HHS.',
    },
    uses: {
      source: 'edliz-2020',
      content: ['Diabetic ketoacidosis (DKA) / HHS', 'Type 1 & insulin-requiring Type 2 diabetes', 'Severe hyperkalaemia (with dextrose)'],
    },
    dosing: {
      source: 'edliz-2020',
      content: [
        {
          ageGroup: 'Adult (DKA infusion)',
          dose: '0.1 units/kg/hr',
          route: 'IV infusion',
          frequency: 'Continuous per DKA protocol',
          maxOrNote: 'Monitor glucose hourly & K+ strictly',
        },
        {
          ageGroup: 'Adult (SC routine)',
          dose: 'Individualised (per blood glucose/regimen)',
          route: 'SC (30 min before meals)',
          frequency: 'TID or per sliding scale',
        },
      ],
    },
    sideEffects: {
      source: 'reference',
      content: {
        common: ['Injection-site irritation', 'Lipodystrophy (if same site reused)'],
        serious: ['Severe hypoglycaemia', 'Hypokalaemia (esp. IV infusions)'],
      },
    },
    considerations: {
      source: 'reference',
      content: [
        'HIGH-ALERT DRUG: Always double-check UNITS and draw with an insulin syringe (never say "U", write "units").',
        'Rotate SC injection sites (abdomen, thigh, arm).',
        'Store unopened vials in the fridge (2–8°C); NEVER freeze.',
      ],
    },
  },
];
