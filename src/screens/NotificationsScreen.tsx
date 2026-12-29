import { useEffect } from 'react';
import { AppHeader } from '../components/AppHeader';
import { EmergencyDock } from '../components/EmergencyDock';
import { MobileShell } from '../components/MobileShell';
import { useSos } from '../context/SosContext';

export function NotificationsScreen() {
  const { userAuth, notifications, markNotificationsRead } = useSos();
  const backTo = userAuth === 'logged-in' ? '/home' : '/';

  useEffect(() => {
    markNotificationsRead();
  }, [markNotificationsRead]);

  return (
    <MobileShell>
      <AppHeader
        backTo={backTo}
        backLabel="Back to Home"
        title="Notifications · सूचनाएं"
        subtitle="112 India"
        heading
      />

      <main className="flex-1 px-gutter-md py-gutter-md flex flex-col gap-gutter-sm overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="w-full bg-surface-container-lowest border border-outline rounded-lg p-gutter-md flex items-center gap-gutter-sm text-on-surface-variant">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              notifications_none
            </span>
            <p className="font-body text-body-md">No notifications yet.</p>
          </div>
        ) : (
          <ul className="flex flex-col gap-gutter-sm" aria-label="Notifications list">
            {notifications.map((n) => (
              <li
                key={n.id}
                className="w-full bg-surface-container-lowest border border-outline rounded-lg p-gutter-md flex items-start justify-between gap-gutter-sm"
              >
                <div className="flex items-start gap-gutter-sm min-w-0">
                  <span
                    className="material-symbols-outlined text-title-md text-primary shrink-0"
                    aria-hidden="true"
                  >
                    notifications
                  </span>
                  <div className="flex flex-col gap-gutter-xs min-w-0">
                    <p className="font-body text-body-md text-on-surface">{n.title}</p>
                    {n.titleHi && (
                      <p lang="hi" className="font-body text-label-sm text-on-surface-variant">
                        {n.titleHi}
                      </p>
                    )}
                  </div>
                </div>
                <span className="font-mono text-label-sm text-on-surface-variant tabular-nums shrink-0">
                  {n.time}
                </span>
              </li>
            ))}
          </ul>
        )}
      </main>

      <EmergencyDock mode="pre-sos" />
    </MobileShell>
  );
}
