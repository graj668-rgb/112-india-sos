import React from 'react';
import { useSos } from '../context/SosContext';

interface MobileShellProps {
  children: React.ReactNode;
  className?: string;
}

export function MobileShell({ children, className = '' }: MobileShellProps) {
  const {
    networkStatus,
    location,
    toggleNetworkStatus,
    setLocationStatus,
    callToast,
    dismissCallToast,
  } = useSos();

  return (
    <div className="w-full h-[100dvh] md:min-h-screen md:h-auto bg-surface md:bg-[#E5E7EB] flex flex-col items-center justify-center md:p-6">
      {/* Main 390x844 Mobile Frame on Desktop, Full-Bleed on < 768px */}
      <div
        className={`w-full h-full md:w-[390px] md:h-[844px] md:max-h-[844px] bg-surface flex flex-col justify-between relative overflow-hidden md:rounded-[32px] md:border-[8px] md:border-[#1F1F1F] md:shadow-2xl ${className}`}
      >
        {/* Subtle simulation toolbar for testing offline & approximate GPS states */}
        <div
          aria-label="Environment simulation controls"
          className="w-full px-gutter-md py-1.5 bg-surface-container-high border-b border-outline flex items-center justify-between gap-gutter-xs text-label-sm text-on-surface-variant shrink-0"
        >
          <span className="font-mono text-label-sm">112 SIM</span>
          <div className="flex items-center gap-gutter-xs">
            <button
              type="button"
              onClick={toggleNetworkStatus}
              aria-pressed={networkStatus === 'offline'}
              className={`px-2 py-0.5 rounded-sm border text-label-sm ${
                networkStatus === 'offline'
                  ? 'bg-warning-container text-on-warning-container border-warning'
                  : 'bg-surface-container-lowest text-on-surface border-outline'
              }`}
            >
              {networkStatus === 'online' ? 'Net: Online' : 'Net: Offline'}
            </button>
            <button
              type="button"
              onClick={() =>
                setLocationStatus(location.status === 'accurate' ? 'approximate' : 'accurate')
              }
              aria-pressed={location.status === 'approximate'}
              className={`px-2 py-0.5 rounded-sm border text-label-sm ${
                location.status === 'approximate'
                  ? 'bg-warning-container text-on-warning-container border-warning'
                  : 'bg-surface-container-lowest text-on-surface border-outline'
              }`}
            >
              {location.status === 'accurate' ? 'GPS: ±8 m' : 'GPS: ±120 m'}
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-0 flex flex-col justify-between relative overflow-hidden">
          {children}
        </div>

        {callToast && (
          <div
            role="status"
            aria-live="polite"
            className="absolute bottom-24 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-32px)] max-w-[358px] bg-inverse-surface text-inverse-on-surface rounded-lg px-gutter-md py-gutter-sm shadow-lg flex items-center justify-between gap-gutter-sm"
          >
            <div className="flex items-center gap-gutter-sm min-w-0">
              <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                call
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-headline text-label-sm truncate">{callToast.label}</span>
                <span className="font-mono text-label-sm opacity-80">{callToast.number}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={dismissCallToast}
              aria-label="Dismiss call notice"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded hover:bg-white/10"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
