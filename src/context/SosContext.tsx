import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  DEFAULT_STATION,
  INITIAL_CONTACTS,
  INITIAL_HISTORY,
  INITIAL_NOTIFICATIONS,
} from '../data/mockData';
import type {
  AlertStatus,
  AppNotification,
  CameraMode,
  EmergencyContact,
  IncidentRecord,
  LocationStatus,
  NetworkStatus,
  StationInfo,
  UserAuthStatus,
} from '../types/sos';

interface LocationState {
  address: string;
  accuracyMeters: number;
  status: LocationStatus;
  pinLeftPct: number;
  pinTopPct: number;
}

interface CallToast {
  number: string;
  label: string;
}

interface SosContextValue {
  userAuth: UserAuthStatus;
  userPhone: string;
  alertStatus: AlertStatus;
  alertStartTime: string | null;
  alertEndTime: string | null;
  recordingSeconds: number;
  cameraMode: CameraMode;
  flashOn: boolean;
  discreetMode: boolean;
  networkStatus: NetworkStatus;
  station: StationInfo;
  location: LocationState;
  contacts: EmergencyContact[];
  history: IncidentRecord[];
  callToast: CallToast | null;
  volunteerAssist: boolean;
  silentComm: boolean;
  trackMeActive: boolean;
  incidentNote: string | null;
  notifications: AppNotification[];
  unreadCount: number;
  loginWithOtp: (phone: string) => void;
  logout: () => void;
  triggerSos: () => 'sending' | 'received' | 'failed';
  confirmAlertReceived: () => void;
  cancelAlert: () => void;
  stopAlertAsSafe: () => void;
  failAlert: () => void;
  resetAlertToIdle: () => void;
  setCameraMode: (mode: CameraMode) => void;
  toggleFlash: () => void;
  toggleDiscreetMode: () => void;
  toggleNetworkStatus: () => void;
  setLocationStatus: (status: LocationStatus) => void;
  confirmLocationPin: (leftPct: number, topPct: number, address: string) => void;
  retryContact: (id: string) => void;
  addEmergencyContact: (name: string, relation: string, phone: string) => void;
  triggerCallFeedback: (number: string, label: string) => void;
  dismissCallToast: () => void;
  toggleVolunteerAssist: () => void;
  toggleSilentComm: () => void;
  startTrackMe: () => void;
  stopTrackMe: () => void;
  sendIncidentNote: (text: string) => void;
  markNotificationsRead: () => void;
}

const SosContext = createContext<SosContextValue | null>(null);

