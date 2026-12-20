import { BookOpen, CheckCircle2, Layers, ShieldAlert, Smartphone } from 'lucide-react';
import { LEVEL_OF_CARE_INFO } from '../data/categories';
import { MEDICATIONS } from '../data/medications';
import { LevelBadge, SourceBadge } from '../components/Badges';
import { LevelOfCare } from '../types/medication';

export function AboutPage() {
  const levels: LevelOfCare[] = ['C', 'B', 'A', 'S'];

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">About Pocket EDLIZ</h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          A fast, offline-first mobile reference built for nurses and student nurses working in Zimbabwe’s Outpatient Departments (OPD/E.D.), classrooms, and wards. Currently includes{' '}
          <strong className="font-semibold text-slate-900 dark:text-white">
            {MEDICATIONS.length} core essential medicines
          </strong>{' '}
          across 11 high-yield categories, including Antipsychotics &amp; Mental Health.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <BookOpen className="h-4 w-4 text-clinical-700 dark:text-clinical-400" />
          Source Tagging &amp; Edition Notice
        </h2>
        <div className="mt-3 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
          <div className="flex items-start gap-2.5">
            <SourceBadge source="edliz-2020" />
            <p className="text-xs leading-relaxed">
              Primary source: <strong>EDLIZ 2020 (8th Edition)</strong> — Essential Medicines List and Standard Treatment Guidelines for Zimbabwe (MoHCC).
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <SourceBadge source="reference" />
            <p className="text-xs leading-relaxed">
              General clinical reference supplement used to fill details (e.g., side effects, practical nursing checks) not expanded inside EDLIZ 2020.
            </p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-200">
            <strong>EDLIZ 2025 (9th Edition):</strong> A newer edition has been launched by MoHCC. This app’s structured data layer is designed so entries can be updated cleanly once a verified copy is integrated.
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <Layers className="h-4 w-4 text-clinical-700 dark:text-clinical-400" />
          EDLIZ Level of Care Legend
        </h2>
        <div className="mt-3 space-y-2">
          {levels.map((lvl) => (
            <div key={lvl} className="flex items-start gap-2.5 text-xs">
              <LevelBadge level={lvl} />
              <p className="pt-0.5 leading-relaxed text-slate-600 dark:text-slate-300">
                {LEVEL_OF_CARE_INFO[lvl].description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <Smartphone className="h-4 w-4 text-clinical-700 dark:text-clinical-400" />
          Install for Offline Use
        </h2>
        <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clinical-600 dark:text-clinical-400" />
            <span>
              <strong>Android (Chrome):</strong> Tap the menu (⋮) → <em>Add to Home screen</em> / <em>Install app</em>.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-clinical-600 dark:text-clinical-400" />
            <span>
              <strong>iPhone / iPad (Safari):</strong> Tap <em>Share</em> → <em>Add to Home Screen</em>.
            </span>
          </li>
        </ul>
      </section>

      <section className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50/70 p-4 text-xs leading-relaxed text-rose-900 dark:border-rose-900/70 dark:bg-rose-950/35 dark:text-rose-200">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
        <p>
          <strong>Clinical Safety Disclaimer:</strong> Pocket EDLIZ is an educational and quick-reference aid. It does not replace clinical judgement, prescriber orders, facility protocols, or official MoHCC/WHO guidelines. Always double-check drug name, concentration, dose, route, and patient allergies before administering any medication.
        </p>
      </section>
    </div>
  );
}
