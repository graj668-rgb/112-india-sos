const STATION_PHONE = 'tel:+911122624321';

const state = {
  loggedIn: false,
  address: 'Block B, Thapar Gate Rd · ±8 m',
  pinnedDetail: 'Block B, Thapar Gate Rd, near Bikaner Sweets',
  pinPos: { x: 50, y: 54 },
  zoom: 1,
  alertStatus: 'idle', // idle | sending | active | cancelled | ended
  recSeconds: 18,
  cameraMode: 'split', // front | rear | split
  flashOn: false,
  scriptLang: 'en', // en | hi
  rajeshStatus: 'Not delivered', // Not delivered | Sending… | Notified
  otpError: false,
  menuOpen: false,
  modal: null, // null | 'cancel-confirm' | 'stop-confirm' | 'flash-warning'
};

let recInterval = null;
let sendingTimer = null;

function formatRec(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function startRecTimer() {
  if (recInterval) return;
  recInterval = setInterval(() => {
    state.recSeconds += 1;
    const el = document.getElementById('rec-timer-text');
    if (el) el.textContent = `REC ${formatRec(state.recSeconds)}`;
  }, 1000);
}

function stopRecTimer() {
  if (recInterval) {
    clearInterval(recInterval);
    recInterval = null;
  }
}

function clearSendingTimer() {
  if (sendingTimer) {
    clearTimeout(sendingTimer);
    sendingTimer = null;
  }
}

function navigate(route) {
  window.location.hash = route;
}

function getRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  return hash || '/splash';
}

function renderHeader({ backTo = null, title = '112 India', subtitle = 'आपातकालीन सेवा', rightHtml = '' } = {}) {
  return `
    <header class="min-h-[56px] px-gutter-md py-gutter-sm bg-surface-container-lowest border-b border-outline flex items-center justify-between gap-gutter-sm shrink-0">
      <div class="flex items-center gap-gutter-sm min-w-0">
        ${backTo ? `
          <a href="#${backTo}" aria-label="Back" class="min-h-[48px] min-w-[48px] -ml-gutter-xs rounded border border-outline bg-surface-container-lowest text-on-surface flex items-center justify-center hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary shrink-0">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_back</span>
          </a>
        ` : `
          <span class="material-symbols-outlined text-headline-md text-on-surface shrink-0" aria-hidden="true">shield</span>
        `}
        <div class="flex flex-col min-w-0">
          <span class="font-headline text-title-md text-on-surface">${title}</span>
          <span class="font-body text-label-sm text-on-surface-variant">${subtitle}</span>
        </div>
      </div>
      ${rightHtml}
    </header>
  `;
}

function renderStationCard({ compact = false, showAdjustPin = false } = {}) {
  if (compact) {
    return `
      <article class="w-full bg-surface-container-lowest border border-outline rounded-lg px-gutter-md py-gutter-sm flex flex-col gap-gutter-xs" aria-label="Police Station Jurisdiction">
        <p class="font-title text-title-md font-bold text-on-surface">PS Kondli · Delhi Police</p>
        <div class="flex flex-wrap items-center gap-gutter-sm">
          <span class="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-warning-container text-on-warning-container font-body text-body-md">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">warning</span>
            <span>160 m from Delhi–UP border</span>
          </span>
        </div>
        <p class="font-body text-body-md text-on-surface-variant">${state.address}</p>
      </article>
    `;
  }

  return `
    <article class="w-full bg-surface-container-lowest border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-xs" aria-label="Police Station Jurisdiction">
      <p class="font-body text-body-md text-on-surface-variant">Your police station · <span class="text-label-sm">आपका थाना</span></p>
      <p class="font-headline text-headline-md font-bold text-on-surface">PS Kondli</p>
      <p class="font-body text-body-md text-on-surface">Gharoli Police Post · Delhi Police</p>
      <div class="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
        <span class="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-sm bg-warning-container text-on-warning-container font-body text-body-md">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">warning</span>
          <span>160 m from Delhi–UP border</span>
        </span>
      </div>
      ${showAdjustPin ? `
        <a href="#/location-pin" class="min-h-[48px] -mx-gutter-xs px-gutter-xs rounded flex items-center justify-between gap-gutter-sm text-on-surface-variant hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
          <span class="font-body text-body-md tabular-nums">${state.address}</span>
          <span class="font-headline text-body-md text-primary shrink-0">Adjust pin</span>
        </a>
      ` : `
        <p class="font-body text-body-md text-on-surface-variant tabular-nums">${state.address}</p>
      `}
      <div class="pt-gutter-xs">
        <a href="${STATION_PHONE}" class="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded border border-primary bg-surface-container-lowest text-primary flex items-center justify-center gap-gutter-sm hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
          <span class="font-headline text-label-lg">Call station</span>
        </a>
      </div>
    </article>
  `;
}

function renderCall112Button(variant = 'outlined') {
  const classes = variant === 'solid'
    ? 'bg-error text-on-error hover:opacity-95'
    : 'border border-error bg-surface-container-lowest text-error hover:bg-surface-container-low';
  return `
    <a href="tel:112" class="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded ${classes} flex items-center justify-center gap-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
      <span class="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
      <span class="font-headline text-label-lg">Call 112 · 112 पर कॉल करें</span>
    </a>
  `;
}

function renderHoldButton({ id, label, fallbackLabel, fallbackModal }) {
  return `
    <button id="${id}" type="button" class="hold-btn min-h-[48px] w-full px-gutter-md py-gutter-sm rounded border border-primary bg-surface-container-lowest text-primary flex items-center justify-center gap-gutter-xs hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary" aria-label="${label}">
      <span class="hold-btn-fill" id="${id}-fill"></span>
      <span class="relative z-10 font-headline text-label-lg">${label}</span>
    </button>
    <div class="flex justify-center">
      <button type="button" data-open-modal="${fallbackModal}" class="min-h-[48px] px-gutter-md inline-flex items-center justify-center font-body text-body-md text-primary underline hover:text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        ${fallbackLabel}
      </button>
    </div>
  `;
}

function renderSplash() {
  return `
    ${renderHeader({
      rightHtml: `
        <a href="#/login" class="min-h-[48px] px-gutter-md rounded bg-primary text-on-primary flex items-center justify-center gap-gutter-xs font-headline text-body-md hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary shrink-0">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">login</span>
          <span>Log in · लॉग इन</span>
        </a>
      `
    })}
    <main class="flex-1 min-h-0 overflow-y-auto px-gutter-md py-gutter-sm flex flex-col items-center justify-between gap-gutter-sm">
      <section class="w-full flex-1 flex flex-col items-center justify-center py-gutter-xs" aria-label="Emergency SOS Trigger">
        <button type="button" id="sos-trigger-btn" class="w-[220px] h-[220px] rounded-full bg-error text-on-error flex flex-col items-center justify-center gap-gutter-xs text-center px-gutter-md hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
          <span class="font-display text-display-lg-mobile text-on-error">112 SOS</span>
          <span class="font-headline text-[18px] leading-6 font-semibold text-on-error">Tap for silent SOS</span>
          <span class="font-body text-label-sm text-on-error">साइलेंट SOS के लिए दबाएं</span>
        </button>
      </section>
      <section class="w-full" aria-label="Police Station">
        ${renderStationCard({ showAdjustPin: true })}
      </section>
    </main>
    <footer class="p-gutter-md bg-surface-container-lowest border-t border-outline flex flex-col gap-gutter-sm shrink-0">
      ${renderCall112Button('outlined')}
    </footer>
  `;
}

