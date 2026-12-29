import React, { useState } from 'react';
import { useSos } from '../context/SosContext';

export function IncidentNoteCard() {
  const { incidentNote, sendIncidentNote } = useSos();
  const [draft, setDraft] = useState(incidentNote ?? '');
  const [listening, setListening] = useState(false);

  const handleMicToggle = () => {
    setListening((prev) => {
      const next = !prev;
      if (next && !draft.trim()) {
        setDraft('Need police help near Gate 2, main road.');
      }
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setListening(false);
    sendIncidentNote(draft);
  };

  return (
    <section
      aria-label="Add situation details"
      className="w-full bg-surface-container-lowest border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-sm"
    >
      <div className="flex items-center justify-between gap-gutter-sm">
        <h2 className="font-title text-title-md text-on-surface">
          Add details · <span lang="hi">विवरण जोड़ें</span>
        </h2>
        {incidentNote && (
          <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-sm bg-success-container text-on-success-container font-body text-body-md">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              check_circle
            </span>
            <span>Note sent</span>
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-sm">
        <div className="flex items-center gap-gutter-xs">
          <input
            type="text"
            aria-label="Situation note"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Briefly describe the situation."
            className="min-h-[48px] flex-1 min-w-0 px-gutter-sm rounded border border-outline-strong bg-surface-container-lowest font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
          />
          <button
            type="button"
            onClick={handleMicToggle}
            aria-pressed={listening}
            aria-label={listening ? 'Stop simulated voice note' : 'Simulate voice note'}
            className={`min-h-[48px] min-w-[48px] px-gutter-sm rounded border flex items-center justify-center gap-gutter-xs shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
              listening
                ? 'border-primary bg-primary-container text-on-primary-container'
                : 'border-outline-strong bg-surface-container-lowest text-primary hover:bg-surface-container-low'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {listening ? 'graphic_eq' : 'mic'}
            </span>
            {listening && <span className="font-body text-body-md">Listening…</span>}
          </button>
        </div>

        <button
          type="submit"
          className="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-primary text-on-primary font-headline text-label-lg flex items-center justify-center gap-gutter-xs hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          {incidentNote ? (
            <>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                check
              </span>
              <span>Note sent</span>
            </>
          ) : (
            <span>Send note</span>
          )}
        </button>
      </form>
    </section>
  );
}
