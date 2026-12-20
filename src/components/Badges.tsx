import { LevelOfCare, SourceTag } from '../types/medication';
import { CATEGORY_MAP } from '../data/categories';
import { AlertTriangle, BookOpen, CheckCircle2 } from 'lucide-react';

export function SourceBadge({ source }: { source: SourceTag }) {
  if (source === 'edliz-2020') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-clinical-200 bg-clinical-50 px-2 py-0.5 text-[11px] font-medium text-clinical-800 dark:border-clinical-800 dark:bg-clinical-950/70 dark:text-clinical-300">
        <CheckCircle2 className="h-3 w-3" />
        EDLIZ 2020
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:border-amber-800/80 dark:bg-amber-950/60 dark:text-amber-300">
      <BookOpen className="h-3 w-3" />
      Ref Supplement
    </span>
  );
}

export function LevelBadge({ level }: { level: LevelOfCare }) {
  return (
    <span
      title={`EDLIZ Level of Care ${level}`}
      className="inline-flex shrink-0 items-center whitespace-nowrap rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold tracking-wide text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
    >
      Level {level}
    </span>
  );
}

export function EmergencyBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700 dark:border-rose-800 dark:bg-rose-950/70 dark:text-rose-300">
      <AlertTriangle className="h-3 w-3" />
      Emergency
    </span>
  );
}

export function HighAlertBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-red-300 bg-red-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white dark:border-red-700 dark:bg-red-700">
      High Alert
    </span>
  );
}

export function CategoryBadge({ categoryId }: { categoryId: string }) {
  const cat = CATEGORY_MAP[categoryId];
  if (!cat) return null;
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${cat.badgeClass}`}>
      {cat.shortLabel}
    </span>
  );
}