function renderLogin() {
  return `
    ${renderHeader({ backTo: '/splash', title: 'Log in · लॉग इन', subtitle: '112 India' })}
    <main class="flex-1 min-h-0 overflow-y-auto px-gutter-md py-gutter-md flex flex-col justify-start gap-gutter-md">
      <section class="flex flex-col gap-gutter-xs">
        <h1 class="font-headline text-headline-lg text-on-surface">Sign in with OTP</h1>
        <p class="font-body text-body-md text-on-surface-variant">
          Enter your mobile number to save emergency contacts. You can always trigger SOS without logging in.
        </p>
      </section>

      <section class="w-full bg-surface-container-lowest border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-sm" aria-label="OTP Verification">
        <div class="flex flex-col gap-gutter-xs">
          <label for="phone-input" class="font-headline text-body-md text-on-surface">Mobile number · मोबाइल नंबर</label>
          <input id="phone-input" type="tel" value="+91 XXXXX XX210" class="min-h-[48px] w-full px-gutter-md rounded border border-outline bg-surface-container-lowest font-mono text-mono-md text-on-surface tabular-nums focus:border-primary focus:ring-primary" />
        </div>

        <div class="flex flex-col gap-gutter-xs">
          <div class="flex items-center justify-between gap-gutter-sm">
            <label for="otp-input" class="font-headline text-body-md text-on-surface">6-digit OTP · ओटीपी</label>
            <button type="button" id="toggle-otp-error-btn" class="min-h-[48px] px-gutter-sm font-body text-body-md text-primary underline inline-flex items-center">
              Test OTP error
            </button>
          </div>
          <input id="otp-input" type="text" inputmode="numeric" value="482910" class="min-h-[48px] w-full px-gutter-md rounded border border-outline bg-surface-container-lowest font-mono text-mono-md text-on-surface tracking-widest tabular-nums focus:border-primary focus:ring-primary" />
        </div>

        <div ${state.otpError ? '' : 'hidden'} role="alert" class="w-full bg-error-container text-on-error-container border border-error rounded-lg p-gutter-sm flex items-start gap-gutter-sm">
          <span class="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">error</span>
          <div class="flex flex-col gap-gutter-xs">
            <p class="font-headline text-body-md">OTP could not be verified · ओटीपी सत्यापित नहीं हो सका</p>
            <p class="font-body text-body-md">Retry below or skip login to use 112 SOS immediately.</p>
          </div>
        </div>

        <div class="flex flex-col gap-gutter-sm pt-gutter-xs">
          <button type="button" id="verify-login-btn" class="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-primary text-on-primary flex items-center justify-center gap-gutter-sm hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
            <span class="font-headline text-label-lg">Verify &amp; continue · सत्यापित करें</span>
          </button>
          <a href="#/splash" class="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded border border-primary bg-surface-container-lowest text-primary flex items-center justify-center gap-gutter-sm hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
            <span class="font-headline text-label-lg">Skip &amp; use SOS · बिना लॉग इन SOS</span>
          </a>
        </div>
      </section>
    </main>
    <footer class="p-gutter-md bg-surface-container-lowest border-t border-outline flex flex-col gap-gutter-sm shrink-0">
      ${renderCall112Button('outlined')}
    </footer>
  `;
}

function renderHome() {
  return `
    ${renderHeader({
      rightHtml: `
        <div class="relative">
          <button id="menu-btn" type="button" aria-expanded="${state.menuOpen}" aria-controls="user-menu" aria-label="Profile and history menu" class="min-h-[48px] px-gutter-md rounded border border-outline bg-surface-container-lowest text-primary flex items-center gap-gutter-xs hover:bg-surface-container-low">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">menu</span>
            <span class="font-headline text-body-md">Menu</span>
          </button>
          <nav id="user-menu" ${state.menuOpen ? '' : 'hidden'} aria-label="Account menu" class="absolute right-0 mt-gutter-xs w-52 bg-surface-container-lowest border border-outline rounded-lg py-gutter-xs z-20 flex flex-col shadow-md">
            <a href="#/more-details" class="min-h-[48px] px-gutter-md flex items-center gap-gutter-sm text-on-surface hover:bg-surface-container-low">
              <span class="material-symbols-outlined text-title-md text-primary" aria-hidden="true">contacts</span>
              <span class="font-body text-body-md">Contacts · संपर्क</span>
            </a>
            <button type="button" id="logout-btn" class="min-h-[48px] px-gutter-md flex items-center gap-gutter-sm text-on-surface hover:bg-surface-container-low text-left">
              <span class="material-symbols-outlined text-title-md text-primary" aria-hidden="true">logout</span>
              <span class="font-body text-body-md">Log out · लॉग आउट</span>
            </button>
          </nav>
        </div>
      `
    })}
    <main class="flex-1 min-h-0 overflow-y-auto px-gutter-md py-gutter-sm flex flex-col items-center justify-between gap-gutter-sm">
      <section class="w-full flex-1 flex flex-col items-center justify-center py-gutter-xs" aria-label="Emergency SOS Trigger">
        <button type="button" id="sos-trigger-btn" class="w-[220px] h-[220px] rounded-full bg-error text-on-error flex flex-col items-center justify-center gap-gutter-xs text-center px-gutter-md hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
          <span class="font-display text-display-lg-mobile text-on-error">112 SOS</span>
          <span class="font-headline text-[18px] leading-6 font-semibold text-on-error">Tap for silent SOS</span>
          <span class="font-body text-label-sm text-on-error">साइलेंट SOS के लिए दबाएं</span>
        </button>
      </section>

      <section class="w-full flex flex-col gap-gutter-sm" aria-label="Station and Services">
        ${renderStationCard({ showAdjustPin: true })}
        <a href="#/other-services" class="w-full min-h-[48px] bg-surface-container-lowest border border-outline rounded-lg px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm hover:bg-surface-container-low">
          <div class="flex items-center gap-gutter-sm">
            <span class="material-symbols-outlined text-title-md text-primary" aria-hidden="true">emergency</span>
            <span class="font-headline text-label-lg text-primary">Other services · अन्य सेवाएं</span>
          </div>
          <span class="material-symbols-outlined text-title-md text-primary" aria-hidden="true">chevron_right</span>
        </a>
      </section>
    </main>
    <footer class="p-gutter-md bg-surface-container-lowest border-t border-outline flex flex-col gap-gutter-sm shrink-0">
      ${renderCall112Button('outlined')}
    </footer>
  `;
}

