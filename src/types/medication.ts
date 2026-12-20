export type SourceTag = 'edliz-2020' | 'reference';

export type LevelOfCare = 'C' | 'B' | 'A' | 'S';

export type CategoryId =
  | 'emergency'
  | 'analgesics'
  | 'antibiotics'
  | 'antimalarials'
  | 'respiratory'
  | 'gi'
  | 'cardiovascular'
  | 'diabetes'
  | 'obgyn'
  | 'iv-fluids'
  | 'antipsychotics';

export interface DosingRow {
  ageGroup: string;
  indication?: string;
  dose: string;
  route: string;
  frequency: string;
  maxOrNote?: string;
}

export interface TaggedSection<T> {
  source: SourceTag;
  content: T;
}

export interface Medication {
  slug: string;
  name: string;
  aliases: string[];
  category: CategoryId;
  drugClass: string;
  levelOfCare: LevelOfCare;
  isEmergency?: boolean;
  isHighAlert?: boolean;
  forms: string[];
  edition: string;
  description: TaggedSection<string>;
  uses: TaggedSection<string[]>;
  dosing: TaggedSection<DosingRow[]>;
  sideEffects: TaggedSection<{
    common: string[];
    serious: string[];
  }>;
  considerations: TaggedSection<string[]>;
  edlizReference?: string;
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
  description: string;
  accent: string;
  badgeClass: string;
}
