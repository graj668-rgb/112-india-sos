import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { EmergencyDock } from '../components/EmergencyDock';
import { MobileShell } from '../components/MobileShell';
import { QuickActions } from '../components/QuickActions';
import { SosButton } from '../components/SosButton';
import { StationCard } from '../components/StationCard';
import { useSos } from '../context/SosContext';

export function HomeScreen() {
  const navigate = useNavigate();
  const { unreadCount, logout } = useSos();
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
              <span className="font-headline text-body-md">Menu</span>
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
                <Link
                  to="/notifications"
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[48px] px-gutter-md flex items-center justify-between gap-gutter-sm text-on-surface hover:bg-surface-container-low"
                >
                  <div className="flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                      notifications
                    </span>
                    <span className="font-body text-body-md">Notifications</span>
                  </div>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-primary text-on-primary font-mono text-label-sm tabular-nums">
                      {unreadCount}
                    </span>
                  )}
                </Link>
                <Link
                  to="/about"
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[48px] px-gutter-md flex items-center gap-gutter-sm text-on-surface hover:bg-surface-container-low"
                >
                  <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                    info
                  </span>
                  <span className="font-body text-body-md">About us</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    logout();
                    navigate('/');
                  }}
                  className="min-h-[48px] px-gutter-md flex items-center gap-gutter-sm text-on-surface hover:bg-surface-container-low text-left"
                >
                  <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                    logout
                  </span>
                  <span className="font-body text-body-md">
                    Log out · <span lang="hi">लॉग आउट</span>
                  </span>
                </button>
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

          <QuickActions />
        </section>
      </main>

      <EmergencyDock mode="pre-sos" />
    </MobileShell>
  );
}
