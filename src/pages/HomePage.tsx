import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Search, ShieldAlert, X } from 'lucide-react';
import { MEDICATIONS } from '../data/medications';
import { CATEGORIES } from '../data/categories';
import { CategoryId } from '../types/medication';
import { MedicationCard } from '../components/MedicationCard';

interface HomePageProps {
  isFavorite: (slug: string) => boolean;
  onToggleFavorite: (slug: string) => void;
}

export function HomePage({ isFavorite, onToggleFavorite }: HomePageProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MEDICATIONS.filter((med) => {
      if (selectedCategory !== 'all' && med.category !== selectedCategory) return false;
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
  }, [query, selectedCategory]);

  const emergencyCount = useMemo(() => MEDICATIONS.filter((m) => m.isEmergency).length, []);

  return (
    <div className="space-y-4">
      {/* Sticky search bar */}
      <div className="sticky top-14 z-20 -mx-4 bg-slate-50/95 px-4 pb-2 pt-2 backdrop-blur dark:bg-slate-950/95">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search drug, class, or use (e.g. asthma, haloperidol)..."
            aria-label="Search medications"
            className="h-12 w-full rounded-2xl border border-slate-200 bg-white pl-10 pr-10 text-sm text-slate-900 shadow-sm outline-none transition-colors placeholder:text-slate-400 focus:border-clinical-600 focus:ring-2 focus:ring-clinical-600/15 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-clinical-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category chips */}
        <div className="no-scrollbar mt-2.5 flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'border-clinical-700 bg-clinical-700 text-white dark:border-clinical-500 dark:bg-clinical-600'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            All ({MEDICATIONS.length})
          </button>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-clinical-700 bg-clinical-700 text-white dark:border-clinical-500 dark:bg-clinical-600'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {cat.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Emergency quick banner when viewing all without search */}
      {!query && selectedCategory === 'all' && (
        <Link
          to="/emergency"
          className="flex items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50/90 p-3.5 transition-colors hover:bg-rose-100/80 dark:border-rose-900/70 dark:bg-rose-950/40 dark:hover:bg-rose-950/60"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white">
              <AlertTriangle className="h-5 w-5" />
            </span>
            <div>
              <div className="text-sm font-semibold text-rose-900 dark:text-rose-200">
                Emergency / E.D. Quick List
              </div>
              <div className="text-xs text-rose-700 dark:text-rose-300/90">
                {emergencyCount} urgent &amp; resuscitation medicines at a glance
              </div>
            </div>
          </div>
          <span className="shrink-0 text-xs font-semibold text-rose-700 dark:text-rose-300">
            Open →
          </span>
        </Link>
      )}

      {/* Results header */}
      <div className="flex items-center justify-between px-0.5">
        <h1 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {selectedCategory === 'all'
            ? query
              ? `Search results (${filtered.length})`
              : `Essential Medicines (${filtered.length})`
            : `${CATEGORIES.find((c) => c.id === selectedCategory)?.label} (${filtered.length})`}
        </h1>
        {(query || selectedCategory !== 'all') && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
            }}
            className="text-xs font-medium text-clinical-700 hover:underline dark:text-clinical-400"
          >
            Reset
          </button>
        )}
      </div>

      {/* Medication list */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
            No matching medications found
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Try searching by generic name, drug class, or symptom (e.g., &ldquo;pain&rdquo;, &ldquo;malaria&rdquo;, &ldquo;psychosis&rdquo;).
          </p>
        </div>
      ) : (
        <div className="grid gap-3">
          {filtered.map((med) => (
            <MedicationCard
              key={med.slug}
              medication={med}
              isFavorite={isFavorite(med.slug)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}

      {/* Clinical safety notice */}
      <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
        <p>
          <strong className="font-semibold text-slate-800 dark:text-slate-200">Quick reference only.</strong>{' '}
          Always verify doses, contraindications, and protocols against the prescriber, local guidelines, and the latest EDLIZ edition.
        </p>
      </div>
    </div>
  );
}
