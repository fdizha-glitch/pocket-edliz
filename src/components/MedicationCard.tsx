import { Link } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { Medication } from '../types/medication';
import { CategoryBadge, EmergencyBadge, HighAlertBadge, LevelBadge } from './Badges';

interface MedicationCardProps {
  medication: Medication;
  isFavorite: boolean;
  onToggleFavorite: (slug: string) => void;
}

export function MedicationCard({ medication, isFavorite, onToggleFavorite }: MedicationCardProps) {
  return (
    <div className="drug-card">
      <Link to={`/drug/${medication.slug}`} className="drug-link">
        <h3>{medication.name}</h3>
        <p className="drug-class">
          {medication.drugClass}
          {medication.aliases.length > 0 ? ` · ${medication.aliases.slice(0, 2).join(', ')}` : ''}
        </p>
        <p className="drug-summary line-clamp-2">{medication.description.content}</p>
        <div className="drug-tags">
          <CategoryBadge categoryId={medication.category} />
          <LevelBadge level={medication.levelOfCare} />
          {medication.isEmergency && medication.category !== 'emergency' && <EmergencyBadge />}
          {medication.isHighAlert && <HighAlertBadge />}
        </div>
      </Link>
      <button
        type="button"
        onClick={() => onToggleFavorite(medication.slug)}
        aria-label={isFavorite ? `Remove ${medication.name} from favorites` : `Save ${medication.name} to favorites`}
        className="bookmark"
        aria-pressed={isFavorite}
      >
        <Bookmark className="h-5 w-5" fill={isFavorite ? 'currentColor' : 'none'} />
      </button>

    </div>
  );
}
