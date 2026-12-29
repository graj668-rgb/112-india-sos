import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MobileShell } from '../components/MobileShell';
import { useSos } from '../context/SosContext';

export function MoreDetailsScreen() {
  const { station, alertStartTime, contacts, retryContact, triggerCallFeedback } = useSos();
  const [lang, setLang] = useState<'en' | 'hi'>('en');

  return (
    <MobileShell className="!bg-on-surface/80 justify-end overflow-hidden max-h-[844px] h-screen">
      {/* Dimmed Backdrop Top Bar */}
      <Link
        to="/received"
        className="px-gutter-md pt-gutter-md pb-gutter-sm flex items-center justify-between gap-gutter-sm text-on-primary/90 hover:text-on-primary shrink-0"
        aria-label="Dismiss sheet and return to Alert received"
      >
        <div className="flex items-center gap-gutter-xs">
          <span className="material-symbols-outlined text-title-md text-success-container" aria-hidden="true">
            check_circle
          </span>
          <span className="font-body text-body-md">
            Alert received · {station.name} · {alertStartTime ?? '08:41'}
          </span>
        </div>
        <span className="material-symbols-outlined text-title-md text-on-primary/70" aria-hidden="true">
          expand_more
        </span>
      </Link>

      {/* UX4G Bottom Sheet */}
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        className="w-full flex-1 min-h-0 bg-surface-container-lowest border-t border-outline rounded-t-xl flex flex-col shadow-lg"
      >
        <div className="pt-gutter-sm pb-gutter-xs flex justify-center shrink-0" aria-hidden="true">
          <div className="w-10 h-1 rounded-full bg-outline" />
        </div>

        <header className="px-gutter-md pb-gutter-sm border-b border-outline flex items-center justify-between gap-gutter-sm shrink-0">
          <h1 id="sheet-title" className="font-headline text-headline-md text-on-surface">
            More details · <span lang="hi">अधिक जानकारी</span>
          </h1>
          <Link
            to="/received"
            aria-label="Close details"
            className="min-h-[48px] min-w-[48px] rounded bg-surface-container-lowest text-on-surface border border-outline flex items-center justify-center hover:bg-surface-container-low shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </Link>
        </header>

        <div className="flex-1 overflow-y-auto px-gutter-md py-gutter-sm flex flex-col gap-gutter-sm">
          {/* Tell the officer */}
          <section className="flex flex-col gap-gutter-xs" aria-label="Tell the officer">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-title text-title-md text-on-surface">Tell the officer</h2>
              <div role="group" aria-label="Script language" className="flex items-center gap-gutter-xs shrink-0">
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                  className={
                    lang === 'en'
                      ? 'min-h-[48px] px-gutter-md rounded bg-primary text-on-primary font-headline text-label-sm'
                      : 'min-h-[48px] px-gutter-md rounded border border-outline bg-surface-container-lowest text-on-surface font-headline text-label-sm'
                  }
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLang('hi')}
                  aria-pressed={lang === 'hi'}
                  className={
                    lang === 'hi'
                      ? 'min-h-[48px] px-gutter-md rounded bg-primary text-on-primary font-headline text-label-sm'
                      : 'min-h-[48px] px-gutter-md rounded border border-outline bg-surface-container-lowest text-on-surface font-headline text-label-sm'
                  }
                >
                  <span lang="hi">हिन्दी</span>
                </button>
              </div>
            </div>

            <div className="bg-surface-container-low border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
              {lang === 'en' ? (
                <p className="font-body text-[18px] leading-7 text-on-surface text-pretty">
                  I need help at {station.address}, near {station.name}. My 112 alert is active.
                </p>
              ) : (
                <p lang="hi" className="font-body text-[18px] leading-7 text-on-surface text-pretty">
                  मुझे {station.address}, {station.name} के पास मदद की ज़रूरत है। मेरा 112 अलर्ट सक्रिय है।
                </p>
              )}
              <p className="font-body text-body-md text-on-surface-variant">
                Can&apos;t speak? Show this screen.
              </p>
            </div>
          </section>

          {/* Compact Station Row */}
          <article className="w-full bg-surface-container-lowest border border-outline rounded-lg px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
            <div className="flex flex-col min-w-0">
              <p className="font-title text-title-md text-on-surface">{station.name}</p>
              <p className="font-body text-body-md text-on-surface-variant">{station.borderWarning}</p>
            </div>
            <a
              href={`tel:${station.phone}`}
              onClick={() => triggerCallFeedback(station.phone, `Calling ${station.name}`)}
              className="min-h-[48px] px-gutter-md rounded border border-primary bg-surface-container-lowest text-primary flex items-center justify-center gap-gutter-xs shrink-0 hover:bg-primary-container/40"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                call
              </span>
              <span className="font-headline text-label-sm whitespace-nowrap">Call station</span>
            </a>
          </article>

          {/* Emergency Contacts */}
          <section className="flex flex-col gap-gutter-xs" aria-label="Emergency contacts">
            <h2 className="font-title text-title-md text-on-surface">Emergency contacts</h2>
            <div className="border border-outline rounded-lg divide-y divide-outline bg-surface-container-lowest">
              {contacts.map((contact) => (
                <div
                  key={contact.id}
                  className="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm"
                >
                  <div className="flex flex-col min-w-0">
                    <span className="font-body text-body-lg text-on-surface font-medium">
                      {contact.name} ({contact.relation})
                    </span>
                    <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                      {contact.maskedPhone}
                    </span>
                  </div>

                  {contact.status === 'notified' && (
                    <span className="px-gutter-sm py-gutter-xs rounded-sm bg-success-container text-on-success-container font-body text-label-sm whitespace-nowrap shrink-0">
                      Notified {contact.notifiedAt ?? '08:41'}
                    </span>
                  )}

                  {contact.status === 'sending' && (
                    <span className="px-gutter-sm py-gutter-xs rounded-sm bg-surface-container text-on-surface-variant font-body text-label-sm whitespace-nowrap shrink-0">
                      Sending…
                    </span>
                  )}

                  {contact.status === 'not-delivered' && (
                    <div className="flex items-center gap-gutter-xs shrink-0">
                      <span className="px-gutter-sm py-gutter-xs rounded-sm bg-warning-container text-on-warning-container font-body text-label-sm whitespace-nowrap shrink-0">
                        Not delivered
                      </span>
                      <button
                        type="button"
                        onClick={() => retryContact(contact.id)}
                        className="min-h-[48px] px-gutter-md rounded border border-primary bg-surface-container-lowest text-primary font-headline text-label-sm whitespace-nowrap shrink-0 hover:bg-primary-container/40"
                      >
                        Retry
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        <footer className="px-gutter-md py-gutter-sm border-t border-outline bg-surface-container-lowest shrink-0">
          <a
            href="tel:112"
            onClick={() => triggerCallFeedback('112', 'Call 112 (makes sound)')}
            className="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-error text-on-error flex items-center justify-center gap-gutter-sm hover:opacity-95"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              call
            </span>
            <span className="font-headline text-label-lg">
              Call 112 · <span lang="hi">112 पर कॉल करें</span>
            </span>
          </a>
        </footer>
      </section>
    </MobileShell>
  );
}
