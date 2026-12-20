import { Medication } from '../types/medication';
import { MEDS_ACUTE } from './meds-acute';
import { MEDS_INFECTIONS_CHRONIC } from './meds-infections-chronic';
import { MEDS_OBGYN_PSYCH_FLUIDS } from './meds-obgyn-psych-fluids';

export const MEDICATIONS: Medication[] = [
  ...MEDS_ACUTE,
  ...MEDS_INFECTIONS_CHRONIC,
  ...MEDS_OBGYN_PSYCH_FLUIDS,
];

export const MEDICATION_MAP: Record<string, Medication> = Object.fromEntries(
  MEDICATIONS.map((m) => [m.slug, m]),
);
