import { useNavigate } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { EmergencyDock } from '../components/EmergencyDock';
import { MobileShell } from '../components/MobileShell';
import { useSos } from '../context/SosContext';

export function AlertEndedScreen() {
  const navigate = useNavigate();
  const {
    userAuth,
    alertStatus,
    alertStartTime,
    alertEndTime,
    recordingSeconds,
    station,
    contacts,
    resetAlertToIdle,
  } = useSos();

  const isCancelled = alertStatus === 'cancelled';
  const notifiedCount = contacts.filter((c) => c.status === 'notified').length;
  const mins = Math.max(1, Math.ceil(recordingSeconds / 60));

  const handleReturnHome = () => {
    resetAlertToIdle();
    navigate(userAuth === 'logged-in' ? '/home' : '/');
  };

  return (
    <MobileShell>
      <AppHeader
        rightSlot={
          <span className="px-gutter-sm py-1 rounded bg-surface-container text-on-surface-variant font-mono text-mono-md tabular-nums whitespace-nowrap">
            {isCancelled ? 'CANCELLED' : 'RESOLVED'}
          </span>
        }
      />

      <main className="flex-1 px-gutter-md py-gutter-md flex flex-col justify-start gap-gutter-md">
        <section
          role="status"
          aria-live="polite"
          className="w-full bg-surface-container-lowest border border-success rounded-lg p-gutter-md flex flex-col gap-gutter-sm"
        >
          <div className="flex items-center gap-gutter-md">
            <div className="w-12 h-12 shrink-0 rounded-full bg-success-container text-on-success-container border border-success flex items-center justify-center">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                verified_user
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h1 className="font-headline text-headline-lg text-on-surface text-balance">
                {isCancelled ? 'Alert cancelled' : 'I am safe'}
              </h1>
              <p className="font-headline text-title-md text-on-success-container">
                <span lang="hi">{isCancelled ? 'अलर्ट रद्द किया गया' : 'मैं सुरक्षित हूँ'}</span> · Alert
                stopped {alertEndTime ?? '08:44'}
              </p>
            </div>
          </div>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            {isCancelled
              ? 'Your SOS alert was cancelled. Delhi Police 112 control room has been informed.'
              : 'Live location and camera sharing have stopped. Delhi Police 112 control room has been notified that you are safe.'}
          </p>
        </section>

        <section
          className="w-full bg-surface-container-lowest border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-sm"
          aria-label="Alert summary"
        >
          <h2 className="font-title text-title-md text-on-surface">
            Alert summary · <span lang="hi">अलर्ट सारांश</span>
          </h2>
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-body text-body-md text-on-surface-variant">Police station</span>
              <span className="font-body text-body-md text-on-surface">
                {station.name} · {station.force}
              </span>
            </div>
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-body text-body-md text-on-surface-variant">Duration</span>
              <span className="font-mono text-mono-md text-on-surface tabular-nums">
                {alertStartTime ?? '08:41'} – {alertEndTime ?? '08:44'} ({mins} min)
              </span>
            </div>
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-body text-body-md text-on-surface-variant">
                Emergency contacts
              </span>
              <span className="font-body text-body-md text-on-success-container">
                {notifiedCount} notified · <span lang="hi">{notifiedCount} को सूचित किया</span>
              </span>
            </div>
          </div>
        </section>

        <button
          type="button"
          onClick={handleReturnHome}
          className="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-primary text-on-primary flex items-center justify-center gap-gutter-sm hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span className="font-headline text-label-lg">
            Return to Home · <span lang="hi">होम पर लौटें</span>
          </span>
        </button>
      </main>

      <EmergencyDock mode="pre-sos" />
    </MobileShell>
  );
}
