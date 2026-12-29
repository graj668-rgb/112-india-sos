import { useState } from 'react';
import { useSos } from '../context/SosContext';
import { ConfirmDialog } from './ConfirmDialog';
import { HoldButton } from './HoldButton';

interface EmergencyDockProps {
  mode: 'pre-sos' | 'sending' | 'active';
  onHoldComplete?: () => void;
}

export function EmergencyDock({ mode, onHoldComplete }: EmergencyDockProps) {
  const { triggerCallFeedback, cancelAlert, stopAlertAsSafe } = useSos();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const isPostSos = mode === 'sending' || mode === 'active';
  const handleConfirm = () => {
    setConfirmOpen(false);
    if (onHoldComplete) {
      onHoldComplete();
    } else if (mode === 'sending') {
      cancelAlert();
    } else {
      stopAlertAsSafe();
    }
  };

  return (
    <>
      <footer className="p-gutter-md bg-surface-container-lowest border-t border-outline flex flex-col gap-gutter-sm shrink-0">
        <a
          href="tel:112"
          onClick={() => triggerCallFeedback('112', 'Call 112 (makes sound)')}
          className={
            isPostSos
              ? 'min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-error text-on-error flex items-center justify-center gap-gutter-sm transition-colors duration-state-change ease-state-change hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary'
              : 'min-h-[48px] w-full px-gutter-sm py-gutter-sm rounded border border-error bg-surface-container-lowest text-error flex items-center justify-center gap-gutter-xs transition-colors duration-state-change ease-state-change hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary'
          }
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            call
          </span>
          <span className="font-headline text-label-lg">
            Call 112 · <span lang="hi">112 पर कॉल करें</span>
          </span>
        </a>

        {isPostSos && (
          <>
            <HoldButton
              label={mode === 'sending' ? 'Hold to cancel' : 'Hold to stop'}
              labelHi={mode === 'sending' ? 'रद्द करने के लिए दबाकर रखें' : 'रोकने के लिए दबाकर रखें'}
              onComplete={handleConfirm}
            />
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setConfirmOpen(true)}
                className="min-h-[48px] px-gutter-md inline-flex items-center justify-center font-body text-body-md text-primary underline hover:text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                {mode === 'sending' ? "Can't hold? Tap to cancel" : "Can't hold? Tap to stop"}
              </button>
            </div>
          </>
        )}
      </footer>

      <ConfirmDialog
        open={confirmOpen}
        title={mode === 'sending' ? 'Cancel emergency alert?' : 'Stop emergency alert?'}
        description={
          mode === 'sending'
            ? 'Your SOS alert to Delhi Police 112 will be stopped.'
            : 'Live location and camera sharing to Delhi Police 112 will stop.'
        }
        confirmLabel={mode === 'sending' ? 'Yes, cancel alert' : 'Yes, stop alert'}
        keepLabel={mode === 'sending' ? 'Keep sending' : 'Keep sharing'}
        onConfirm={handleConfirm}
        onClose={() => setConfirmOpen(false)}
      />
    </>
  );
}