function formatTimeNow(): string {
  const now = new Date();
  return now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export function formatRecTimer(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, '0');
  const secs = (totalSeconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

export function maskPhoneNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  const lastThree = digits.slice(-3) || '210';
  return `+91 XXXXX XX${lastThree}`;
}

export function SosProvider({ children }: { children: React.ReactNode }) {
  const [userAuth, setUserAuth] = useState<UserAuthStatus>('guest');
  const [userPhone, setUserPhone] = useState('+91 98110 44210');
  const [alertStatus, setAlertStatus] = useState<AlertStatus>('idle');
  const [alertStartTime, setAlertStartTime] = useState<string | null>(null);
  const [alertEndTime, setAlertEndTime] = useState<string | null>(null);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [cameraMode, setCameraMode] = useState<CameraMode>('split');
  const [flashOn, setFlashOn] = useState(false);
  const [discreetMode, setDiscreetMode] = useState(false);
  const [networkStatus, setNetworkStatus] = useState<NetworkStatus>('online');
  const [contacts, setContacts] = useState<EmergencyContact[]>(INITIAL_CONTACTS);
  const [history, setHistory] = useState<IncidentRecord[]>(INITIAL_HISTORY);
  const [callToast, setCallToast] = useState<CallToast | null>(null);
  const [volunteerAssist, setVolunteerAssist] = useState(true);
  const [silentComm, setSilentComm] = useState(true);
  const [trackMeActive, setTrackMeActive] = useState(false);
  const [incidentNote, setIncidentNote] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);

  const [location, setLocation] = useState<LocationState>({
    address: DEFAULT_STATION.address,
    accuracyMeters: DEFAULT_STATION.accuracyMeters,
    status: 'accurate',
    pinLeftPct: 50,
    pinTopPct: 54,
  });

  // Tracks active alert session ID so late confirmations never reopen a cancelled alert
  const activeSessionIdRef = useRef<number>(0);
  const sendTimerRef = useRef<number | null>(null);

  const clearSendTimer = useCallback(() => {
    if (sendTimerRef.current !== null) {
      window.clearTimeout(sendTimerRef.current);
      sendTimerRef.current = null;
    }
  }, []);

  // Live recording timer when alert is received
  useEffect(() => {
    if (alertStatus !== 'received') return;
    const interval = window.setInterval(() => {
      setRecordingSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [alertStatus]);

  useEffect(() => {
    return () => clearSendTimer();
  }, [clearSendTimer]);

  const loginWithOtp = useCallback((phone: string) => {
    setUserPhone(phone.trim() || '+91 98110 44210');
    setUserAuth('logged-in');
  }, []);

  const logout = useCallback(() => {
    setUserAuth('guest');
  }, []);

  const pushNotification = useCallback((title: string, titleHi?: string) => {
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title,
        titleHi,
        time: formatTimeNow(),
        read: false,
      },
      ...prev,
    ]);
  }, []);

  const confirmAlertReceivedForSession = useCallback(
    (sessionId: number) => {
      // Guard: late confirmation must never reopen a cancelled or ended alert
      if (activeSessionIdRef.current !== sessionId) return;
      setAlertStatus((current) => {
        if (current === 'cancelled' || current === 'resolved' || current === 'idle') {
          return current;
        }
        if (current !== 'received') {
          pushNotification('Alert received by 112 control room', '112 नियंत्रण कक्ष को अलर्ट प्राप्त हुआ');
        }
        return 'received';
      });
      setAlertStartTime((prev) => prev ?? formatTimeNow());
    },
    [pushNotification]
  );

  const triggerSos = useCallback((): 'sending' | 'received' | 'failed' => {
    // Repeated taps: if already active, do not create a duplicate alert
    if (alertStatus === 'sending') return 'sending';
    if (alertStatus === 'received') return 'received';

    clearSendTimer();
    const newSessionId = activeSessionIdRef.current + 1;
    activeSessionIdRef.current = newSessionId;

    if (networkStatus === 'offline') {
      setAlertStatus('failed');
      pushNotification('Alert not sent — no internet connection', 'अलर्ट नहीं भेजा जा सका');
      return 'failed';
    }

    setAlertStatus('sending');
    setAlertStartTime(formatTimeNow());
    setAlertEndTime(null);
    setRecordingSeconds(0);
    setDiscreetMode(false);

    sendTimerRef.current = window.setTimeout(() => {
      confirmAlertReceivedForSession(newSessionId);
    }, 2200);

    return 'sending';
  }, [alertStatus, clearSendTimer, confirmAlertReceivedForSession, networkStatus, pushNotification]);

  const confirmAlertReceived = useCallback(() => {
    clearSendTimer();
    if (networkStatus === 'offline') {
      setAlertStatus('failed');
      pushNotification('Alert not sent — no internet connection', 'अलर्ट नहीं भेजा जा सका');
      return;
    }
    confirmAlertReceivedForSession(activeSessionIdRef.current);
  }, [clearSendTimer, confirmAlertReceivedForSession, networkStatus, pushNotification]);

  const failAlert = useCallback(() => {
    clearSendTimer();
    setAlertStatus('failed');
    pushNotification('Alert not sent — no internet connection', 'अलर्ट नहीं भेजा जा सका');
  }, [clearSendTimer, pushNotification]);

  const cancelAlert = useCallback(() => {
    clearSendTimer();
    activeSessionIdRef.current += 1; // Invalidate any in-flight sending session
    const endStr = formatTimeNow();
    setAlertStatus('cancelled');
    setAlertEndTime(endStr);
    setFlashOn(false);
    setDiscreetMode(false);
    pushNotification('SOS alert cancelled', 'SOS अलर्ट रद्द किया गया');
    setHistory((prev) => [
      {
        id: `inc-${Date.now()}`,
        dateLabel: `Today · ${alertStartTime ?? endStr}`,
        station: `${DEFAULT_STATION.name} · ${DEFAULT_STATION.force}`,
        durationLabel: '< 1 min',
        status: 'cancelled',
        contactsNotified: 0,
      },
      ...prev,
    ]);
  }, [alertStartTime, clearSendTimer, pushNotification]);

  const stopAlertAsSafe = useCallback(() => {
    clearSendTimer();
    activeSessionIdRef.current += 1;
    const endStr = formatTimeNow();
    setAlertStatus('resolved');
    setAlertEndTime(endStr);
    setFlashOn(false);
    setDiscreetMode(false);
    pushNotification('Marked safe — alert stopped', 'सुरक्षित चिह्नित — अलर्ट रोका गया');
    const mins = Math.max(1, Math.ceil(recordingSeconds / 60));
    const notifiedCount = contacts.filter((c) => c.status === 'notified').length;
    setHistory((prev) => [
      {
        id: `inc-${Date.now()}`,
        dateLabel: `Today · ${alertStartTime ?? endStr}`,
        station: `${DEFAULT_STATION.name} · ${DEFAULT_STATION.force}`,
        durationLabel: `${mins} min`,
        status: 'resolved',
        contactsNotified: notifiedCount,
      },
      ...prev,
    ]);
  }, [alertStartTime, clearSendTimer, contacts, pushNotification, recordingSeconds]);

  const resetAlertToIdle = useCallback(() => {
    clearSendTimer();
    setAlertStatus('idle');
    setRecordingSeconds(0);
    setFlashOn(false);
    setDiscreetMode(false);
    setIncidentNote(null);
  }, [clearSendTimer]);

  const toggleFlash = useCallback(() => {
    setFlashOn((prev) => !prev);
  }, []);

  const toggleDiscreetMode = useCallback(() => {
    setDiscreetMode((prev) => {
      const next = !prev;
      if (next) setFlashOn(false); // Discreet mode disables flash
      return next;
    });
  }, []);

  const toggleNetworkStatus = useCallback(() => {
    setNetworkStatus((prev) => (prev === 'online' ? 'offline' : 'online'));
  }, []);

  const setLocationStatus = useCallback((status: LocationStatus) => {
    setLocation((prev) => ({
      ...prev,
      status,
      accuracyMeters: status === 'approximate' ? 120 : 8,
    }));
  }, []);

  const confirmLocationPin = useCallback(
    (leftPct: number, topPct: number, address: string) => {
      setLocation({
        address,
        accuracyMeters: 8,
        status: 'accurate',
        pinLeftPct: leftPct,
        pinTopPct: topPct,
      });
    },
    []
  );

  const retryContact = useCallback((id: string) => {
    setContacts((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: 'sending' } : c))
    );
    window.setTimeout(() => {
      setContacts((prev) =>
        prev.map((c) =>
          c.id === id ? { ...c, status: 'notified', notifiedAt: formatTimeNow() } : c
        )
      );
    }, 900);
  }, []);

  const addEmergencyContact = useCallback(
    (name: string, relation: string, phone: string) => {
      const trimmedName = name.trim();
      if (!trimmedName) return;
      setContacts((prev) => [
        ...prev,
        {
          id: `contact-${Date.now()}`,
          name: trimmedName,
          relation: relation.trim() || 'Family',
          maskedPhone: maskPhoneNumber(phone),
          status: 'notified',
          notifiedAt: formatTimeNow(),
        },
      ]);
    },
    []
  );

  const triggerCallFeedback = useCallback((number: string, label: string) => {
    setCallToast({ number, label });
    window.setTimeout(() => {
      setCallToast((current) => (current?.number === number ? null : current));
    }, 3500);
  }, []);

  const dismissCallToast = useCallback(() => {
    setCallToast(null);
  }, []);

  const toggleVolunteerAssist = useCallback(() => {
    setVolunteerAssist((prev) => !prev);
  }, []);

  const toggleSilentComm = useCallback(() => {
    setSilentComm((prev) => !prev);
  }, []);

  const startTrackMe = useCallback(() => {
    setTrackMeActive(true);
  }, []);

  const stopTrackMe = useCallback(() => {
    setTrackMeActive(false);
  }, []);

  const sendIncidentNote = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setIncidentNote(trimmed);
  }, []);

  const markNotificationsRead = useCallback(() => {
    setNotifications((prev) =>
      prev.some((n) => !n.read) ? prev.map((n) => ({ ...n, read: true })) : prev
    );
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const station: StationInfo = {
    ...DEFAULT_STATION,
    address: location.address,
    accuracyMeters: location.accuracyMeters,
  };

  return (
    <SosContext.Provider
      value={{
        userAuth,
        userPhone,
        alertStatus,
        alertStartTime,
        alertEndTime,
        recordingSeconds,
        cameraMode,
        flashOn,
        discreetMode,
        networkStatus,
        station,
        location,
        contacts,
        history,
        callToast,
        volunteerAssist,
        silentComm,
        trackMeActive,
        incidentNote,
        notifications,
        unreadCount,
        loginWithOtp,
        logout,
        triggerSos,
        confirmAlertReceived,
        cancelAlert,
        stopAlertAsSafe,
        failAlert,
        resetAlertToIdle,
        setCameraMode,
        toggleFlash,
        toggleDiscreetMode,
        toggleNetworkStatus,
        setLocationStatus,
        confirmLocationPin,
        retryContact,
        addEmergencyContact,
        triggerCallFeedback,
        dismissCallToast,
        toggleVolunteerAssist,
        toggleSilentComm,
        startTrackMe,
        stopTrackMe,
        sendIncidentNote,
        markNotificationsRead,
      }}
    >
      {children}
    </SosContext.Provider>
  );
}

export function useSos() {
  const ctx = useContext(SosContext);
  if (!ctx) {
    throw new Error('useSos must be used within a SosProvider');
  }
  return ctx;
}
