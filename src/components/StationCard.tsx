import { Link } from 'react-router-dom';
import { useSos } from '../context/SosContext';

interface StationCardProps {
  compact?: boolean;
  showAdjustPin?: boolean;
}

export function StationCard({ compact = false, showAdjustPin = false }: StationCardProps) {
  const { station, location, triggerCallFeedback } = useSos();

  if (compact) {
    return (
      <article className="w-full bg-surface-container-lowest border border-outline rounded-lg px-gutter-md py-gutter-sm flex flex-col gap-gutter-xs">
        <p className="font-title text-title-md font-bold text-on-surface">
          {station.name} · {station.force}
        </p>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-warning-container text-on-warning-container font-body text-body-md">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              warning
            </span>
            <span>{station.borderWarning}</span>
          </span>
        </div>
        <p className="font-body text-body-md text-on-surface-variant tabular-nums">
          {station.address} · ±{station.accuracyMeters} m
        </p>
      </article>
    );
  }

  return (
    <article
      className="w-full bg-surface-container-lowest/95 border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-xs"
      aria-label="Police Station Jurisdiction"
    >
      <p className="font-body text-body-md text-on-surface-variant">
        Your police station · <span lang="hi">आपका थाना</span>
      </p>
      <p className="font-headline text-headline-md font-bold text-on-surface">{station.name}</p>
      <p className="font-body text-body-md text-on-surface">
        {station.post} · {station.force}
      </p>
      <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
        <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-warning-container text-on-warning-container font-body text-body-md">
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            warning
          </span>
          <span>{station.borderWarning}</span>
        </span>
        {location.status === 'approximate' && (
          <Link
            to="/location"
            className="min-h-[48px] inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-primary-container text-on-primary-container font-headline text-body-md hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              edit_location_alt
            </span>
            <span>Location approximate · Move pin</span>
          </Link>
        )}
      </div>
      <div className="flex items-center justify-between gap-gutter-sm">
        <p className="font-body text-body-md text-on-surface-variant tabular-nums">
          {station.address} · ±{station.accuracyMeters} m
        </p>
        {showAdjustPin && (
          <Link
            to="/location"
            className="min-h-[48px] inline-flex items-center font-headline text-body-md text-primary underline shrink-0 px-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            Adjust pin
          </Link>
        )}
      </div>
      <div className="pt-gutter-xs">
        <a
          href={`tel:${station.phone}`}
          onClick={() => triggerCallFeedback(station.phone, `Calling ${station.name}`)}
          className="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded border border-primary bg-surface-container-lowest text-primary flex items-center justify-center gap-gutter-sm transition-colors duration-state-change ease-state-change hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            call
          </span>
          <span className="font-headline text-label-lg">Call station</span>
        </a>
      </div>
    </article>
  );
}
