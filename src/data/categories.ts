import { CategoryMeta, LevelOfCare } from '../types/medication';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'emergency',
    label: 'Emergency & Resuscitation',
    shortLabel: 'Emergency',
    description: 'Anaphylaxis, cardiac arrest, seizures, overdose, acute hypoglycaemia',
    accent: 'text-rose-700 dark:text-rose-300',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
  },
  {
    id: 'analgesics',
    label: 'Analgesics & Antipyretics',
    shortLabel: 'Analgesics',
    description: 'Pain relief, fever control, and anti-inflammatory medicines',
    accent: 'text-sky-700 dark:text-sky-300',
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
  },
  {
    id: 'antibiotics',
    label: 'Antibiotics & Antimicrobials',
    shortLabel: 'Antibiotics',
    description: 'Core OPD and inpatient antibacterial agents',
    accent: 'text-emerald-700 dark:text-emerald-300',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  },
  {
    id: 'antimalarials',
    label: 'Antimalarials & Antiparasitics',
    shortLabel: 'Antimalarials',
    description: 'Uncomplicated & severe malaria, helminths, and scabies',
    accent: 'text-amber-700 dark:text-amber-300',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
  },
  {
    id: 'respiratory',
    label: 'Asthma & Respiratory',
    shortLabel: 'Respiratory',
    description: 'Bronchodilators, inhaled & systemic steroids, acute wheeze',
    accent: 'text-cyan-700 dark:text-cyan-300',
    badgeClass: 'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800',
  },
  {
    id: 'gi',
    label: 'GI & Antiemetics',
    shortLabel: 'GI / Nausea',
    description: 'Rehydration, acid suppression, antiemetics, and diarrhoea',
    accent: 'text-orange-700 dark:text-orange-300',
    badgeClass: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800',
  },
  {
    id: 'cardiovascular',
    label: 'Cardiovascular & Antihypertensives',
    shortLabel: 'Cardiac / BP',
    description: 'Blood pressure, diuretics, acute chest pain, heart failure',
    accent: 'text-red-700 dark:text-red-300',
    badgeClass: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800',
  },
  {
    id: 'diabetes',
    label: 'Diabetes & Endocrine',
    shortLabel: 'Diabetes',
    description: 'Insulins, oral hypoglycaemics, and emergency steroids',
    accent: 'text-indigo-700 dark:text-indigo-300',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800',
  },
  {
    id: 'obgyn',
    label: 'OB/GYN Essentials',
    shortLabel: 'OB/GYN',
    description: 'Postpartum haemorrhage, eclampsia, labour & antenatal care',
    accent: 'text-pink-700 dark:text-pink-300',
    badgeClass: 'bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/60 dark:text-pink-300 dark:border-pink-800',
  },
  {
    id: 'iv-fluids',
    label: 'IV Fluids & Electrolytes',
    shortLabel: 'IV Fluids',
    description: 'Resuscitation crystalloids, maintenance fluids, potassium',
    accent: 'text-teal-700 dark:text-teal-300',
    badgeClass: 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800',
  },
  {
    id: 'antipsychotics',
    label: 'Antipsychotics & Mental Health',
    shortLabel: 'Antipsychotics',
    description: 'First- and second-generation antipsychotics, acute agitation, EPS notes',
    accent: 'text-violet-700 dark:text-violet-300',
    badgeClass: 'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800',
  },
];

export const CATEGORY_MAP: Record<string, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
);

export const LEVEL_OF_CARE_INFO: Record<LevelOfCare, { label: string; description: string }> = {
  C: {
    label: 'Level C',
    description: 'Primary care / Rural Health Centre / Clinic level (available at all higher levels too).',
  },
  B: {
    label: 'Level B',
    description: 'District / General Hospital level (secondary care and above).',
  },
  A: {
    label: 'Level A',
    description: 'Provincial / Central Hospital level (tertiary care and above).',
  },
  S: {
    label: 'Level S',
    description: 'Specialist level only (consultant/specialist initiation or supervision).',
  },
};
