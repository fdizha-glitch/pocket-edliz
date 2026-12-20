import { Link } from 'react-router-dom';
import { Bookmark, ChevronRight } from 'lucide-react';
import { Medication } from '../types/medication';
import { CategoryBadge, EmergencyBadge, HighAlertBadge, LevelBadge } from './Badges';

interface MedicationCardProps {
  medication: Medication;
  isFavorite: boolean;
  onToggleFavorite: (slug: string) => void;
}

export function MedicationCard({ medication, isFavorite, onToggleFavorite }: MedicationCardProps) {
  return (
    <div className="group relative flex items-stretch rounded-2xl border border-slate-200 bg-white transition-colors hover:border-clinical-300 active:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-clinical-700 dark:active:bg-slate-800/70">
      <Link
        to={`/drug/${medication.slug}`}
        className="flex min-w-0 flex-1 flex-col gap-2 p-4 pr-2"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <CategoryBadge categoryId={medication.category} />
          <LevelBadge level={medication.levelOfCare} />
          {medication.isEmergency && <EmergencyBadge />}
          {medication.isHighAlert && <HighAlertBadge />}
        </div>

        <div className="min-w-0">
          <h3 className="text-[15px] font-semibold leading-snug text-slate-900 group-hover:text-clinical-700 dark:text-slate-100 dark:group-hover:text-clinical-400">
            {medication.name}
          </h3>
          <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            {medication.drugClass}
            {medication.aliases.length > 0 ? ` · ${medication.aliases.slice(0, 2).join(', ')}` : ''}
          </p>
        </div>

        <p className="line-clamp-2 text-[13px] leading-relaxed text-slate-600 dark:text-slate-300">
          {medication.description.content}
        </p>
      </Link>

      <div className="flex flex-col items-center justify-between py-2 pr-2">
        <button
          type="button"
          onClick={() => onToggleFavorite(medication.slug)}
          aria-label={isFavorite ? `Remove ${medication.name} from favorites` : `Save ${medication.name} to favorites`}
          className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
            isFavorite
              ? 'text-clinical-700 bg-clinical-50 dark:text-clinical-400 dark:bg-clinical-950/70'
              : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Bookmark className="h-5 w-5" fill={isFavorite ? 'currentColor' : 'none'} />
        </button>

        <Link
          to={`/drug/${medication.slug}`}
          aria-label={`Open ${medication.name}`}
          className="flex h-9 w-9 items-center justify-center text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-clinical-700 dark:group-hover:text-clinical-400"
        >
          <ChevronRight className="h-5 w-5" />
        </Link>
      </div>
    </div>
  );
}
