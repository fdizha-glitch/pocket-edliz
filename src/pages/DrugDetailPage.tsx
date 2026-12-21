import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ClipboardList,
  Info,
  Pill,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';
import { MEDICATION_MAP } from '../data/medications';
import { LEVEL_OF_CARE_INFO } from '../data/categories';
import {
  CategoryBadge,
  EmergencyBadge,
  HighAlertBadge,
  LevelBadge,
  SourceBadge,
} from '../components/Badges';

interface DrugDetailPageProps {
  isFavorite: (slug: string) => boolean;
  onToggleFavorite: (slug: string) => void;
}

export function DrugDetailPage({ isFavorite, onToggleFavorite }: DrugDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const med = slug ? MEDICATION_MAP[slug] : undefined;

  if (!med) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <p className="text-base font-semibold text-slate-900 dark:text-white">Medication not found</p>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          This entry may have been moved or does not exist in the current core set.
        </p>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-clinical-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-clinical-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    );
  }

  const saved = isFavorite(med.slug);
  const levelInfo = LEVEL_OF_CARE_INFO[med.levelOfCare];

  return (
    <article className="space-y-4">
      {/* Top action bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => window.history.state?.idx > 0 ? navigate(-1) : navigate('/', { replace: true })}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <button
          type="button"
          onClick={() => onToggleFavorite(med.slug)}
          className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-sm font-medium transition-colors ${
            saved
              ? 'border-clinical-300 bg-clinical-50 text-clinical-800 dark:border-clinical-700 dark:bg-clinical-950/70 dark:text-clinical-300'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          }`}
        >
          <Bookmark className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} />
          {saved ? 'Saved' : 'Save'}
        </button>
      </div>

      {/* Header card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-1.5">
          <CategoryBadge categoryId={med.category} />
          <LevelBadge level={med.levelOfCare} />
          {med.isEmergency && med.category !== 'emergency' && <EmergencyBadge />}
          {med.isHighAlert && <HighAlertBadge />}
        </div>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          {med.name}
        </h1>
        <p className="mt-1 text-sm font-medium text-clinical-700 dark:text-clinical-400">
          {med.drugClass}
        </p>
        {med.aliases.length > 0 && (
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Also known as: <span className="font-medium text-slate-700 dark:text-slate-300">{med.aliases.join(', ')}</span>
          </p>
        )}

        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
          {med.forms.map((form) => (
            <span
              key={form}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              <Pill className="h-3 w-3 text-slate-400" />
              {form}
            </span>
          ))}
        </div>
        <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
          {levelInfo.label}: {levelInfo.description}
        </p>
      </section>

      {/* 1. Medication Description */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Info className="h-4 w-4 text-clinical-700 dark:text-clinical-400" />
            Description
          </h2>
          <SourceBadge source={med.description.source} />
        </div>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {med.description.content}
        </p>
      </section>

      {/* 2. Uses / Indications */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <CheckCircle2 className="h-4 w-4 text-clinical-700 dark:text-clinical-400" />
            Uses &amp; Indications
          </h2>
          <SourceBadge source={med.uses.source} />
        </div>
        <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
          {med.uses.content.map((use) => (
            <li key={use} className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clinical-600 dark:bg-clinical-400" />
              <span>{use}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. Dosing by Age / Weight */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <ClipboardList className="h-4 w-4 text-clinical-700 dark:text-clinical-400" />
            Dosing by Age / Weight
          </h2>
          <SourceBadge source={med.dosing.source} />
        </div>

        <div className="space-y-2.5">
          {med.dosing.content.map((row, idx) => (
            <div
              key={`${row.ageGroup}-${idx}`}
              className="rounded-xl border border-slate-200 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-800/50"
            >
              <div className="flex flex-wrap items-center justify-between gap-1">
                <span className="text-xs font-bold uppercase tracking-wide text-clinical-800 dark:text-clinical-300">
                  {row.ageGroup}
                </span>
                <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700">
                  {row.route}
                </span>
              </div>
              <div className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                {row.dose}
              </div>
              <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                Frequency: {row.frequency}
              </div>
              {row.maxOrNote && (
                <div className="mt-1.5 rounded-lg border border-amber-200/80 bg-amber-50 px-2.5 py-1.5 text-xs font-medium text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-300">
                  Note: {row.maxOrNote}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 4. Side Effects */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <AlertCircle className="h-4 w-4 text-clinical-700 dark:text-clinical-400" />
            Side Effects
          </h2>
          <SourceBadge source={med.sideEffects.source} />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Common
            </h3>
            <ul className="mt-2 space-y-1 text-sm text-slate-700 dark:text-slate-300">
              {med.sideEffects.content.common.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900/70 dark:bg-rose-950/35">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
              Serious / Watch For
            </h3>
            <ul className="mt-2 space-y-1 text-sm text-rose-900 dark:text-rose-200">
              {med.sideEffects.content.serious.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. General & Nursing Considerations */}
      <section className="rounded-2xl border border-clinical-200 bg-clinical-50/50 p-4 dark:border-clinical-900/80 dark:bg-clinical-950/30">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
            <Stethoscope className="h-4 w-4 text-clinical-700 dark:text-clinical-400" />
            General &amp; Nursing Considerations
          </h2>
          <SourceBadge source={med.considerations.source} />
        </div>
        <ul className="space-y-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
          {med.considerations.content.map((tip) => (
            <li key={tip} className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clinical-600 dark:bg-clinical-400" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Disclaimer & metadata */}
      <footer className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
        <div className="space-y-1">
          <p>
            <strong className="font-semibold text-slate-800 dark:text-slate-200">Source:</strong>{' '}
            {med.edition}
            {med.edlizReference ? ` — ${med.edlizReference}` : ''}. Fields marked{' '}
            <em>Ref Supplement</em> fill details not fully expanded in EDLIZ 2020.
          </p>
          <p>
            Verify all doses, dilutions, and contraindications against your prescriber, facility protocol, and the latest EDLIZ edition (9th Ed, 2025).
          </p>
        </div>
      </footer>
    </article>
  );
}