function renderOtherServices() {
  const services = [
    { name: 'Police', hi: 'पुलिस', num: '112', icon: 'local_police' },
    { name: 'Fire', hi: 'अग्निशमन', num: '101', icon: 'local_fire_department' },
    { name: 'Ambulance', hi: 'एम्बुलेंस', num: '108', icon: 'medical_services' },
    { name: 'Women', hi: 'महिला हेल्पलाइन', num: '1091', icon: 'woman' },
    { name: 'Childline', hi: 'चाइल्ड हेल्पलाइन', num: '1098', icon: 'child_care' },
    { name: 'Cyber Crime', hi: 'साइबर अपराध', num: '1930', icon: 'security' },
    { name: 'Disaster', hi: 'आपदा प्रबंधन', num: '1078', icon: 'flood' },
    { name: 'Railway', hi: 'रेलवे मदद', num: '139', icon: 'train' },
  ];

  return `
    ${renderHeader({ backTo: state.loggedIn ? '/home' : '/splash', title: 'Other services', subtitle: 'अन्य आपातकालीन सेवाएं' })}
    <main class="flex-1 min-h-0 overflow-y-auto px-gutter-md py-gutter-sm flex flex-col justify-start gap-gutter-sm">
      <p class="font-body text-body-md text-on-surface-variant">Tap a service to call directly · सीधे कॉल करने के लिए चुनें</p>
      <section class="grid grid-cols-2 gap-gutter-sm" aria-label="8 Emergency Service Categories">
        ${services.map((s) => `
          <a href="tel:${s.num}" class="min-h-[96px] bg-surface-container-lowest border border-outline rounded-lg p-gutter-sm flex flex-col justify-between gap-gutter-xs hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
            <div class="flex items-center justify-between gap-gutter-xs">
              <span class="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">${s.icon}</span>
              <span class="font-mono text-mono-md text-primary tabular-nums">${s.num}</span>
            </div>
            <div class="flex flex-col">
              <span class="font-headline text-title-md text-on-surface">${s.name}</span>
              <span class="font-body text-label-sm text-on-surface-variant">${s.hi}</span>
            </div>
          </a>
        `).join('')}
      </section>
    </main>
    <footer class="p-gutter-md bg-surface-container-lowest border-t border-outline flex flex-col gap-gutter-sm shrink-0">
      ${renderCall112Button('outlined')}
    </footer>
  `;
}

function renderLocationPin() {
  const homeRoute = state.loggedIn ? '/home' : '/splash';
  return `
    <div class="flex-1 min-h-0 w-full flex flex-col justify-end bg-on-surface/80 overflow-hidden">
      <a href="#${homeRoute}" class="px-gutter-md pt-gutter-md pb-gutter-sm flex items-center justify-between gap-gutter-sm text-on-primary/90 hover:text-on-primary shrink-0">
        <div class="flex items-center gap-gutter-xs">
          <span class="material-symbols-outlined text-title-md text-warning-container" aria-hidden="true">location_searching</span>
          <span class="font-body text-body-md">PS Kondli · GPS ±120 m</span>
        </div>
        <span class="material-symbols-outlined text-title-md text-on-primary/70" aria-hidden="true">expand_more</span>
      </a>

      <section role="dialog" aria-modal="true" aria-labelledby="map-sheet-title" class="w-full flex-1 min-h-0 bg-surface-container-lowest border-t border-outline rounded-t-xl flex flex-col shadow-lg">
        <div class="pt-gutter-sm pb-gutter-xs flex justify-center shrink-0" aria-hidden="true">
          <div class="w-10 h-1 rounded-full bg-outline"></div>
        </div>
        <header class="px-gutter-md pb-gutter-sm border-b border-outline flex items-center justify-between gap-gutter-sm shrink-0">
          <h1 id="map-sheet-title" class="font-headline text-headline-md text-on-surface">Confirm location · स्थान चुनें</h1>
          <a href="#${homeRoute}" aria-label="Close map" class="min-h-[48px] min-w-[48px] rounded bg-surface-container-lowest text-on-surface border border-outline flex items-center justify-center hover:bg-surface-container-low shrink-0">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
          </a>
        </header>

        <div class="flex-1 overflow-y-auto px-gutter-md py-gutter-sm flex flex-col gap-gutter-sm">
          <div role="status" class="w-full bg-warning-container text-on-warning-container border border-warning rounded-lg px-gutter-sm py-gutter-xs flex items-center gap-gutter-sm">
            <span class="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">warning</span>
            <p class="font-body text-body-md">Location approximate (±120 m). Tap map or a landmark to move your pin. · स्थान अनुमानित है, पिन खिसकाएं।</p>
          </div>

          <div id="map-viewport" class="relative w-full h-[210px] rounded-lg border border-outline bg-surface-container-low overflow-hidden cursor-crosshair select-none shrink-0">
            <svg id="map-svg" viewBox="0 0 360 220" class="w-full h-full transition-transform duration-100" style="transform: scale(${state.zoom}); transform-origin: center;">
              <rect x="0" y="0" width="360" height="220" fill="#F5F5F5"></rect>
              <rect x="18" y="18" width="96" height="68" rx="6" fill="#EAEAEA"></rect>
              <rect x="134" y="18" width="112" height="68" rx="6" fill="#EAEAEA"></rect>
              <rect x="266" y="18" width="76" height="68" rx="6" fill="#EAEAEA"></rect>
              <rect x="18" y="106" width="96" height="92" rx="6" fill="#EAEAEA"></rect>
              <rect x="134" y="106" width="112" height="92" rx="6" fill="#DCEFD9"></rect>
              <rect x="266" y="106" width="76" height="92" rx="6" fill="#EAEAEA"></rect>
              <line x1="0" y1="96" x2="360" y2="96" stroke="#FFFFFF" stroke-width="10"></line>
              <line x1="124" y1="0" x2="124" y2="220" stroke="#FFFFFF" stroke-width="10"></line>
              <line x1="256" y1="0" x2="256" y2="220" stroke="#FFFFFF" stroke-width="8"></line>
              <line x1="322" y1="0" x2="322" y2="220" stroke="#AD4E00" stroke-width="2" stroke-dasharray="5 4"></line>
              <text x="316" y="16" text-anchor="end" fill="#AD4E00" font-family="Noto Sans, sans-serif" font-size="9" font-weight="600">Delhi–UP Border</text>
              <text x="190" y="99" text-anchor="middle" fill="#525252" font-family="Noto Sans, sans-serif" font-size="9" font-weight="600">Thapar Gate Rd</text>
              <circle cx="152" cy="126" r="4" fill="#4A2BC2"></circle>
              <text x="160" y="129" fill="#171717" font-family="Noto Sans, sans-serif" font-size="10" font-weight="600">Bikaner Sweets</text>
              <circle cx="124" cy="96" r="5" fill="#525252"></circle>
              <text x="116" y="86" text-anchor="end" fill="#171717" font-family="Noto Sans, sans-serif" font-size="10" font-weight="600">Thakur Chowk</text>
              <circle cx="62" cy="52" r="4" fill="#00522C"></circle>
              <text x="62" y="43" text-anchor="middle" fill="#00522C" font-family="Noto Sans, sans-serif" font-size="10" font-weight="700">PS Kondli</text>
            </svg>
            <div class="absolute pointer-events-none flex items-center justify-center" style="left: ${state.pinPos.x}%; top: ${state.pinPos.y}%; transform: translate(-50%, -80%);">
              <div class="w-16 h-16 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center">
                <div class="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shadow">
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">location_on</span>
                </div>
              </div>
            </div>
            <div class="absolute right-2 bottom-2 flex flex-col gap-1">
              <button type="button" id="zoom-in-btn" aria-label="Zoom in" class="min-h-[48px] min-w-[48px] rounded border border-outline bg-surface-container-lowest text-on-surface flex items-center justify-center hover:bg-surface-container-low shadow-sm">
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">add</span>
              </button>
              <button type="button" id="zoom-out-btn" aria-label="Zoom out" class="min-h-[48px] min-w-[48px] rounded border border-outline bg-surface-container-lowest text-on-surface flex items-center justify-center hover:bg-surface-container-low shadow-sm">
                <span class="material-symbols-outlined text-title-md" aria-hidden="true">remove</span>
              </button>
            </div>
            <button type="button" id="gps-recenter-btn" aria-label="Recenter to GPS" class="absolute left-2 bottom-2 min-h-[48px] px-gutter-md rounded border border-outline bg-surface-container-lowest text-primary flex items-center gap-gutter-xs hover:bg-surface-container-low shadow-sm">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">my_location</span>
              <span class="font-headline text-body-md">GPS</span>
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-gutter-xs" role="group" aria-label="Nearby landmarks">
            <button type="button" data-snap="43,57,Near Bikaner Sweets, Block B, Thapar Gate Rd" class="min-h-[48px] px-gutter-md rounded border border-primary bg-primary-container text-on-primary-container font-headline text-body-md">Bikaner Sweets</button>
            <button type="button" data-snap="34,44,Thakur Chowk, Thapar Gate Rd" class="min-h-[48px] px-gutter-md rounded border border-outline bg-surface-container-lowest text-on-surface font-headline text-body-md hover:bg-surface-container-low">Thakur Chowk</button>
            <button type="button" data-snap="62,44,Thapar Gate Rd, near Delhi–UP border" class="min-h-[48px] px-gutter-md rounded border border-outline bg-surface-container-lowest text-on-surface font-headline text-body-md hover:bg-surface-container-low">Thapar Gate Rd</button>
          </div>

          <div class="w-full bg-surface-container-low border border-outline rounded-lg px-gutter-md py-gutter-sm flex flex-col gap-gutter-xs">
            <span class="font-body text-body-md text-on-surface-variant">Pinned area · <span class="text-label-sm">चुना गया स्थान</span></span>
            <p class="font-title text-title-md text-on-surface">${state.pinnedDetail}</p>
            <p class="font-body text-body-md text-on-surface-variant">PS Kondli · 160 m from Delhi–UP border</p>
          </div>
        </div>

        <footer class="px-gutter-md py-gutter-sm border-t border-outline bg-surface-container-lowest flex flex-col gap-gutter-sm shrink-0">
          <button type="button" id="confirm-pin-btn" class="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-primary text-on-primary flex items-center justify-center gap-gutter-sm hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">check</span>
            <span class="font-headline text-label-lg">Confirm pin · स्थान की पुष्टि करें</span>
          </button>
          ${renderCall112Button('outlined')}
        </footer>
      </section>
    </div>
  `;
}

