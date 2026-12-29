import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { EmergencyDock } from '../components/EmergencyDock';
import { MobileShell } from '../components/MobileShell';
import { StationCard } from '../components/StationCard';
import { StatusChips } from '../components/StatusChips';
import { useSos } from '../context/SosContext';

export function SendingScreen() {
  const navigate = useNavigate();
  const { alertStatus, confirmAlertReceived, cancelAlert, failAlert } = useSos();

  useEffect(() => {
    if (alertStatus === 'received') {
      navigate('/received', { replace: true });
    } else if (alertStatus === 'failed') {
      navigate('/failed', { replace: true });
    } else if (alertStatus === 'cancelled' || alertStatus === 'resolved') {
      navigate('/ended', { replace: true });
    }
  }, [alertStatus, navigate]);

  return (
    <MobileShell>
      <AppHeader
        rightSlot={
          <button
            type="button"
            onClick={failAlert}
            className="min-h-[48px] px-gutter-sm rounded border border-outline bg-surface-container-lowest text-on-surface-variant font-body text-body-md hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            Simulate fail
          </button>
        }
      />

      <main className="flex-1 min-h-0 overflow-y-auto px-gutter-md py-gutter-sm flex flex-col justify-start gap-gutter-sm">
        <button
          type="button"
          onClick={confirmAlertReceived}
          className="w-full text-left bg-surface-container-lowest border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-sm hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          aria-live="polite"
        >
          <div className="flex items-center gap-gutter-md">
            <div className="w-12 h-12 shrink-0 rounded-full bg-primary-container text-on-primary-container border border-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                cell_tower
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h1 className="font-display text-[28px] leading-9 font-bold text-on-surface text-balance">
                Sending alert…
              </h1>
              <p lang="hi" className="font-headline text-title-md text-on-surface-variant">
                अलर्ट भेजा जा रहा है…
              </p>
            </div>
          </div>

          <div
            className="w-full h-1.5 rounded-full bg-surface-container overflow-hidden"
            role="progressbar"
            aria-label="Sending alert"
          >
            <div className="w-1/3 h-full rounded-full bg-primary animate-indeterminate" />
          </div>

          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Sharing your location with Delhi Police 112 control room.
          </p>
        </button>

        <StatusChips stage="sending" />

        <p className="font-body text-body-md text-on-surface-variant px-gutter-xs">
          Not confirmed yet. If this takes long, call 112.
        </p>

        <StationCard />
      </main>

      <EmergencyDock
        mode="sending"
        onHoldComplete={() => {
          cancelAlert();
          navigate('/ended', { replace: true });
        }}
      />
    </MobileShell>
  );
}
