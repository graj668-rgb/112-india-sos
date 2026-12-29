import { AppHeader } from '../components/AppHeader';
import { EmergencyDock } from '../components/EmergencyDock';
import { MobileShell } from '../components/MobileShell';
import { useSos } from '../context/SosContext';
import { EMERGENCY_SERVICES } from '../data/mockData';

export function OtherServicesScreen() {
  const { userAuth, triggerCallFeedback } = useSos();
  const backTo = userAuth === 'logged-in' ? '/home' : '/';

  return (
    <MobileShell>
      <AppHeader
        backTo={backTo}
        backLabel="Back to Home"
        title="Other services"
        subtitle="अन्य आपातकालीन सेवाएं"
        heading
      />

      <main className="flex-1 px-gutter-md py-gutter-sm flex flex-col justify-start gap-gutter-sm">
        <p className="font-body text-body-md text-on-surface-variant">
          Tap a service to call directly · <span lang="hi">सीधे कॉल करने के लिए चुनें</span>
        </p>

        <section className="grid grid-cols-2 gap-gutter-sm" aria-label="8 Emergency Service Categories">
          {EMERGENCY_SERVICES.map((svc) => (
            <a
              key={svc.id}
              href={`tel:${svc.number === '—' ? '112' : svc.number}`}
              onClick={() =>
                triggerCallFeedback(
                  svc.number === '—' ? '112' : svc.number,
                  `Calling ${svc.name} (${svc.number})`
                )
              }
              className="min-h-[96px] bg-surface-container-lowest border border-outline rounded-lg p-gutter-sm flex flex-col justify-between gap-gutter-xs hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <div className="flex items-center justify-between gap-gutter-xs">
                <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
                  {svc.icon}
                </span>
                <span className="font-mono text-mono-md text-primary tabular-nums">{svc.number}</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-title-md text-on-surface">{svc.name}</span>
                <span lang="hi" className="font-body text-label-sm text-on-surface-variant">
                  {svc.nameHi}
                </span>
              </div>
            </a>
          ))}
        </section>
      </main>

      <EmergencyDock mode="pre-sos" />
    </MobileShell>
  );
}