function renderSending() {
  return `
    ${renderHeader({
      rightHtml: `
        <a href="#/failed" class="min-h-[48px] px-gutter-sm rounded border border-outline bg-surface-container-lowest text-on-surface-variant flex items-center gap-gutter-xs font-body text-body-md hover:bg-surface-container-low">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">wifi_off</span>
          <span>Offline test</span>
        </a>
      `
    })}
    <main class="flex-1 min-h-0 overflow-y-auto px-gutter-md py-gutter-sm flex flex-col justify-start gap-gutter-sm">
      <a href="#/received" class="w-full bg-surface-container-lowest border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-sm hover:bg-surface-container-low" aria-live="polite">
        <div class="flex items-center gap-gutter-md">
          <div class="w-12 h-12 shrink-0 rounded-full bg-primary-container text-on-primary-container border border-primary flex items-center justify-center">
            <span class="material-symbols-outlined text-headline-md" aria-hidden="true">cell_tower</span>
          </div>
          <div class="flex flex-col gap-gutter-xs">
            <h1 class="font-display text-[28px] leading-9 font-bold text-on-surface">Sending alert…</h1>
            <p class="font-headline text-title-md text-on-surface-variant">अलर्ट भेजा जा रहा है…</p>
          </div>
        </div>
        <div class="w-full h-1.5 rounded-full bg-surface-container overflow-hidden" role="progressbar" aria-label="Sending alert">
          <div class="w-1/3 h-full rounded-full bg-primary animate-indeterminate"></div>
        </div>
        <p class="font-body text-body-md text-on-surface-variant">Sharing your location with Delhi Police 112 control room.</p>
      </a>

      <p class="font-body text-body-md text-on-surface-variant px-gutter-xs">
        Not confirmed yet. If this takes long, call 112. · अभी पुष्टि नहीं हुई है।
      </p>

      ${renderStationCard()}
    </main>
    <footer class="p-gutter-md bg-surface-container-lowest border-t border-outline flex flex-col gap-gutter-sm shrink-0">
      ${renderCall112Button('solid')}
      ${renderHoldButton({
        id: 'hold-cancel-btn',
        label: 'Hold to cancel · रद्द करने के लिए दबाकर रखें',
        fallbackLabel: "Can't hold? Tap to cancel · रद्द करने के लिए टैप करें",
        fallbackModal: 'cancel-confirm',
      })}
    </footer>
  `;
}

function renderReceived() {
  return `
    ${renderHeader({
      rightHtml: `
        <span class="px-gutter-sm py-1 rounded bg-success-container text-on-success-container font-mono text-mono-md tabular-nums whitespace-nowrap">SOS ACTIVE</span>
      `
    })}
    <main class="flex-1 min-h-0 overflow-y-auto px-gutter-md py-gutter-sm flex flex-col justify-start gap-gutter-sm">
      <section role="status" aria-live="polite" class="w-full bg-surface-container-lowest border border-success rounded-lg p-gutter-sm px-gutter-md flex flex-col gap-gutter-xs">
        <div class="flex items-center gap-gutter-sm">
          <div class="w-11 h-11 shrink-0 rounded-full bg-success-container text-on-success-container border border-success flex items-center justify-center">
            <span class="material-symbols-outlined text-headline-md" aria-hidden="true">check_circle</span>
          </div>
          <div class="flex flex-col">
            <h1 class="font-display text-[28px] leading-9 font-bold text-on-surface">Alert received</h1>
            <p class="font-headline text-title-md text-on-success-container">अलर्ट प्राप्त हुआ · 08:41</p>
          </div>
        </div>
        <p class="font-body text-body-md text-on-surface-variant">Delhi Police 112 dispatch notified. Sharing front + rear camera and location.</p>
      </section>

      <a href="#/camera" class="w-full bg-surface-container-lowest border border-outline rounded-lg p-gutter-xs flex flex-col gap-gutter-xs hover:bg-surface-container-low" aria-label="Open full camera view">
        <div class="relative w-full h-[104px] rounded bg-on-surface overflow-hidden grid grid-cols-2 gap-0.5">
          <div class="relative w-full h-full overflow-hidden">
            <img src="images/cam_v1_front.jpg" alt="Front camera preview" class="w-full h-full object-cover" />
            <span class="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded-sm bg-on-surface/80 text-surface font-body text-body-md">Front</span>
          </div>
          <div class="relative w-full h-full overflow-hidden">
            <img src="images/cam_v1_rear.jpg" alt="Rear camera preview" class="w-full h-full object-cover" />
            <span class="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded-sm bg-on-surface/80 text-surface font-body text-body-md">Rear</span>
          </div>
          <div class="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-sm bg-surface-container-lowest/95 border border-outline text-on-surface flex items-center gap-1.5">
            <span class="w-2 h-2 rounded-full bg-error shrink-0" aria-hidden="true"></span>
            <span id="rec-timer-text" class="font-mono text-mono-md tabular-nums">REC ${formatRec(state.recSeconds)}</span>
          </div>
          <div class="absolute top-1.5 right-1.5 px-2 py-0.5 rounded-sm bg-surface-container-lowest/95 border border-outline text-primary flex items-center gap-1">
            <span class="font-headline text-body-md">Open camera</span>
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">chevron_right</span>
          </div>
        </div>
      </a>

      ${renderStationCard()}

      <div class="grid grid-cols-2 gap-gutter-sm">
        <a href="#/more-details" class="min-h-[48px] bg-surface-container-lowest border border-outline rounded-lg px-gutter-sm flex items-center justify-between gap-gutter-xs hover:bg-surface-container-low">
          <div class="flex items-center gap-gutter-xs min-w-0">
            <span class="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">info</span>
            <span class="font-headline text-body-md text-on-surface">More details</span>
          </div>
          <span class="material-symbols-outlined text-title-md text-on-surface-variant shrink-0" aria-hidden="true">chevron_right</span>
        </a>
        <a href="#/discreet" class="min-h-[48px] bg-surface-container-lowest border border-outline rounded-lg px-gutter-sm flex items-center justify-between gap-gutter-xs hover:bg-surface-container-low">
          <div class="flex items-center gap-gutter-xs min-w-0">
            <span class="material-symbols-outlined text-title-md text-primary shrink-0" aria-hidden="true">visibility_off</span>
            <span class="font-headline text-body-md text-on-surface">Discreet view</span>
          </div>
          <span class="material-symbols-outlined text-title-md text-on-surface-variant shrink-0" aria-hidden="true">chevron_right</span>
        </a>
      </div>
    </main>
    <footer class="px-gutter-md py-gutter-sm bg-surface-container-lowest border-t border-outline flex flex-col gap-gutter-sm shrink-0">
      ${renderCall112Button('solid')}
      ${renderHoldButton({
        id: 'hold-stop-btn',
        label: 'Hold to stop · रोकने के लिए दबाकर रखें',
        fallbackLabel: "Can't hold? Tap to stop · रोकने के लिए टैप करें",
        fallbackModal: 'stop-confirm',
      })}
    </footer>
  `;
}

