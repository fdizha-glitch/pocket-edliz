import { AlertTriangle } from 'lucide-react';
import { MEDICATIONS } from '../data/medications';
import { MedicationCard } from '../components/MedicationCard';

interface EmergencyPageProps {
  isFavorite: (slug: string) => boolean;
  onToggleFavorite: (slug: string) => void;
}

export function EmergencyPage({ isFavorite, onToggleFavorite }: EmergencyPageProps) {
  const emergencyMeds = MEDICATIONS.filter((m) => m.isEmergency);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 dark:border-rose-900/70 dark:bg-rose-950/40">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white">
            <AlertTriangle className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-lg font-bold text-rose-950 dark:text-rose-100">
              Emergency &amp; E.D. Quick List
            </h1>
            <p className="mt-0.5 text-xs leading-relaxed text-rose-800 dark:text-rose-300">
              High-priority resuscitation, acute seizure, anaphylaxis, asthma, PPH/eclampsia, and acute agitation medicines ({emergencyMeds.length} drugs). Always double-check concentration and route before giving.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-3">
        {emergencyMeds.map((med) => (
          <MedicationCard
            key={med.slug}
            medication={med}
            isFavorite={isFavorite(med.slug)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}
