import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppHeader } from '../components/AppHeader';
import { EmergencyDock } from '../components/EmergencyDock';
import { MobileShell } from '../components/MobileShell';
import { useSos } from '../context/SosContext';

export function LoginOtpScreen() {
  const navigate = useNavigate();
  const { loginWithOtp, userPhone } = useSos();
  const [phone, setPhone] = useState(userPhone);
  const [otp, setOtp] = useState('482910');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedOtp = otp.replace(/\D/g, '');
    if (cleanedOtp.length !== 6) {
      setErrorMsg('Enter a valid 6-digit OTP or skip login to use 112 SOS immediately.');
      return;
    }
    setErrorMsg(null);
    loginWithOtp(phone);
    navigate('/home');
  };

  const toggleSimulatedError = () => {
    setErrorMsg((prev) =>
      prev ? null : 'Retry below or skip login to use 112 SOS immediately.'
    );
  };

  return (
    <MobileShell>
      <AppHeader backTo="/" backLabel="Back to Splash" title="Log in · लॉग इन" subtitle="112 India" />

      <main className="flex-1 px-gutter-md py-gutter-md flex flex-col justify-start gap-gutter-md">
        <section className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-on-surface text-balance">
            Sign in with OTP
          </h1>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Enter your mobile number to save emergency contacts. You can always trigger SOS without
            logging in.
          </p>
        </section>

        <form
          onSubmit={handleVerify}
          noValidate
          className="w-full bg-surface-container-lowest border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-sm"
          aria-label="OTP Verification"
        >
          <div className="flex flex-col gap-gutter-xs">
            <label htmlFor="phone-input" className="font-headline text-body-md text-on-surface">
              Mobile number · <span lang="hi">मोबाइल नंबर</span>
            </label>
            <input
              id="phone-input"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="min-h-[48px] w-full px-gutter-md rounded border border-outline-strong bg-surface-container-lowest font-mono text-mono-md text-on-surface tabular-nums focus:border-primary focus:ring-primary"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm">
              <label htmlFor="otp-input" className="font-headline text-body-md text-on-surface">
                6-digit OTP · <span lang="hi">ओटीपी</span>
              </label>
              <button
                type="button"
                onClick={toggleSimulatedError}
                className="min-h-[48px] px-gutter-sm inline-flex items-center font-body text-body-md text-primary underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                Test OTP error
              </button>
            </div>
            <input
              id="otp-input"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={otp}
              aria-invalid={Boolean(errorMsg)}
              aria-describedby={errorMsg ? 'otp-error-banner' : undefined}
              onChange={(e) => {
                setOtp(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              className="min-h-[48px] w-full px-gutter-md rounded border border-outline-strong bg-surface-container-lowest font-mono text-mono-md text-on-surface tracking-widest tabular-nums focus:border-primary focus:ring-primary"
            />
          </div>

          {errorMsg && (
            <div
              id="otp-error-banner"
              role="alert"
              className="w-full bg-error-container text-on-error-container border border-error rounded-lg p-gutter-sm flex items-start gap-gutter-sm"
            >
              <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                error
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <p className="font-headline text-body-md">
                  OTP could not be verified ·{' '}
                  <span lang="hi">ओटीपी सत्यापित नहीं हो सका</span>
                </p>
                <p className="font-body text-body-md text-pretty">{errorMsg}</p>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <button
              type="submit"
              className="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-primary text-on-primary flex items-center justify-center gap-gutter-sm hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <span className="font-headline text-label-lg">
                Verify &amp; continue · <span lang="hi">सत्यापित करें</span>
              </span>
            </button>

            <Link
              to="/"
              className="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded border border-primary bg-surface-container-lowest text-primary flex items-center justify-center gap-gutter-sm hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <span className="font-headline text-label-lg">
                Skip &amp; use SOS · <span lang="hi">बिना लॉग इन SOS</span>
              </span>
            </Link>
          </div>
        </form>
      </main>

      <EmergencyDock mode="pre-sos" />
    </MobileShell>
  );
}