function renderCamera() {
  const showFront = state.cameraMode === 'front' || state.cameraMode === 'split';
  const showRear = state.cameraMode === 'rear' || state.cameraMode === 'split';

  return `
    ${renderHeader({
      backTo: '/received',
      title: 'Camera · कैमरा',
      subtitle: '112 India',
      rightHtml: `
        <div class="px-gutter-sm py-gutter-xs rounded bg-surface-container border border-outline text-on-surface flex items-center gap-gutter-xs shrink-0">
          <span class="w-2.5 h-2.5 rounded-full bg-error inline-block" aria-hidden="true"></span>
          <span id="rec-timer-text" class="font-mono text-mono-md tabular-nums">REC ${formatRec(state.recSeconds)}</span>
        </div>
      `
    })}
    <main class="flex-1 min-h-0 overflow-y-auto px-gutter-md py-gutter-sm flex flex-col justify-start gap-gutter-sm">
      <div class="w-full px-gutter-sm py-gutter-xs rounded bg-success-container text-on-success-container flex items-center gap-gutter-xs">
        <span class="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">check_circle</span>
        <span class="font-body text-body-md">Alert received · Sharing ${state.cameraMode} · अलर्ट प्राप्त हुआ</span>
      </div>

      <section class="flex-1 flex flex-col gap-gutter-sm" aria-label="Recording Preview">
        ${showFront ? `
          <div class="relative overflow-hidden flex-1 min-h-[104px] bg-surface-container-high border border-outline rounded-lg p-gutter-sm flex flex-col justify-start items-start">
            <img src="images/cam_v1_front.jpg" alt="Front camera" class="absolute inset-0 w-full h-full object-cover" />
            <span class="relative z-10 px-gutter-sm py-gutter-xs rounded-sm bg-surface-container-lowest/95 border border-outline font-headline text-body-md text-on-surface">Front</span>
          </div>
        ` : ''}
        ${showRear ? `
          <div class="relative overflow-hidden flex-1 min-h-[104px] bg-surface-container-high border border-outline rounded-lg p-gutter-sm flex flex-col justify-start items-start">
            <img src="images/cam_v1_rear.jpg" alt="Rear camera" class="absolute inset-0 w-full h-full object-cover" />
            <span class="relative z-10 px-gutter-sm py-gutter-xs rounded-sm bg-surface-container-lowest/95 border border-outline font-headline text-body-md text-on-surface">Rear</span>
          </div>
        ` : ''}
      </section>

      <div class="w-full flex items-center gap-gutter-sm">
        <div role="tablist" aria-label="Camera Feed Mode" class="flex-1 grid grid-cols-3 gap-gutter-xs p-gutter-xs bg-surface-container rounded-lg border border-outline">
          ${['front', 'rear', 'split'].map((mode) => {
            const active = state.cameraMode === mode;
            const label = mode.charAt(0).toUpperCase() + mode.slice(1);
            return `
              <button type="button" role="tab" aria-selected="${active}" data-cam-mode="${mode}" class="min-h-[48px] px-gutter-xs rounded ${active ? 'bg-primary text-on-primary' : 'bg-surface-container-lowest text-on-surface'} font-headline text-body-md flex items-center justify-center gap-gutter-xs">
                ${active ? '<span class="material-symbols-outlined text-title-md" aria-hidden="true">check</span>' : ''}
                <span>${label}</span>
              </button>
            `;
          }).join('')}
        </div>

        <button id="flash-btn" type="button" aria-pressed="${state.flashOn}" class="min-h-[48px] px-gutter-sm rounded border border-outline bg-surface-container-lowest text-primary font-headline text-body-md flex items-center justify-center gap-gutter-xs shrink-0 hover:bg-surface-container-low">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">${state.flashOn ? 'flash_on' : 'flash_off'}</span>
          <span>${state.flashOn ? 'Flash on' : 'Flash off'}</span>
        </button>
      </div>

      ${renderStationCard({ compact: true })}
    </main>
    <footer class="p-gutter-md bg-surface-container-lowest border-t border-outline flex flex-col gap-gutter-sm shrink-0">
      ${renderCall112Button('solid')}
      ${renderHoldButton({
        id: 'hold-stop-btn',
        label: 'Hold to stop · रोकने के लिए दबाकर रखें',
        fallbackLabel: "Can't hold? Tap to stop · रोकने के लिए टैप करें",
        fallbackModal: 'stop-confirm',
      })}
    </footer>
  `;
}

