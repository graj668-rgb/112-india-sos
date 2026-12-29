import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { EmergencyDock } from '../components/EmergencyDock';
import { MobileShell } from '../components/MobileShell';
import { SosButton } from '../components/SosButton';
import { StationCard } from '../components/StationCard';

export function HomeScreen() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <MobileShell>
      <AppHeader
        rightSlot={
          <div className="relative">
            <button
              id="menu-btn"
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="user-menu"
              aria-label="Profile and history menu"
              className="min-h-[48px] px-gutter-sm rounded border border-outline bg-surface-container-lowest text-primary flex items-center gap-gutter-xs hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                menu
              </span>
              <span className="font-headline text-label-sm">Menu</span>
            </button>

            {menuOpen && (
              <nav
                id="user-menu"
                aria-label="Account menu"
                className="absolute right-0 mt-gutter-xs w-52 bg-surface-container-lowest border border-outline rounded-lg py-gutter-xs z-20 flex flex-col shadow-md"
              >
                <Link
                  to="/profile"
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[48px] px-gutter-md flex items-center gap-gutter-sm text-on-surface hover:bg-surface-container-low"
                >
                  <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                    person
                  </span>
                  <span className="font-body text-body-md">
                    Profile · <span lang="hi">प्रोफ़ाइल</span>
                  </span>
                </Link>
                <Link
                  to="/history"
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[48px] px-gutter-md flex items-center gap-gutter-sm text-on-surface hover:bg-surface-container-low"
                >
                  <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                    history
                  </span>
                  <span className="font-body text-body-md">
                    SOS History · <span lang="hi">इतिहास</span>
                  </span>
                </Link>
              </nav>
            )}
          </div>
        }
      />

      <main className="flex-1 px-gutter-md py-gutter-sm flex flex-col items-center justify-between gap-gutter-sm">
        <section
          className="w-full flex-1 flex flex-col items-center justify-center py-gutter-xs"
          aria-label="Emergency SOS Trigger"
        >
          <SosButton />
        </section>

        <section className="w-full flex flex-col gap-gutter-sm" aria-label="Station and Services">
          <StationCard showAdjustPin />

          <Link
            to="/services"
            className="w-full min-h-[48px] bg-surface-container-lowest border border-outline rounded-lg px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                emergency
              </span>
              <span className="font-headline text-label-lg text-primary">
                Other services · <span lang="hi">अन्य सेवाएं</span>
              </span>
            </div>
            <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
              chevron_right
            </span>
          </Link>
        </section>
      </main>

      <EmergencyDock mode="pre-sos" />
    </MobileShell>
  );
}
