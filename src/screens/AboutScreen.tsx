import { AppHeader } from '../components/AppHeader';
import { EmergencyDock } from '../components/EmergencyDock';
import { MobileShell } from '../components/MobileShell';
import { useSos } from '../context/SosContext';

export function AboutScreen() {
  const { userAuth } = useSos();
  const backTo = userAuth === 'logged-in' ? '/home' : '/';

  return (
    <MobileShell>
      <AppHeader
        backTo={backTo}
        backLabel="Back to Home"
        title="About us · हमारे बारे में"
        subtitle="112 India"
        heading
      />

      <main className="flex-1 px-gutter-md py-gutter-md flex flex-col gap-gutter-md overflow-y-auto">
        <section className="w-full bg-surface-container-lowest border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-title-md text-on-surface">
            Emergency Response Support System (112)
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            112 India is a single emergency helpline connecting citizens to Police, Fire, Medical,
            and specialized response teams across India.
          </p>
        </section>

        <section className="w-full bg-surface-container-lowest border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-title-md text-on-surface">How SOS works</h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Tapping 112 SOS immediately shares your location with the nearest control room, notifies
            saved emergency contacts, and supports silent communication when you cannot speak.
          </p>
        </section>
      </main>

      <EmergencyDock mode="pre-sos" />
    </MobileShell>
  );
}