function renderMoreDetails() {
  const isHi = state.scriptLang === 'hi';
  return `
    <div class="flex-1 min-h-0 w-full flex flex-col justify-end bg-on-surface/80 overflow-hidden">
      <a href="#/received" class="px-gutter-md pt-gutter-md pb-gutter-sm flex items-center justify-between gap-gutter-sm text-on-primary/90 hover:text-on-primary shrink-0">
        <div class="flex items-center gap-gutter-xs">
          <span class="material-symbols-outlined text-title-md text-success-container" aria-hidden="true">check_circle</span>
          <span class="font-body text-body-md">Alert received · PS Kondli · 08:41</span>
        </div>
        <span class="material-symbols-outlined text-title-md text-on-primary/70" aria-hidden="true">expand_more</span>
      </a>

      <section role="dialog" aria-modal="true" aria-labelledby="sheet-title" class="w-full flex-1 min-h-0 bg-surface-container-lowest border-t border-outline rounded-t-xl flex flex-col shadow-lg">
        <div class="pt-gutter-sm pb-gutter-xs flex justify-center shrink-0" aria-hidden="true">
          <div class="w-10 h-1 rounded-full bg-outline"></div>
        </div>
        <header class="px-gutter-md pb-gutter-sm border-b border-outline flex items-center justify-between gap-gutter-sm shrink-0">
          <h1 id="sheet-title" class="font-headline text-headline-md text-on-surface">More details · अधिक जानकारी</h1>
          <a href="#/received" aria-label="Close details" class="min-h-[48px] min-w-[48px] rounded bg-surface-container-lowest text-on-surface border border-outline flex items-center justify-center hover:bg-surface-container-low shrink-0">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
          </a>
        </header>

        <div class="flex-1 overflow-y-auto px-gutter-md py-gutter-sm flex flex-col gap-gutter-sm">
          <section class="flex flex-col gap-gutter-xs" aria-label="Tell the officer">
            <div class="flex items-center justify-between gap-gutter-sm">
              <h2 class="font-title text-title-md text-on-surface">Tell the officer</h2>
              <div role="group" aria-label="Script language" class="flex items-center gap-gutter-xs shrink-0">
                <button type="button" data-lang="en" aria-pressed="${!isHi}" class="min-h-[48px] px-gutter-md rounded ${!isHi ? 'bg-primary text-on-primary' : 'border border-outline bg-surface-container-lowest text-on-surface'} font-headline text-body-md">English</button>
                <button type="button" data-lang="hi" aria-pressed="${isHi}" class="min-h-[48px] px-gutter-md rounded ${isHi ? 'bg-primary text-on-primary' : 'border border-outline bg-surface-container-lowest text-on-surface'} font-headline text-body-md">हिन्दी</button>
              </div>
            </div>
            <div class="bg-surface-container-low border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
              <p class="font-body text-[18px] leading-7 text-on-surface">
                ${isHi
                  ? 'मुझे ब्लॉक बी, थापर गेट रोड, बीकानेर स्वीट्स के पास, ठाकुर चौक पर मदद की ज़रूरत है। मेरा 112 अलर्ट सक्रिय है।'
                  : 'I need help at Block B, Thapar Gate Rd, near Bikaner Sweets, Thakur Chowk. My 112 alert is active.'}
              </p>
              <p class="font-body text-body-md text-on-surface-variant">Can't speak? Show this screen.</p>
            </div>
          </section>

          <article class="w-full bg-surface-container-lowest border border-outline rounded-lg px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
            <div class="flex flex-col min-w-0">
              <p class="font-title text-title-md text-on-surface">PS Kondli</p>
              <p class="font-body text-body-md text-on-surface-variant">160 m from Delhi–UP border</p>
            </div>
            <a href="${STATION_PHONE}" class="min-h-[48px] px-gutter-md rounded border border-primary bg-surface-container-lowest text-primary flex items-center justify-center gap-gutter-xs shrink-0 hover:bg-primary-container/40">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
              <span class="font-headline text-body-md whitespace-nowrap">Call station</span>
            </a>
          </article>

          <section class="flex flex-col gap-gutter-xs" aria-label="Emergency contacts">
            <h2 class="font-title text-title-md text-on-surface">Emergency contacts</h2>
            <div class="border border-outline rounded-lg divide-y divide-outline bg-surface-container-lowest">
              <div class="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
                <div class="flex flex-col min-w-0">
                  <span class="font-body text-body-lg text-on-surface font-medium">Priya (Sister)</span>
                  <span class="font-mono text-mono-md text-on-surface-variant tabular-nums">+91 XXXXX XX210</span>
                </div>
                <span class="px-gutter-sm py-gutter-xs rounded-sm bg-success-container text-on-success-container font-body text-body-md whitespace-nowrap shrink-0">Notified 08:41</span>
              </div>
              <div class="px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
                <div class="flex flex-col min-w-0">
                  <span class="font-body text-body-lg text-on-surface font-medium">Rajesh (Father)</span>
                  <span class="font-mono text-mono-md text-on-surface-variant tabular-nums">+91 XXXXX XX198</span>
                </div>
                <div class="flex items-center gap-gutter-xs shrink-0">
                  <span class="px-gutter-sm py-gutter-xs rounded-sm ${state.rajeshStatus === 'Notified' ? 'bg-success-container text-on-success-container' : 'bg-warning-container text-on-warning-container'} font-body text-body-md whitespace-nowrap shrink-0">${state.rajeshStatus === 'Notified' ? 'Notified 08:42' : state.rajeshStatus}</span>
                  ${state.rajeshStatus === 'Not delivered' ? `
                    <button type="button" id="retry-contact-btn" class="min-h-[48px] px-gutter-md rounded border border-primary bg-surface-container-lowest text-primary font-headline text-body-md whitespace-nowrap shrink-0 hover:bg-primary-container/40">Retry</button>
                  ` : ''}
                </div>
              </div>
            </div>
          </section>
        </div>

        <footer class="px-gutter-md py-gutter-sm border-t border-outline bg-surface-container-lowest shrink-0">
          ${renderCall112Button('solid')}
        </footer>
      </section>
    </div>
  `;
}

function renderFailed() {
  return `
    ${renderHeader({
      rightHtml: `
        <div class="px-gutter-sm py-gutter-xs rounded bg-warning-container text-on-warning-container flex items-center gap-gutter-xs">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">signal_cellular_off</span>
          <span class="font-mono text-mono-md">OFFLINE</span>
        </div>
      `
    })}
    <main class="flex-1 min-h-0 overflow-y-auto px-gutter-md py-gutter-sm flex flex-col justify-start gap-gutter-sm">
      <section role="alert" aria-live="assertive" class="w-full bg-error-container text-on-error-container border border-error rounded-lg p-gutter-md flex flex-col gap-gutter-xs">
        <div class="flex items-center gap-gutter-xs">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">wifi_off</span>
          <span class="font-body text-body-md font-semibold">NO INTERNET CONNECTION</span>
        </div>
        <h1 class="font-display text-[28px] leading-9 font-bold text-on-error-container">Alert not sent</h1>
        <p class="font-headline text-title-md text-on-error-container">अलर्ट नहीं भेजा जा सका</p>
        <p class="font-body text-body-md text-on-error-container pt-gutter-xs">Call 112 directly or send an SMS with your GPS location.</p>
      </section>
      ${renderStationCard()}
    </main>
    <footer class="p-gutter-md bg-surface-container-lowest border-t border-outline flex flex-col gap-gutter-sm shrink-0">
      ${renderCall112Button('solid')}
      <a href="#/sending" class="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-primary text-on-primary flex items-center justify-center gap-gutter-sm hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <span class="material-symbols-outlined text-title-md" aria-hidden="true">refresh</span>
        <span class="font-headline text-label-lg">Retry · पुनः प्रयास करें</span>
      </a>
      <a href="sms:112?body=SOS%20112%20PS%20Kondli" class="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-surface-container-lowest text-primary border border-primary flex items-center justify-center gap-gutter-sm hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <span class="material-symbols-outlined text-title-md" aria-hidden="true">sms</span>
        <span class="font-headline text-label-lg">Send SMS · लोकेशन SMS भेजें</span>
      </a>
    </footer>
  `;
}

