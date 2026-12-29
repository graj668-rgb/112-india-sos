import { Link } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { EmergencyDock } from '../components/EmergencyDock';
import { MobileShell } from '../components/MobileShell';
import { useSos } from '../context/SosContext';

export function TrackMeScreen() {
  const { userAuth, trackMeActive, startTrackMe, stopTrackMe, station } = useSos();
  const backTo = userAuth === 'logged-in' ? '/home' : '/';

  return (
    <MobileShell>
      <AppHeader
        backTo={backTo}
        backLabel="Back to Home"
        title="TrackMe"
        subtitle="लाइव लोकेशन साझा करें"
        heading
      />

      <main className="flex-1 px-gutter-md py-gutter-md flex flex-col justify-start gap-gutter-md overflow-y-auto">
        {userAuth === 'guest' && (
          <Link
            to="/login"
            className="min-h-[48px] w-full bg-primary-container text-on-primary-container border border-primary rounded-lg px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <div className="flex items-center gap-gutter-sm min-w-0">
              <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                info
              </span>
              <span className="font-body text-body-md">
                Log in to choose who can see your location
              </span>
            </div>
            <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
              chevron_right
            </span>
          </Link>
        )}

        <section
          role="status"
          aria-live="polite"
          className={`w-full bg-surface-container-lowest border rounded-lg p-gutter-md flex flex-col gap-gutter-sm ${
            trackMeActive ? 'border-success' : 'border-outline'
          }`}
        >
          <div className="flex items-center gap-gutter-sm">
            <div
              className={`w-11 h-11 shrink-0 rounded-full border flex items-center justify-center ${
                trackMeActive
                  ? 'bg-success-container text-on-success-container border-success'
                  : 'bg-surface-container text-on-surface-variant border-outline'
              }`}
            >
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                {trackMeActive ? 'share_location' : 'location_off'}
              </span>
            </div>
            <div className="flex flex-col">
              <h2 className="font-headline text-headline-md text-on-surface">
                {trackMeActive ? 'TrackMe is on' : 'TrackMe is off'}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {station.address} · ±{station.accuracyMeters} m
              </p>
            </div>
          </div>

          <p className="font-body text-body-md text-on-surface-variant">
            Your emergency contacts can see your live location while this is on
          </p>

          <button
            type="button"
            onClick={trackMeActive ? stopTrackMe : startTrackMe}
            className="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-primary text-on-primary font-headline text-label-lg flex items-center justify-center gap-gutter-sm hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {trackMeActive ? 'stop_circle' : 'play_arrow'}
            </span>
            <span>{trackMeActive ? 'Stop sharing' : 'Start sharing'}</span>
          </button>
        </section>
      </main>

      <EmergencyDock mode="pre-sos" />
    </MobileShell>
  );
}
