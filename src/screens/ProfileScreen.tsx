import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { EmergencyDock } from '../components/EmergencyDock';
import { MobileShell } from '../components/MobileShell';
import { useSos } from '../context/SosContext';

export function ProfileScreen() {
  const navigate = useNavigate();
  const {
    userPhone,
    contacts,
    addEmergencyContact,
    logout,
    volunteerAssist,
    toggleVolunteerAssist,
    silentComm,
    toggleSilentComm,
  } = useSos();
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [phone, setPhone] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addEmergencyContact(name, relation, phone);
    setName('');
    setRelation('');
    setPhone('');
  };

  return (
    <MobileShell>
      <AppHeader
        backTo="/home"
        backLabel="Back to Home"
        title="Profile · प्रोफ़ाइल"
        subtitle="112 India"
      />

      <main className="flex-1 px-gutter-md py-gutter-md flex flex-col gap-gutter-md overflow-y-auto">
        <section className="w-full bg-surface-container-lowest border border-outline rounded-lg p-gutter-md flex items-center justify-between gap-gutter-sm">
          <div className="flex flex-col">
            <span className="font-body text-body-md text-on-surface-variant">Registered mobile</span>
            <span className="font-mono text-title-md text-on-surface tabular-nums">{userPhone}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="min-h-[48px] px-gutter-md rounded border border-outline-strong text-on-surface font-headline text-body-md hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            Log out
          </button>
        </section>

        <section className="flex flex-col gap-gutter-xs" aria-label="Saved emergency contacts">
          <h1 className="font-headline text-title-md text-on-surface">
            Emergency contacts · <span lang="hi">आपातकालीन संपर्क</span>
          </h1>
          <div className="border border-outline rounded-lg divide-y divide-outline bg-surface-container-lowest">
            {contacts.map((c) => (
              <div key={c.id} className="px-gutter-md py-gutter-sm flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-body text-body-lg text-on-surface font-medium">
                    {c.name} ({c.relation})
                  </span>
                  <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                    {c.maskedPhone}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-gutter-xs" aria-label="SOS settings">
          <h2 className="font-headline text-title-md text-on-surface">
            SOS settings · <span lang="hi">SOS सेटिंग</span>
          </h2>
          <div className="border border-outline rounded-lg divide-y divide-outline bg-surface-container-lowest">
            <div className="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
              <span id="volunteer-setting-label" className="font-body text-body-md text-on-surface">
                Request volunteer help with every SOS
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={volunteerAssist}
                aria-labelledby="volunteer-setting-label"
                onClick={toggleVolunteerAssist}
                className={`min-h-[48px] min-w-[56px] px-gutter-sm rounded border font-headline text-body-md shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                  volunteerAssist
                    ? 'border-primary bg-primary text-on-primary'
                    : 'border-outline-strong bg-surface-container-lowest text-on-surface'
                }`}
              >
                {volunteerAssist ? 'On' : 'Off'}
              </button>
            </div>
            <div className="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
              <span id="silent-setting-label" className="font-body text-body-md text-on-surface">
                Silent communication
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={silentComm}
                aria-labelledby="silent-setting-label"
                onClick={toggleSilentComm}
                className={`min-h-[48px] min-w-[56px] px-gutter-sm rounded border font-headline text-body-md shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                  silentComm
                    ? 'border-primary bg-primary text-on-primary'
                    : 'border-outline-strong bg-surface-container-lowest text-on-surface'
                }`}
              >
                {silentComm ? 'On' : 'Off'}
              </button>
            </div>
          </div>
        </section>

        <form
          onSubmit={handleAdd}
          className="w-full bg-surface-container-lowest border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-sm"
          aria-label="Add emergency contact"
        >
          <h2 className="font-title text-title-md text-on-surface">Add emergency contact</h2>
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="contact-name" className="font-headline text-body-md text-on-surface">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Amit"
              className="min-h-[48px] px-gutter-md rounded border border-outline-strong bg-surface-container-lowest text-body-md focus:border-primary focus:ring-primary"
            />
          </div>
          <div className="grid grid-cols-2 gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="contact-relation" className="font-headline text-body-md text-on-surface">
                Relation
              </label>
              <input
                id="contact-relation"
                type="text"
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                placeholder="Brother"
                className="min-h-[48px] px-gutter-sm rounded border border-outline-strong bg-surface-container-lowest text-body-md focus:border-primary focus:ring-primary"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="contact-phone" className="font-headline text-body-md text-on-surface">
                Phone
              </label>
              <input
                id="contact-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98110 00112"
                className="min-h-[48px] px-gutter-sm rounded border border-outline-strong bg-surface-container-lowest font-mono text-body-md focus:border-primary focus:ring-primary"
              />
            </div>
          </div>
          <button
            type="submit"
            className="min-h-[48px] w-full rounded bg-primary text-on-primary font-headline text-label-lg hover:opacity-95"
          >
            Save contact
          </button>
        </form>
      </main>

      <EmergencyDock mode="pre-sos" />
    </MobileShell>
  );
}
