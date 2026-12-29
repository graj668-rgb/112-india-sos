import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MobileShell } from '../components/MobileShell';
import { useSos } from '../context/SosContext';
import { LANDMARK_PINS } from '../data/mockData';

export function LocationPinScreen() {
  const navigate = useNavigate();
  const { userAuth, station, location, confirmLocationPin, triggerCallFeedback } = useSos();
  const backTo = userAuth === 'logged-in' ? '/home' : '/';

  const [zoom, setZoom] = useState(1);
  const [pinLeft, setPinLeft] = useState(location.pinLeftPct);
  const [pinTop, setPinTop] = useState(location.pinTopPct);
  const [draftAddress, setDraftAddress] = useState(
    location.address === station.address
      ? 'Block B, Thapar Gate Rd, near Bikaner Sweets'
      : location.address
  );
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string>('bikaner');

  const handleZoom = (delta: number) => {
    setZoom((prev) => Number(Math.min(1.6, Math.max(0.8, prev + delta)).toFixed(1)));
  };

  const handleSnapPin = (leftPct: number, topPct: number, address: string, landmarkId = '') => {
    setPinLeft(leftPct);
    setPinTop(topPct);
    setDraftAddress(address);
    setSelectedLandmarkId(landmarkId);
  };

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.max(8, Math.min(92, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
    const yPct = Math.max(12, Math.min(88, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
    handleSnapPin(xPct, yPct, 'Custom pin · Block B, Thapar Gate Rd', '');
  };

  const handleConfirm = () => {
    confirmLocationPin(pinLeft, pinTop, draftAddress);
    navigate(backTo);
  };

  return (
    <MobileShell className="!bg-on-surface/80 justify-end overflow-hidden max-h-[844px] h-screen">
      {/* Dimmed Home Backdrop Top Bar */}
      <Link
        to={backTo}
        className="px-gutter-md pt-gutter-md pb-gutter-sm flex items-center justify-between gap-gutter-sm text-on-primary/90 hover:text-on-primary shrink-0"
        aria-label="Dismiss map pop-up and return to Home"
      >
        <div className="flex items-center gap-gutter-xs">
          <span className="material-symbols-outlined text-title-md text-warning-container" aria-hidden="true">
            location_searching
          </span>
          <span className="font-body text-body-md">
            {station.name} · GPS ±{location.accuracyMeters} m
          </span>
        </div>
        <span className="material-symbols-outlined text-title-md text-on-primary/70" aria-hidden="true">
          expand_more
        </span>
      </Link>

      {/* UX4G Bottom Sheet: Move Pin Map Pop-up */}
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="map-sheet-title"
        className="w-full flex-1 min-h-0 bg-surface-container-lowest border-t border-outline rounded-t-xl flex flex-col shadow-lg"
      >
        <div className="pt-gutter-sm pb-gutter-xs flex justify-center shrink-0" aria-hidden="true">
          <div className="w-10 h-1 rounded-full bg-outline" />
        </div>

        <header className="px-gutter-md pb-gutter-sm border-b border-outline flex items-center justify-between gap-gutter-sm shrink-0">
          <h1 id="map-sheet-title" className="font-headline text-headline-md text-on-surface">
            Confirm location · <span lang="hi">स्थान चुनें</span>
          </h1>
          <Link
            to={backTo}
            aria-label="Close map"
            className="min-h-[48px] min-w-[48px] rounded bg-surface-container-lowest text-on-surface border border-outline flex items-center justify-center hover:bg-surface-container-low shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </Link>
        </header>

        <div className="flex-1 overflow-y-auto px-gutter-md py-gutter-sm flex flex-col gap-gutter-sm">
          {location.status === 'approximate' ? (
            <div
              role="status"
              className="w-full bg-warning-container text-on-warning-container border border-warning rounded-lg px-gutter-sm py-gutter-xs flex items-center gap-gutter-sm"
            >
              <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                warning
              </span>
              <p className="font-body text-body-md text-pretty">
                Location approximate (±{location.accuracyMeters} m). Tap map or a landmark to move your pin.
              </p>
            </div>
          ) : (
            <div
              role="status"
              className="w-full bg-surface-container-low text-on-surface border border-outline rounded-lg px-gutter-sm py-gutter-xs flex items-center gap-gutter-sm"
            >
              <span className="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">
                my_location
              </span>
              <p className="font-body text-body-md text-pretty">
                GPS accurate (±{location.accuracyMeters} m). Tap a landmark to move your pin.
              </p>
            </div>
          )}

          {/* Interactive Map Canvas */}
          <div
            id="map-viewport"
            onClick={handleMapClick}
            className="relative w-full h-[220px] rounded-lg border border-outline bg-surface-container-low overflow-hidden cursor-crosshair select-none shrink-0"
            aria-label="Interactive area map around Block B, Thapar Gate Rd"
          >
            <svg
              viewBox="0 0 360 220"
              className="w-full h-full transition-transform duration-state-change ease-state-change"
              style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
            >
              <rect x="0" y="0" width="360" height="220" fill="#F5F5F5" />
              <rect x="18" y="18" width="96" height="68" rx="6" fill="#EAEAEA" />
              <rect x="134" y="18" width="112" height="68" rx="6" fill="#EAEAEA" />
              <rect x="266" y="18" width="76" height="68" rx="6" fill="#EAEAEA" />
              <rect x="18" y="106" width="96" height="92" rx="6" fill="#EAEAEA" />
              <rect x="134" y="106" width="112" height="92" rx="6" fill="#DCEFD9" />
              <rect x="266" y="106" width="76" height="92" rx="6" fill="#EAEAEA" />

              <line x1="0" y1="96" x2="360" y2="96" stroke="#FFFFFF" strokeWidth="10" />
              <line x1="124" y1="0" x2="124" y2="220" stroke="#FFFFFF" strokeWidth="10" />
              <line x1="256" y1="0" x2="256" y2="220" stroke="#FFFFFF" strokeWidth="8" />

              <line
                x1="322"
                y1="0"
                x2="322"
                y2="220"
                stroke="#AD4E00"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              <text
                x="316"
                y="16"
                textAnchor="end"
                fill="#AD4E00"
                fontFamily="Noto Sans, sans-serif"
                fontSize="9"
                fontWeight="600"
              >
                Delhi–UP Border
              </text>

              <text
                x="56"
                y="116"
                textAnchor="middle"
                fill="#525252"
                fontFamily="Noto Sans, sans-serif"
                fontSize="9"
                fontWeight="600"
              >
                Thapar Gate Rd
              </text>
              <circle cx="155" cy="140" r="4" fill="#4A2BC2" />
              <text
                x="163"
                y="152"
                fill="#171717"
                fontFamily="Noto Sans, sans-serif"
                fontSize="10"
                fontWeight="600"
              >
                Bikaner Sweets
              </text>
              <circle cx="124" cy="96" r="5" fill="#525252" />
              <text
                x="114"
                y="78"
                textAnchor="end"
                fill="#171717"
                fontFamily="Noto Sans, sans-serif"
                fontSize="10"
                fontWeight="600"
              >
                Thakur Chowk
              </text>
              <circle cx="62" cy="46" r="4" fill="#00522C" />
              <text
                x="62"
                y="36"
                textAnchor="middle"
                fill="#00522C"
                fontFamily="Noto Sans, sans-serif"
                fontSize="10"
                fontWeight="700"
              >
                PS Kondli
              </text>
            </svg>

            {/* Movable Pin */}
            <div
              className="absolute pointer-events-none flex items-center justify-center"
              style={{ left: `${pinLeft}%`, top: `${pinTop}%`, transform: 'translate(-50%, -80%)' }}
            >
              <div className="w-16 h-16 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shadow">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    location_on
                  </span>
                </div>
              </div>
            </div>

            {/* Zoom Controls */}
            <div className="absolute right-2 bottom-2 flex flex-col gap-1" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => handleZoom(0.2)}
                aria-label="Zoom in"
                className="min-h-[48px] min-w-[48px] rounded border border-outline bg-surface-container-lowest text-on-surface flex items-center justify-center hover:bg-surface-container-low shadow-sm"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  add
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleZoom(-0.2)}
                aria-label="Zoom out"
                className="min-h-[48px] min-w-[48px] rounded border border-outline bg-surface-container-lowest text-on-surface flex items-center justify-center hover:bg-surface-container-low shadow-sm"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  remove
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleSnapPin(50, 54, 'Block B, Thapar Gate Rd, near Bikaner Sweets', 'bikaner');
              }}
              aria-label="Recenter to GPS"
              className="absolute left-2 bottom-2 min-h-[48px] px-gutter-sm rounded border border-outline bg-surface-container-lowest text-primary flex items-center gap-gutter-xs hover:bg-surface-container-low shadow-sm"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                my_location
              </span>
              <span className="font-headline text-body-md">GPS</span>
            </button>
          </div>

          {/* Landmark Snap Chips */}
          <div className="flex flex-wrap items-center gap-gutter-xs" role="group" aria-label="Nearby landmarks">
            {LANDMARK_PINS.map((lm) => {
              const active = selectedLandmarkId === lm.id;
              return (
                <button
                  key={lm.id}
                  type="button"
                  onClick={() => handleSnapPin(lm.leftPct, lm.topPct, lm.address, lm.id)}
                  className={
                    active
                      ? 'min-h-[48px] px-gutter-sm rounded border border-primary bg-primary-container text-on-primary-container font-headline text-body-md'
                      : 'min-h-[48px] px-gutter-sm rounded border border-outline bg-surface-container-lowest text-on-surface font-headline text-body-md hover:bg-surface-container-low'
                  }
                >
                  {lm.label}
                </button>
              );
            })}
          </div>

          {/* Selected Address Readout */}
          <div className="w-full bg-surface-container-low border border-outline rounded-lg px-gutter-md py-gutter-sm flex flex-col gap-gutter-xs">
            <span className="font-body text-body-md text-on-surface-variant">
              Pinned area · <span lang="hi">चुना गया स्थान</span>
            </span>
            <p className="font-title text-title-md text-on-surface">{draftAddress}</p>
            <p className="font-body text-body-md text-on-surface-variant">
              {station.name} · {station.borderWarning}
            </p>
          </div>
        </div>

        {/* Fixed Bottom Dock */}
        <footer className="px-gutter-md py-gutter-sm border-t border-outline bg-surface-container-lowest flex flex-col gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={handleConfirm}
            className="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-primary text-on-primary flex items-center justify-center gap-gutter-sm hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              check
            </span>
            <span className="font-headline text-label-lg">
              Confirm pin · <span lang="hi">स्थान की पुष्टि करें</span>
            </span>
          </button>

          <a
            href="tel:112"
            onClick={() => triggerCallFeedback('112', 'Call 112 (makes sound)')}
            className="min-h-[48px] w-full px-gutter-sm py-gutter-sm rounded border border-error bg-surface-container-lowest text-error flex items-center justify-center gap-gutter-xs hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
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
