export type UserAuthStatus = 'guest' | 'logged-in';

export type AlertStatus =
  | 'idle'
  | 'sending'
  | 'received'
  | 'cancelled'
  | 'resolved'
  | 'failed';

export type CameraMode = 'front' | 'rear' | 'split';

export type NetworkStatus = 'online' | 'offline';

export type LocationStatus = 'accurate' | 'approximate';

export type ContactDeliveryStatus = 'notified' | 'not-delivered' | 'sending';

export interface StationInfo {
  name: string;
  post: string;
  force: string;
  borderWarning: string;
  address: string;
  accuracyMeters: number;
  phone: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  maskedPhone: string;
  status: ContactDeliveryStatus;
  notifiedAt?: string;
}

export interface EmergencyService {
  id: string;
  name: string;
  nameHi: string;
  number: string;
  icon: string;
}

export interface LandmarkPin {
  id: string;
  label: string;
  leftPct: number;
  topPct: number;
  address: string;
}

export interface IncidentRecord {
  id: string;
  dateLabel: string;
  station: string;
  durationLabel: string;
  status: 'resolved' | 'cancelled';
  contactsNotified: number;
}

export interface AppNotification {
  id: string;
  title: string;
  titleHi?: string;
  time: string;
  read: boolean;
}
