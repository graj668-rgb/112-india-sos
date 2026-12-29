import React, { useState } from 'react';
import { AppHeader } from '../components/AppHeader';
import { EmergencyDock } from '../components/EmergencyDock';
import { MobileShell } from '../components/MobileShell';
import { useSos } from '../context/SosContext';

interface ChatMessage {
  id: string;
  sender: 'control' | 'user';
  text: string;
  time: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'control',
    text: '112 Control Room: You can message us silently here if you cannot speak.',
    time: '08:40',
  },
  {
    id: 'msg-2',
    sender: 'control',
    text: 'Your nearest station is PS Kondli, Delhi Police.',
    time: '08:40',
  },
];

export function ChatScreen() {
  const { userAuth } = useSos();
  const backTo = userAuth === 'logged-in' ? '/home' : '/';
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = useState('');
  const [listening, setListening] = useState(false);

  const handleMicToggle = () => {
    setListening((prev) => {
      const next = !prev;
      if (next && !draft.trim()) {
        setDraft('I am near Gate 2, please send help silently.');
      }
      return next;
    });
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setListening(false);
    const now = new Date().toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    setMessages((prev) => [
      ...prev,
      { id: `msg-${Date.now()}`, sender: 'user', text: trimmed, time: now },
    ]);
    setDraft('');
  };

  return (
    <MobileShell>
      <AppHeader
        backTo={backTo}
        backLabel="Back to Home"
        title="Chat us · चैट करें"
        subtitle="112 Control Room"
        heading
      />

      <main className="flex-1 px-gutter-md py-gutter-sm flex flex-col justify-between gap-gutter-sm overflow-y-auto">
        <div className="flex flex-col gap-gutter-sm" aria-label="Chat messages">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`max-w-[85%] rounded-lg px-gutter-md py-gutter-sm border flex flex-col gap-gutter-xs ${
                m.sender === 'user'
                  ? 'self-end bg-primary-container text-on-primary-container border-primary'
                  : 'self-start bg-surface-container-lowest text-on-surface border-outline'
              }`}
            >
              <p className="font-body text-body-md">{m.text}</p>
              <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
                {m.time}
              </span>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleSend}
          className="pt-gutter-sm border-t border-outline flex items-center gap-gutter-xs shrink-0"
          aria-label="Send message to 112 control room"
        >
          <input
            type="text"
            aria-label="Message"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Message 112 control room…"
            className="min-h-[48px] flex-1 min-w-0 px-gutter-sm rounded border border-outline-strong bg-surface-container-lowest font-body text-body-md text-on-surface focus:border-primary focus:ring-primary"
          />
          <button
            type="button"
            onClick={handleMicToggle}
            aria-pressed={listening}
            aria-label={listening ? 'Stop simulated voice input' : 'Simulate voice input'}
            className={`min-h-[48px] min-w-[48px] px-gutter-sm rounded border flex items-center justify-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
              listening
                ? 'border-primary bg-primary-container text-on-primary-container'
                : 'border-outline-strong bg-surface-container-lowest text-primary hover:bg-surface-container-low'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {listening ? 'graphic_eq' : 'mic'}
            </span>
          </button>
          <button
            type="submit"
            aria-label="Send message"
            className="min-h-[48px] px-gutter-md rounded bg-primary text-on-primary font-headline text-body-md shrink-0 hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            Send
          </button>
        </form>
      </main>

      <EmergencyDock mode="pre-sos" />
    </MobileShell>
  );
}
