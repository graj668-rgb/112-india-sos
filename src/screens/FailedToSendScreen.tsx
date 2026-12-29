import { useNavigate } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { MobileShell } from '../components/MobileShell';
import { StationCard } from '../components/StationCard';
import { useSos } from '../context/SosContext';

export function FailedToSendScreen() {
  const navigate = useNavigate();
  const { resetAlertToIdle, triggerSos, triggerCallFeedback, station } = useSos();

  const handleRetry = () => {
    resetAlertToIdle();
    const res = triggerSos();
    if (res === 'sending') {
      navigate('/sending');
    } else if (res === 'received') {
      navigate('/received');
    }
  };

  return (
    <MobileShell>
      <AppHeader
        rightSlot={
          <div className="px-gutter-sm py-gutter-xs rounded bg-warning-container text-on-warning-container flex items-center gap-gutter-xs">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              signal_cellular_off
            </span>
            <span className="font-mono text-mono-md">OFFLINE</span>
          </div>
        }
      />

      <main className="flex-1 px-gutter-md py-gutter-sm flex flex-col justify-start gap-gutter-sm">
        <section
          role="alert"
          aria-live="assertive"
          className="w-full bg-error-container text-on-error-container border border-error rounded-lg p-gutter-md flex flex-col gap-gutter-xs"
        >
          <div className="flex items-center gap-gutter-xs">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              wifi_off
            </span>
            <span className="font-body text-label-sm">NO INTERNET CONNECTION</span>
          </div>
          <h1 className="font-display text-[28px] leading-9 font-bold text-on-error-container">
            Alert not sent
          </h1>
          <p lang="hi" className="font-headline text-title-md text-on-error-container">
            अलर्ट नहीं भेजा जा सका
          </p>
          <p className="font-body text-body-md text-on-error-container pt-gutter-xs">
            Call 112 directly or send an SMS with your GPS location.
          </p>
        </section>

        <StationCard />
      </main>

      <footer className="p-gutter-md bg-surface-container-lowest border-t border-outline flex flex-col gap-gutter-sm">
        <a
          href="tel:112"
          onClick={() => triggerCallFeedback('112', 'Call 112 (makes sound)')}
          className="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-error text-on-error flex items-center justify-center gap-gutter-sm transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            call
          </span>
          <span className="font-headline text-label-lg">
            Call 112 · <span lang="hi">112 पर कॉल करें</span>
          </span>
        </a>

        <button
          type="button"
          onClick={handleRetry}
          className="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-primary text-on-primary flex items-center justify-center gap-gutter-sm hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            refresh
          </span>
          <span className="font-headline text-label-lg">
            Retry · <span lang="hi">पुनः प्रयास करें</span>
          </span>
        </button>

        <a
          href={`sms:112?body=${encodeURIComponent(`SOS 112 Help needed at ${station.address} (${station.name})`)}`}
          onClick={() => triggerCallFeedback('SMS 112', 'Opening SMS with GPS location')}
          className="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-surface-container-lowest text-primary border border-primary flex items-center justify-center gap-gutter-sm hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            sms
          </span>
          <span className="font-headline text-label-lg">Send SMS with location</span>
        </a>
      </footer>
    </MobileShell>
  );
}
