import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShieldAlert, X, HeartPulse, ArrowRight, LayoutGrid, List, Pill, Bandage,
  Syringe, Wind, Baby, Brain, Droplets, Bug, Activity, GlassWater, ChevronDown } from 'lucide-react';
import { EMERGENCY_MEDICATIONS, filterMedications } from '../data/medications';
import { CATEGORIES } from '../data/categories';
import { CategoryId } from '../types/medication';
import { MedicationCard } from '../components/MedicationCard';

const categoryIcons = {
  emergency: HeartPulse, analgesics: Bandage, antibiotics: Pill, antimalarials: Bug,
  respiratory: Wind, gi: GlassWater, cardiovascular: Activity, diabetes: Syringe,
  obgyn: Baby, 'iv-fluids': Droplets, antipsychotics: Brain, all: LayoutGrid,
};
const filters = [{ id: 'all' as const, shortLabel: 'All' }, ...CATEGORIES].map(cat => ({
  ...cat, Icon: categoryIcons[cat.id], count: filterMedications('', cat.id).length,
}));

// Keep searches out of URLs and persistent storage. A fresh Home link starts clean.
type ListView = { query: string; category: CategoryId | 'all'; top: number; left: number };
const views = new Map<string, ListView>();

interface HomePageProps {
  isFavorite: (slug: string) => boolean;
  onToggleFavorite: (slug: string) => void;
}

export function HomePage({ isFavorite, onToggleFavorite }: HomePageProps) {
  const { key } = useLocation();
  return <MedicineList key={key} viewKey={key} isFavorite={isFavorite} onToggleFavorite={onToggleFavorite} />;
}

function MedicineList({ viewKey, isFavorite, onToggleFavorite }: HomePageProps & { viewKey: string }) {
  const [saved] = useState(() => views.get(viewKey));
  const [query, setQuery] = useState(saved?.query ?? '');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(saved?.category ?? 'all');
  const [expanded, setExpanded] = useState(false);
  const [compact, setCompact] = useState(() => {
    try { return localStorage.getItem('edliz-view') === 'compact'; } catch { return false; }
  });
  const chips = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const row = chips.current!;
    row.scrollLeft = saved?.left ?? 0;
    window.scrollTo({ top: saved?.top ?? 0, behavior: 'instant' });
  }, [saved]);

  useLayoutEffect(() => {
    const row = chips.current!;
    return () => {
      views.set(viewKey, { query, category: selectedCategory, top: window.scrollY, left: row.scrollLeft });
      if (views.size > 20) views.delete(views.keys().next().value!);
    };
  }, [viewKey, query, selectedCategory]);

  function changeFilters(text: string, category: CategoryId | 'all') {
    setExpanded(false);
    setQuery(text);
    setSelectedCategory(category);
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (category === 'all') chips.current?.scrollTo(0, 0);
  }

  const filtered = useMemo(() => {
    return filterMedications(query, selectedCategory);
  }, [query, selectedCategory]);

  return (
    <div className="catalogue">
      <div className="lookup">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => changeFilters(e.target.value, selectedCategory)}
            placeholder="Search by name, class or use"
            aria-label="Search medications"
            className="h-12 w-full rounded-2xl border border-slate-200 bg-white pl-10 pr-10 text-base text-slate-900 shadow-sm outline-none transition-colors placeholder:text-slate-500 focus:border-clinical-600 focus:ring-2 focus:ring-clinical-600/15 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-clinical-500"
          />
          {query && (
            <button
              type="button"
              onClick={() => changeFilters('', selectedCategory)}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <Link to="/emergency" className="urgent-link">
          <span className="urgent-icon"><HeartPulse size={23} /></span>
          <div>
            <strong>Emergency quick list</strong>
            <span>{EMERGENCY_MEDICATIONS.length} medicines</span>
          </div>
          <svg className="pulse" aria-hidden="true" viewBox="0 0 112 44" fill="none">
            <path d="M0 24H26L32 18L38 24H45L51 39L59 4L66 29L71 24H80L85 20L90 24H112"
              stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
          <ArrowRight size={18} />
        </Link>
      </div>

      <div className="directory">
        <aside aria-label="Medicine categories" className="filters">
          <h2>Categories</h2>
          <div ref={chips} id="category-list" className={expanded ? 'chips expanded' : 'chips'}>
            {filters.map(({id, shortLabel, Icon, count}) => (
              <button key={id} type="button" aria-pressed={selectedCategory === id}
                onClick={e => {
                  const button = e.currentTarget;
                  changeFilters(query, id);
                  if (expanded) requestAnimationFrame(() => {
                    const row = chips.current;
                    if (row) row.scrollLeft = button.offsetLeft - row.offsetLeft - 8;
                  });
                }}>
                <Icon size={17} aria-hidden="true" />
                {shortLabel}<span className="filter-count">{count}</span>
              </button>
            ))}
          </div>
          <button type="button" className="show-categories" aria-controls="category-list"
            aria-expanded={expanded} aria-label={expanded ? 'Collapse categories' : 'Show all categories'}
            onClick={() => setExpanded(!expanded)}>
            <ChevronDown size={18} />
          </button>
        </aside>

        <div className="min-w-0 space-y-4">
          <div className="results-bar">
            <h1 aria-live="polite">
              {selectedCategory === 'all' ? (query ? 'Search results' : 'Essential medicines')
                : CATEGORIES.find(c => c.id === selectedCategory)?.shortLabel}
              <span>{filtered.length}</span>
            </h1>
            {(query || selectedCategory !== 'all') && (
              <button type="button" onClick={() => changeFilters('', 'all')} className="reset">Reset</button>
            )}
            <div className="view-switch" role="group" aria-label="Display">
              {[false, true].map(isList => (
                <button key={String(isList)} type="button" aria-label={isList ? 'Compact list' : 'Detailed cards'}
                  aria-pressed={isList === compact} onClick={() => {
                    setCompact(isList);
                    try { localStorage.setItem('edliz-view', isList ? 'compact' : 'cards'); } catch { /* session only */ }
                  }}>
                  {isList ? <List size={18} /> : <LayoutGrid size={17} />}
                </button>
              ))}
            </div>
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
            <div className={compact ? 'medicine-grid compact' : 'medicine-grid'}>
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
      </div>
    </div>
  );
}
