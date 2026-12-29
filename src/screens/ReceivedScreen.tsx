import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { EmergencyDock } from '../components/EmergencyDock';
import { IncidentNoteCard } from '../components/IncidentNoteCard';
import { MobileShell } from '../components/MobileShell';
import { StationCard } from '../components/StationCard';
import { StatusChips } from '../components/StatusChips';
import { formatRecTimer, useSos } from '../context/SosContext';

export function ReceivedScreen() {
  const navigate = useNavigate();
  const { alertStatus, alertStartTime, recordingSeconds, stopAlertAsSafe, discreetMode, toggleDiscreetMode } =
    useSos();

  useEffect(() => {
    if (alertStatus === 'resolved' || alertStatus === 'cancelled') {
      navigate('/ended', { replace: true });
    }
  }, [alertStatus, navigate]);

  if (discreetMode) {
    return (
      <MobileShell className="!bg-black text-[#BDBDBD]">
        <div className="flex-1 min-h-0 p-gutter-lg flex flex-col justify-between overflow-y-auto">
          <div className="flex flex-col gap-gutter-sm">
            <p className="font-mono text-mono-md tabular-nums">
              112 SOS ACTIVE · REC {formatRecTimer(recordingSeconds)}
            </p>
            <p className="font-body text-body-md">
              Silent capture active. No camera preview, no flash, no sound.
            </p>
          </div>
          <div className="flex flex-col gap-gutter-sm">
            <button
              type="button"
              onClick={toggleDiscreetMode}
              className="min-h-[48px] w-full rounded border border-[#BDBDBD]/40 text-[#BDBDBD] font-headline text-label-lg"
            >
              Exit discreet view
            </button>
            <button
              type="button"
              onClick={() => {
                stopAlertAsSafe();
                navigate('/ended', { replace: true });
              }}
              className="min-h-[48px] w-full rounded border border-[#BDBDBD]/40 text-[#BDBDBD] font-headline text-label-lg"
            >
              I am safe · Stop alert
            </button>
          </div>
        </div>
      </MobileShell>
    );
  }

  return (
    <MobileShell>
      <AppHeader
        rightSlot={
          <span className="px-gutter-sm py-1 rounded bg-success-container text-on-success-container font-mono text-mono-md tabular-nums whitespace-nowrap">
            SOS ACTIVE
          </span>
        }
      />

      <main className="flex-1 px-gutter-md py-gutter-sm flex flex-col justify-start gap-gutter-sm overflow-y-auto">
        {/* Alert Received Status Card */}
        <section
          role="status"
          aria-live="polite"
          className="w-full bg-surface-container-lowest border border-success rounded-lg p-gutter-sm px-gutter-md flex flex-col gap-gutter-xs"
        >
          <div className="flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-11 h-11 shrink-0 rounded-full bg-success-container text-on-success-container border border-success flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  check_circle
                </span>
              </div>
              <div className="flex flex-col">
                <h1 className="font-display text-[28px] leading-9 font-bold text-on-surface text-balance">
                  Alert received
                </h1>
                <p className="font-headline text-title-md text-on-success-container">
                  <span lang="hi">अलर्ट प्राप्त हुआ</span> · {alertStartTime ?? '08:41'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={toggleDiscreetMode}
              className="min-h-[48px] px-gutter-sm rounded border border-outline text-on-surface-variant font-body text-body-md hover:bg-surface-container-low shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              aria-label="Switch to discreet dark screen"
            >
              Discreet
            </button>
          </div>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Delhi Police 112 dispatch notified. Sharing front + rear camera and location.
          </p>
        </section>

        {/* Status Chips & Situation Note */}
        <StatusChips stage="active" />
        <IncidentNoteCard />

        {/* Live Camera Preview Card */}
        <Link
          to="/camera"
          className="w-full bg-surface-container-lowest border border-outline rounded-lg p-gutter-xs flex flex-col gap-gutter-xs hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          aria-label="Open full camera view"
        >
          <div className="relative w-full h-[104px] rounded bg-on-surface overflow-hidden grid grid-cols-2 gap-0.5">
            <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl text-white/30" aria-hidden="true">
                face
              </span>
              <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded-sm bg-on-surface/80 text-surface font-body text-body-md">
                Front
              </span>
            </div>
            <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-zinc-700 to-zinc-900 flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl text-white/30" aria-hidden="true">
                streetview
              </span>
              <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded-sm bg-on-surface/80 text-surface font-body text-body-md">
                Rear
              </span>
            </div>
            <div className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-sm bg-surface-container-lowest/95 border border-outline text-on-surface flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-error shrink-0" aria-hidden="true" />
              <span className="font-mono text-mono-md tabular-nums">
                REC {formatRecTimer(recordingSeconds)}
              </span>
            </div>
            <div className="absolute top-1.5 right-1.5 px-2 py-0.5 rounded-sm bg-surface-container-lowest/95 border border-outline text-primary flex items-center gap-1">
              <span className="font-headline text-body-md">Open camera</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_right
              </span>
            </div>
          </div>
        </Link>

        <StationCard />

        {/* More Details Row */}
        <Link
          to="/details"
          className="min-h-[48px] w-full bg-surface-container-lowest border border-outline rounded-lg px-gutter-md py-gutter-xs flex items-center justify-between gap-gutter-sm hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <div className="flex items-center gap-gutter-sm min-w-0">
            <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">
              info
            </span>
            <span className="font-headline text-title-md text-on-surface">
              More details · <span lang="hi">अधिक जानकारी</span>
            </span>
          </div>
          <span className="material-symbols-outlined text-title-md text-on-surface-variant shrink-0" aria-hidden="true">
            chevron_right
          </span>
        </Link>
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
