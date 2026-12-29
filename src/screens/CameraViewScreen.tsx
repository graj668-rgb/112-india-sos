import { useNavigate } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { EmergencyDock } from '../components/EmergencyDock';
import { MobileShell } from '../components/MobileShell';
import { StationCard } from '../components/StationCard';
import { formatRecTimer, useSos } from '../context/SosContext';
import type { CameraMode } from '../types/sos';

export function CameraViewScreen() {
  const navigate = useNavigate();
  const {
    cameraMode,
    setCameraMode,
    flashOn,
    toggleFlash,
    recordingSeconds,
    stopAlertAsSafe,
  } = useSos();

  const modes: { id: CameraMode; label: string }[] = [
    { id: 'front', label: 'Front' },
    { id: 'rear', label: 'Rear' },
    { id: 'split', label: 'Split' },
  ];

  const showFront = cameraMode === 'front' || cameraMode === 'split';
  const showRear = cameraMode === 'rear' || cameraMode === 'split';

  return (
    <MobileShell>
      <AppHeader
        backTo="/received"
        backLabel="Back to status"
        title="Camera · कैमरा"
        subtitle=""
        heading
        rightSlot={
          <div className="px-gutter-sm py-gutter-xs rounded bg-surface-container border border-outline text-on-surface flex items-center gap-gutter-xs shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-error inline-block" aria-hidden="true" />
            <span className="font-mono text-mono-md tabular-nums">
              REC {formatRecTimer(recordingSeconds)}
            </span>
          </div>
        }
      />

      <main className="flex-1 px-gutter-md py-gutter-sm flex flex-col justify-start gap-gutter-sm">
        <div className="w-full px-gutter-sm py-gutter-xs rounded bg-success-container text-on-success-container flex items-center gap-gutter-xs">
          <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
            check_circle
          </span>
          <span className="font-body text-body-md">
            Alert received · Sharing {cameraMode === 'split' ? 'front + rear' : cameraMode} · last
            sent 4 s ago
          </span>
        </div>

        {/* Camera Feeds */}
        <section className="flex-1 flex flex-col gap-gutter-sm" aria-label="Recording Preview">
          {showFront && (
            <div className="relative overflow-hidden flex-1 min-h-[104px] bg-gradient-to-br from-slate-700 to-slate-900 border border-outline rounded-lg p-gutter-sm flex flex-col justify-start items-start">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="material-symbols-outlined text-5xl text-white/25" aria-hidden="true">
                  face
                </span>
              </div>
              <span className="relative z-10 px-gutter-sm py-gutter-xs rounded-sm bg-surface-container-lowest/95 border border-outline font-headline text-body-md text-on-surface">
                Front
              </span>
            </div>
          )}

          {showRear && (
            <div className="relative overflow-hidden flex-1 min-h-[104px] bg-gradient-to-br from-zinc-700 to-zinc-900 border border-outline rounded-lg p-gutter-sm flex flex-col justify-start items-start">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="material-symbols-outlined text-5xl text-white/25" aria-hidden="true">
                  streetview
                </span>
              </div>
              <span className="relative z-10 px-gutter-sm py-gutter-xs rounded-sm bg-surface-container-lowest/95 border border-outline font-headline text-body-md text-on-surface">
                Rear
              </span>
            </div>
          )}
        </section>

        {/* Camera Mode Segmented Control + Flash */}
        <div className="w-full flex items-center gap-gutter-sm">
          <div
            role="tablist"
            aria-label="Camera Feed Mode"
            className="flex-1 grid grid-cols-3 gap-gutter-xs p-gutter-xs bg-surface-container rounded-lg border border-outline"
          >
            {modes.map((m) => {
              const active = cameraMode === m.id;
              return (
                <button
                  key={m.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setCameraMode(m.id)}
                  className={
                    active
                      ? 'min-h-[48px] px-gutter-xs rounded bg-primary text-on-primary font-headline text-body-md flex items-center justify-center gap-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary'
                      : 'min-h-[48px] px-gutter-xs rounded bg-surface-container-lowest text-on-surface font-headline text-body-md flex items-center justify-center gap-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary'
                  }
                >
                  {active && (
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      check
                    </span>
                  )}
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-pressed={flashOn}
            onClick={toggleFlash}
            className={`min-h-[48px] px-gutter-sm rounded border font-headline text-body-md flex items-center justify-center gap-gutter-xs shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
              flashOn
                ? 'border-warning bg-warning-container text-on-warning-container'
                : 'border-outline bg-surface-container-lowest text-primary hover:bg-surface-container-low'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {flashOn ? 'flash_on' : 'flash_off'}
            </span>
            <span>{flashOn ? 'Flash on' : 'Flash off'}</span>
          </button>
        </div>

        <StationCard compact />
      </main>

      <EmergencyDock
        mode="active"
        onHoldComplete={() => {
          stopAlertAsSafe();
          navigate('/ended', { replace: true });
        }}
      />
    </MobileShell>
  );
}
