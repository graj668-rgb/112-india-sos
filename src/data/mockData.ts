import type {
  AppNotification,
  EmergencyContact,
  EmergencyService,
  IncidentRecord,
  LandmarkPin,
  StationInfo,
} from '../types/sos';

export const DEFAULT_STATION: StationInfo = {
  name: 'PS Kondli',
  post: 'Gharoli Police Post',
  force: 'Delhi Police',
  borderWarning: '160 m from Delhi–UP border',
  address: 'Block B, Thapar Gate Rd',
  accuracyMeters: 8,
  phone: '+911122624321',
};

// TODO(confirm): use the number shown in the government app
export const ELDERLY_HELPLINE_NUMBER = '—';

// TODO(review): verify Hindi service names with a native Hindi speaker
export const EMERGENCY_SERVICES: EmergencyService[] = [
  { id: 'police', name: 'Police', nameHi: 'पुलिस', number: '112', icon: 'local_police' },
  { id: 'fire', name: 'Fire', nameHi: 'अग्निशमन', number: '101', icon: 'local_fire_department' },
  { id: 'medical', name: 'Medical', nameHi: 'चिकित्सा सेवा', number: '108', icon: 'medical_services' },
  { id: 'disaster', name: 'Disaster', nameHi: 'आपदा प्रबंधन', number: '1078', icon: 'flood' },
  { id: 'woman', name: 'Woman', nameHi: 'महिला हेल्पलाइन', number: '1091', icon: 'woman' },
  { id: 'child', name: 'Child', nameHi: 'चाइल्ड हेल्पलाइन', number: '1098', icon: 'child_care' },
  { id: 'elderly', name: 'Elderly', nameHi: 'वरिष्ठ नागरिक', number: ELDERLY_HELPLINE_NUMBER, icon: 'elderly' },
  { id: 'railway', name: 'Railway', nameHi: 'रेलवे मदद', number: '139', icon: 'train' },
];

export const INITIAL_CONTACTS: EmergencyContact[] = [
  {
    id: 'priya',
    name: 'Priya',
    relation: 'Sister',
    maskedPhone: '+91 XXXXX XX210',
    status: 'notified',
    notifiedAt: '08:41',
  },
  {
    id: 'rajesh',
    name: 'Rajesh',
    relation: 'Father',
    maskedPhone: '+91 XXXXX XX198',
    status: 'not-delivered',
  },
];

export const LANDMARK_PINS: LandmarkPin[] = [
  {
    id: 'bikaner',
    label: 'Bikaner Sweets',
    leftPct: 43,
    topPct: 57,
    address: 'Near Bikaner Sweets, Block B, Thapar Gate Rd',
  },
  {
    id: 'thakur-chowk',
    label: 'Thakur Chowk',
    leftPct: 34,
    topPct: 44,
    address: 'Thakur Chowk, Thapar Gate Rd',
  },
  {
    id: 'thapar-gate',
    label: 'Thapar Gate Rd',
    leftPct: 62,
    topPct: 44,
    address: 'Thapar Gate Rd, near Delhi–UP border',
  },
];

export const INITIAL_HISTORY: IncidentRecord[] = [
  {
    id: 'inc-2026-12-20',
    dateLabel: '20 Dec · 21:14',
    station: 'PS Kondli · Delhi Police',
    durationLabel: '4 min',
    status: 'resolved',
    contactsNotified: 2,
  },
  {
    id: 'inc-2026-11-08',
    dateLabel: '08 Nov · 18:05',
    station: 'PS Kalyanpuri · Delhi Police',
    durationLabel: '1 min',
    status: 'cancelled',
    contactsNotified: 0,
  },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-seed-1',
    title: 'PS Kondli jurisdiction updated',
    titleHi: 'थाना कोंडली क्षेत्र अपडेट किया गया',
    time: '08:30',
    read: false,
  },
  {
    id: 'notif-seed-2',
    title: 'Emergency contact Priya verified',
    titleHi: 'आपातकालीन संपर्क प्रिया सत्यापित',
    time: 'Yesterday',
    read: true,
  },
];
