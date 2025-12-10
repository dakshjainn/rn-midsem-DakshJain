import { Alert } from '@/types';

export const ALERTS: Alert[] = [
  {
    id: '1',
    title: 'Road closure at Main & 5th',
    description: 'Water line repair in progress. Expect delays until 6 PM.',
    level: 'warning',
    time: 'Today, 10:30 AM',
  },
  {
    id: '2',
    title: 'Air quality advisory',
    description: 'Moderate pollution due to dust. Limit outdoor activity if sensitive.',
    level: 'info',
    time: 'Today, 9:00 AM',
  },
  {
    id: '3',
    title: 'Storm alert for coastal areas',
    description: 'Heavy rain and wind expected overnight. Secure loose items.',
    level: 'critical',
    time: 'Today, 7:30 AM',
  },
  {
    id: '4',
    title: 'Community blood drive',
    description: 'Urgent need for O- donors at City Hospital.',
    level: 'info',
    time: 'Tomorrow, 11:00 AM',
  },
];

export const LEVEL_COLORS: Record<Alert['level'], string> = {
  info: '#2563eb',
  warning: '#f59e0b',
  critical: '#dc2626',
};
