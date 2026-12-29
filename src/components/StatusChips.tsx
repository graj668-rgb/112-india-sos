import { useState } from 'react';
import { useSos } from '../context/SosContext';

interface StatusChipsProps {
  stage: 'sending' | 'active';
}

export function StatusChips({ stage }: StatusChipsProps) {
  const { volunteerAssist, toggleVolunteerAssist, silentComm, toggleSilentComm } = useSos();
  const [announcement, setAnnouncement] = useState('');

  const locationLabel = stage === 'sending' ? 'Location · sharing…' : 'Location shared';

  const volunteerLabel = volunteerAssist
    ? stage === 'sending'
      ? 'Volunteers · requesting…'
      : 'Volunteers requested'
    : 'Volunteers · off';

  const silentLabel = silentComm
    ? stage === 'sending'
      ? 'Silent · on'
      : 'Silent communication on'
    : 'Silent · off';

  const handleToggleVolunteer = () => {
    const next = !volunteerAssist;
    toggleVolunteerAssist();
    setAnnouncement(next ? 'Volunteer assistance turned on' : 'Volunteer assistance turned off');
  };

  const handleToggleSilent = () => {
    const next = !silentComm;
    toggleSilentComm();
    setAnnouncement(next ? 'Silent communication turned on' : 'Silent communication turned off');
  };

  return (
    <div className="w-full flex flex-col gap-gutter-xs">
      <div className="flex flex-wrap items-center gap-gutter-xs" aria-label="SOS status">
        <span className="min-h-[48px] px-gutter-sm py-gutter-xs rounded border border-outline bg-surface-container-lowest text-on-surface font-body text-body-md inline-flex items-center gap-gutter-xs">
          <span className="material-symbols-outlined text-title-md text-success shrink-0" aria-hidden="true">
            my_location
          </span>
          <span>{locationLabel}</span>
        </span>

        <button
          type="button"
          role="switch"
          aria-checked={volunteerAssist}
          onClick={handleToggleVolunteer}
          className={`min-h-[48px] px-gutter-sm py-gutter-xs rounded border font-body text-body-md inline-flex items-center gap-gutter-xs transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
            volunteerAssist
              ? 'border-primary bg-primary-container text-on-primary-container'
              : 'border-outline-strong bg-surface-container-lowest text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
            {volunteerAssist ? 'group' : 'person_off'}
          </span>
          <span>{volunteerLabel}</span>
        </button>

        <button
          type="button"
          role="switch"
          aria-checked={silentComm}
          onClick={handleToggleSilent}
          className={`min-h-[48px] px-gutter-sm py-gutter-xs rounded border font-body text-body-md inline-flex items-center gap-gutter-xs transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
            silentComm
              ? 'border-primary bg-primary-container text-on-primary-container'
              : 'border-outline-strong bg-surface-container-lowest text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
            {silentComm ? 'volume_off' : 'volume_up'}
          </span>
          <span>{silentLabel}</span>
        </button>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}