function renderEnded() {
  const isCancelled = state.alertStatus === 'cancelled';
  const homeRoute = state.loggedIn ? '/home' : '/splash';
  return `
    ${renderHeader({
      rightHtml: `
        <span class="px-gutter-sm py-1 rounded bg-surface-container text-on-surface-variant font-mono text-mono-md tabular-nums whitespace-nowrap">${isCancelled ? 'CANCELLED' : 'RESOLVED'}</span>
      `
    })}
    <main class="flex-1 min-h-0 overflow-y-auto px-gutter-md py-gutter-md flex flex-col justify-start gap-gutter-md">
      <section role="status" aria-live="polite" class="w-full bg-surface-container-lowest border border-success rounded-lg p-gutter-md flex flex-col gap-gutter-sm">
        <div class="flex items-center gap-gutter-md">
          <div class="w-12 h-12 shrink-0 rounded-full bg-success-container text-on-success-container border border-success flex items-center justify-center">
            <span class="material-symbols-outlined text-headline-md" aria-hidden="true">verified_user</span>
          </div>
          <div class="flex flex-col gap-gutter-xs">
            <h1 class="font-headline text-headline-lg text-on-surface">${isCancelled ? 'Alert cancelled' : 'I am safe'}</h1>
            <p class="font-headline text-title-md text-on-success-container">${isCancelled ? 'अलर्ट रद्द किया गया' : 'मैं सुरक्षित हूँ · Alert stopped'}</p>
          </div>
        </div>
        <p class="font-body text-body-md text-on-surface-variant">
          ${isCancelled
            ? 'Your SOS alert was cancelled before dispatch confirmation.'
            : 'Live location and camera sharing have stopped. Delhi Police 112 control room has been notified that you are safe.'}
        </p>
      </section>

      <section class="w-full bg-surface-container-lowest border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-sm" aria-label="Alert summary">
        <h2 class="font-title text-title-md text-on-surface">Alert summary · अलर्ट सारांश</h2>
        <div class="flex flex-col gap-gutter-xs">
          <div class="flex items-center justify-between gap-gutter-sm">
            <span class="font-body text-body-md text-on-surface-variant">Police station</span>
            <span class="font-body text-body-md text-on-surface">PS Kondli · Delhi Police</span>
          </div>
          <div class="flex items-center justify-between gap-gutter-sm">
            <span class="font-body text-body-md text-on-surface-variant">Duration</span>
            <span class="font-mono text-mono-md text-on-surface tabular-nums">${formatRec(state.recSeconds)}</span>
          </div>
          <div class="flex items-center justify-between gap-gutter-sm">
            <span class="font-body text-body-md text-on-surface-variant">Emergency contacts</span>
            <span class="font-body text-body-md text-on-success-container">${state.rajeshStatus === 'Notified' ? '2 notified · 2 को सूचित किया' : '1 notified · 1 को सूचित किया'}</span>
          </div>
        </div>
      </section>
    </main>
    <footer class="p-gutter-md bg-surface-container-lowest border-t border-outline flex flex-col gap-gutter-sm shrink-0">
      <a href="#${homeRoute}" class="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-primary text-on-primary flex items-center justify-center gap-gutter-sm hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <span class="font-headline text-label-lg">Return to Home · होम पर लौटें</span>
      </a>
      ${renderCall112Button('outlined')}
    </footer>
  `;
}

function renderDiscreet() {
  return `
    <div class="flex-1 min-h-0 w-full bg-[#000000] text-[#BDBDBD] p-gutter-md flex flex-col justify-between overflow-y-auto">
      <header class="flex items-center justify-between">
        <span class="font-mono text-mono-md tabular-nums">112 · SILENT</span>
        <span id="rec-timer-text" class="font-mono text-mono-md tabular-nums">REC ${formatRec(state.recSeconds)}</span>
      </header>
      <main class="flex-1 flex flex-col items-center justify-center text-center gap-gutter-sm">
        <p class="font-headline text-headline-md text-[#BDBDBD]">Alert active · अलर्ट सक्रिय है</p>
        <p class="font-body text-body-md text-[#BDBDBD]">Audio and location sharing silently. No flash, no sound.</p>
      </main>
      <footer class="flex flex-col gap-gutter-sm">
        <a href="#/received" class="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded border border-[#BDBDBD]/40 text-[#BDBDBD] flex items-center justify-center font-headline text-label-lg">
          Return to Alert · अलर्ट पर लौटें
        </a>
        <button type="button" data-open-modal="stop-confirm" class="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded border border-[#BDBDBD]/40 text-[#BDBDBD] flex items-center justify-center font-headline text-label-lg">
          Stop alert · अलर्ट रोकें
        </button>
      </footer>
    </div>
  `;
}

function renderModal() {
  if (!state.modal) return '';
  if (state.modal === 'cancel-confirm') {
    return `
      <div role="dialog" aria-modal="true" aria-labelledby="modal-title" class="absolute inset-0 z-30 bg-on-surface/50 flex items-center justify-center p-gutter-md">
        <div class="w-full max-w-sm bg-surface-container-lowest border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-md">
          <div class="flex flex-col gap-gutter-xs">
            <h2 id="modal-title" class="font-headline text-title-md text-on-surface">Cancel emergency alert? · अलर्ट रद्द करें?</h2>
            <p class="font-body text-body-md text-on-surface-variant">Your SOS alert to Delhi Police 112 will be stopped.</p>
          </div>
          <div class="flex flex-col gap-gutter-sm">
            <button type="button" id="confirm-cancel-btn" class="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-error text-on-error flex items-center justify-center font-headline text-label-lg">Yes, cancel alert · हाँ, रद्द करें</button>
            <button type="button" id="close-modal-btn" class="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded border border-primary bg-surface-container-lowest text-primary flex items-center justify-center font-headline text-label-lg hover:bg-surface-container-low">Keep sending · जारी रखें</button>
          </div>
        </div>
      </div>
    `;
  }
  if (state.modal === 'stop-confirm') {
    return `
      <div role="dialog" aria-modal="true" aria-labelledby="modal-title" class="absolute inset-0 z-30 bg-on-surface/50 flex items-center justify-center p-gutter-md">
        <div class="w-full max-w-sm bg-surface-container-lowest border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-md">
          <div class="flex flex-col gap-gutter-xs">
            <h2 id="modal-title" class="font-headline text-title-md text-on-surface">Stop emergency alert? · अलर्ट रोकें?</h2>
            <p class="font-body text-body-md text-on-surface-variant">Live location and camera sharing to Delhi Police 112 will stop.</p>
          </div>
          <div class="flex flex-col gap-gutter-sm">
            <button type="button" id="confirm-stop-btn" class="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-error text-on-error flex items-center justify-center font-headline text-label-lg">Yes, stop alert · हाँ, रोकें</button>
            <button type="button" id="close-modal-btn" class="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded border border-primary bg-surface-container-lowest text-primary flex items-center justify-center font-headline text-label-lg hover:bg-surface-container-low">Keep sharing · जारी रखें</button>
          </div>
        </div>
      </div>
    `;
  }
  if (state.modal === 'flash-warning') {
    return `
      <div role="dialog" aria-modal="true" aria-labelledby="modal-title" class="absolute inset-0 z-30 bg-on-surface/50 flex items-center justify-center p-gutter-md">
        <div class="w-full max-w-sm bg-surface-container-lowest border border-outline rounded-lg p-gutter-md flex flex-col gap-gutter-md">
          <div class="flex flex-col gap-gutter-xs">
            <h2 id="modal-title" class="font-headline text-title-md text-on-surface">Silent mode warning · फ्लैश चेतावनी</h2>
            <p class="font-body text-body-md text-on-surface-variant">Flash emits bright light and may reveal your position. Turn on anyway?</p>
          </div>
          <div class="flex flex-col gap-gutter-sm">
            <button type="button" id="confirm-flash-btn" class="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-primary text-on-primary flex items-center justify-center font-headline text-label-lg">Turn on flash · फ्लैश चालू करें</button>
            <button type="button" id="close-modal-btn" class="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded border border-primary bg-surface-container-lowest text-primary flex items-center justify-center font-headline text-label-lg hover:bg-surface-container-low">Keep flash off · बंद रखें</button>
          </div>
        </div>
      </div>
    `;
  }
  return '';
}

