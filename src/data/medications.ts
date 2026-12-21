import { CategoryId, Medication } from '../types/medication';
import { MEDS_ACUTE } from './meds-acute';
import { MEDS_INFECTIONS_CHRONIC } from './meds-infections-chronic';
import { MEDS_OBGYN_PSYCH_FLUIDS } from './meds-obgyn-psych-fluids';

export const MEDICATIONS: Medication[] = [
  ...MEDS_ACUTE,
  ...MEDS_INFECTIONS_CHRONIC,
  ...MEDS_OBGYN_PSYCH_FLUIDS,
];

// Emergency status spans multiple therapeutic categories.
export const EMERGENCY_MEDICATIONS = MEDICATIONS.filter((med) => med.isEmergency);

export const MEDICATION_MAP: Record<string, Medication> = Object.fromEntries(
  MEDICATIONS.map((m) => [m.slug, m]),
);

export function filterMedications(query: string, selectedCategory: CategoryId | 'all') {
  const q = query.trim().toLowerCase();
  const emergency = selectedCategory === 'emergency';
  const list = emergency ? EMERGENCY_MEDICATIONS : MEDICATIONS;
  return list.filter((med) => {
    if (!emergency && selectedCategory !== 'all' && med.category !== selectedCategory) return false;
    if (!q) return true;
    const haystack = [
      med.name,
      med.drugClass,
      ...med.aliases,
      med.description.content,
      ...med.uses.content,
      med.edlizReference ?? '',
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}
