import { Link } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { MEDICATION_MAP } from '../data/medications';
import { MedicationCard } from '../components/MedicationCard';

interface FavoritesPageProps {
  favorites: string[];
  isFavorite: (slug: string) => boolean;
  onToggleFavorite: (slug: string) => void;
}

export function FavoritesPage({ favorites, isFavorite, onToggleFavorite }: FavoritesPageProps) {
  const savedMeds = favorites.map((slug) => MEDICATION_MAP[slug]).filter(Boolean);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2.5">
          <Bookmark className="h-5 w-5 text-clinical-700 dark:text-clinical-400" />
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Saved Medications</h1>
        </div>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Stored privately on this device for quick access on shifts or exam revision — works offline with no login.
        </p>
      </div>

      {savedMeds.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
            No saved medications yet
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Tap the bookmark icon on any drug card to pin it here.
          </p>
          <Link
            to="/"
            className="mt-4 inline-flex rounded-xl bg-clinical-700 px-4 py-2 text-xs font-semibold text-white hover:bg-clinical-800"
          >
            Browse medications
          </Link>
        </div>
      ) : (
        <div className="grid gap-3">
          {savedMeds.map((med) => (
            <MedicationCard
              key={med.slug}
              medication={med}
              isFavorite={isFavorite(med.slug)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
