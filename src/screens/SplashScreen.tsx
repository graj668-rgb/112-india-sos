import { Link } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { EmergencyDock } from '../components/EmergencyDock';
import { MobileShell } from '../components/MobileShell';
import { QuickActions } from '../components/QuickActions';
import { SosButton } from '../components/SosButton';
import { StationCard } from '../components/StationCard';

export function SplashScreen() {
  return (
    <MobileShell>
      <AppHeader
        rightSlot={
          <Link
            to="/login"
            className="min-h-[48px] px-gutter-md rounded bg-primary text-on-primary flex items-center justify-center gap-gutter-xs font-headline text-body-md hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              login
            </span>
            <span>
              Log in · <span lang="hi">लॉग इन</span>
            </span>
          </Link>
        }
      />

      <main className="relative z-10 flex-1 px-gutter-md py-gutter-sm flex flex-col items-center justify-between gap-gutter-sm">
        <section
          className="w-full flex-1 flex flex-col items-center justify-center py-gutter-xs"
          aria-label="Emergency SOS Trigger"
        >
          <SosButton />
        </section>

        <section className="w-full flex flex-col gap-gutter-sm" aria-label="Station Details">
          <StationCard showAdjustPin />
          <QuickActions />
        </section>
      </main>

      <EmergencyDock mode="pre-sos" />
    </MobileShell>
  );
}