function attachHoldHandler(btnId, fillId, onComplete) {
  const btn = document.getElementById(btnId);
  const fill = document.getElementById(fillId);
  if (!btn || !fill) return;

  let timer = null;
  let start = 0;
  const duration = 1200;

  const cancel = () => {
    if (timer) {
      cancelAnimationFrame(timer);
      timer = null;
    }
    fill.style.width = '0%';
  };

  const step = (ts) => {
    if (!start) start = ts;
    const pct = Math.min(100, ((ts - start) / duration) * 100);
    fill.style.width = `${pct}%`;
    if (pct >= 100) {
      if (navigator.vibrate) navigator.vibrate(40);
      cancel();
      onComplete();
    } else {
      timer = requestAnimationFrame(step);
    }
  };

  const begin = (e) => {
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    start = 0;
    timer = requestAnimationFrame(step);
  };

  btn.addEventListener('pointerdown', begin);
  btn.addEventListener('pointerup', cancel);
  btn.addEventListener('pointerleave', cancel);
  btn.addEventListener('pointercancel', cancel);
  btn.addEventListener('keydown', begin);
  btn.addEventListener('keyup', cancel);
}

function bindEvents(route) {
  const sosBtn = document.getElementById('sos-trigger-btn');
  if (sosBtn) {
    sosBtn.addEventListener('click', () => {
      state.alertStatus = 'sending';
      state.recSeconds = 0;
      navigate('/sending');
    });
  }

  const toggleOtpErr = document.getElementById('toggle-otp-error-btn');
  if (toggleOtpErr) {
    toggleOtpErr.addEventListener('click', () => {
      state.otpError = !state.otpError;
      render();
    });
  }

  const verifyLoginBtn = document.getElementById('verify-login-btn');
  if (verifyLoginBtn) {
    verifyLoginBtn.addEventListener('click', () => {
      state.loggedIn = true;
      state.otpError = false;
      navigate('/home');
    });
  }

  const menuBtn = document.getElementById('menu-btn');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      state.menuOpen = !state.menuOpen;
      render();
    });
  }

  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      state.loggedIn = false;
      state.menuOpen = false;
      navigate('/splash');
    });
  }

  // Location pin controls
  const mapViewport = document.getElementById('map-viewport');
  if (mapViewport) {
    mapViewport.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const rect = mapViewport.getBoundingClientRect();
      state.pinPos = {
        x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
        y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
      };
      state.pinnedDetail = 'Custom pin · Block B, Thapar Gate Rd';
      render();
    });
  }

  document.querySelectorAll('[data-snap]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [x, y, ...rest] = btn.getAttribute('data-snap').split(',');
      state.pinPos = { x: Number(x), y: Number(y) };
      state.pinnedDetail = rest.join(',');
      render();
    });
  });

  const zoomInBtn = document.getElementById('zoom-in-btn');
  if (zoomInBtn) zoomInBtn.addEventListener('click', () => { state.zoom = Math.min(1.6, +(state.zoom + 0.2).toFixed(1)); render(); });

  const zoomOutBtn = document.getElementById('zoom-out-btn');
  if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => { state.zoom = Math.max(0.8, +(state.zoom - 0.2).toFixed(1)); render(); });

  const gpsBtn = document.getElementById('gps-recenter-btn');
  if (gpsBtn) gpsBtn.addEventListener('click', () => {
    state.pinPos = { x: 50, y: 54 };
    state.pinnedDetail = 'Block B, Thapar Gate Rd, near Bikaner Sweets';
    render();
  });

  const confirmPinBtn = document.getElementById('confirm-pin-btn');
  if (confirmPinBtn) confirmPinBtn.addEventListener('click', () => {
    state.address = `${state.pinnedDetail} · ±8 m`;
    navigate(state.loggedIn ? '/home' : '/splash');
  });

  // Camera controls
  document.querySelectorAll('[data-cam-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cameraMode = btn.getAttribute('data-cam-mode');
      render();
    });
  });

  const flashBtn = document.getElementById('flash-btn');
  if (flashBtn) {
    flashBtn.addEventListener('click', () => {
      if (!state.flashOn) {
        state.modal = 'flash-warning';
        render();
      } else {
        state.flashOn = false;
        render();
      }
    });
  }

  // More details controls
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.scriptLang = btn.getAttribute('data-lang');
      render();
    });
  });

  const retryContactBtn = document.getElementById('retry-contact-btn');
  if (retryContactBtn) {
    retryContactBtn.addEventListener('click', () => {
      state.rajeshStatus = 'Sending…';
      render();
      setTimeout(() => {
        state.rajeshStatus = 'Notified';
        render();
      }, 900);
    });
  }

  // Hold buttons
  attachHoldHandler('hold-cancel-btn', 'hold-cancel-btn-fill', () => {
    clearSendingTimer();
    state.alertStatus = 'cancelled';
    navigate('/ended');
  });

  attachHoldHandler('hold-stop-btn', 'hold-stop-btn-fill', () => {
    stopRecTimer();
    state.alertStatus = 'ended';
    navigate('/ended');
  });

  // Modals
  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.modal = btn.getAttribute('data-open-modal');
      render();
    });
  });

  const closeModalBtn = document.getElementById('close-modal-btn');
  if (closeModalBtn) closeModalBtn.addEventListener('click', () => { state.modal = null; render(); });

  const confirmCancelBtn = document.getElementById('confirm-cancel-btn');
  if (confirmCancelBtn) confirmCancelBtn.addEventListener('click', () => {
    state.modal = null;
    clearSendingTimer();
    state.alertStatus = 'cancelled';
    navigate('/ended');
  });

  const confirmStopBtn = document.getElementById('confirm-stop-btn');
  if (confirmStopBtn) confirmStopBtn.addEventListener('click', () => {
    state.modal = null;
    stopRecTimer();
    state.alertStatus = 'ended';
    navigate('/ended');
  });

  const confirmFlashBtn = document.getElementById('confirm-flash-btn');
  if (confirmFlashBtn) confirmFlashBtn.addEventListener('click', () => {
    state.modal = null;
    state.flashOn = true;
    render();
  });

  // Auto-advance Sending -> Received after 4s
  clearSendingTimer();
  if (route === '/sending') {
    sendingTimer = setTimeout(() => {
      if (getRoute() === '/sending' && !state.modal) {
        state.alertStatus = 'active';
        navigate('/received');
      }
    }, 4000);
  }
}

function render() {
  const route = getRoute();
  const app = document.getElementById('app');

  if (route === '/received' || route === '/camera' || route === '/discreet') {
    startRecTimer();
  } else if (route === '/splash' || route === '/home' || route === '/ended') {
    stopRecTimer();
  }

  let html = '';
  switch (route) {
    case '/login': html = renderLogin(); break;
    case '/home': html = renderHome(); break;
    case '/other-services': html = renderOtherServices(); break;
    case '/location-pin': html = renderLocationPin(); break;
    case '/sending': html = renderSending(); break;
    case '/received': html = renderReceived(); break;
    case '/camera': html = renderCamera(); break;
    case '/more-details': html = renderMoreDetails(); break;
    case '/failed': html = renderFailed(); break;
    case '/ended': html = renderEnded(); break;
    case '/discreet': html = renderDiscreet(); break;
    case '/splash':
    default: html = renderSplash(); break;
  }

  app.innerHTML = html + renderModal();
  bindEvents(route);
}

window.addEventListener('hashchange', () => {
  state.modal = null;
  state.menuOpen = false;
  render();
});

render();
