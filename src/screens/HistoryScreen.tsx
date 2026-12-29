import { AppHeader } from '../components/AppHeader';
import { EmergencyDock } from '../components/EmergencyDock';
import { MobileShell } from '../components/MobileShell';
import { useSos } from '../context/SosContext';

export function HistoryScreen() {
  const { history } = useSos();

  return (
    <MobileShell>
      <AppHeader
        backTo="/home"
        backLabel="Back to Home"
        title="SOS History · इतिहास"
        subtitle="112 India"
      />

      <main className="flex-1 px-gutter-md py-gutter-md flex flex-col gap-gutter-sm overflow-y-auto">
        <h1 className="font-headline text-title-md text-on-surface">
          Past SOS alerts · <span lang="hi">पिछले अलर्ट</span>
        </h1>

        <div className="flex flex-col gap-gutter-sm">
          {history.map((item) => (
            <article
              key={item.id}
              className="w-full bg-surface-container-lowest border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-xs"
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-md text-on-surface tabular-nums">
                  {item.dateLabel}
                </span>
                <span
                  className={
                    item.status === 'resolved'
                      ? 'px-gutter-sm py-0.5 rounded-sm bg-success-container text-on-success-container font-body text-label-sm'
                      : 'px-gutter-sm py-0.5 rounded-sm bg-surface-container text-on-surface-variant font-body text-label-sm'
                  }
                >
                  {item.status === 'resolved' ? 'Resolved · सुरक्षित' : 'Cancelled'}
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface">{item.station}</p>
              <p className="font-body text-label-sm text-on-surface-variant tabular-nums">
                Duration: {item.durationLabel} · {item.contactsNotified} contacts notified
              </p>
            </article>
          ))}
        </div>
      </main>

      <EmergencyDock mode="pre-sos" />
    </MobileShell>
  );
}
