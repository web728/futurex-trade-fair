import { UPCOMING_EXHIBITIONS_URL } from '../route-info';

export const STATUS_LABELS = {
  upcoming: 'Upcoming',
  live: 'Ongoing',
  completed: 'Completed',
} as const;

export type ExhibitionStatus = keyof typeof STATUS_LABELS;

export interface Exhibition {
  id: number;
  title: string;
  edition: string;
  start: string;
  end: string;
  venue: string;
  country: string;
  url: string;
  category: string;
  logo: string;
}

export type TimeLeft = [days: number, hours: number, minutes: number, seconds: number];

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

function openingTime(date: string) {
  return Date.parse(`${date}T10:00:00+05:30`);
}

function closingTime(date: string) {
  // The event runs through the entire final calendar day in IST.
  return Date.parse(`${date}T00:00:00+05:30`) + 86_400_000;
}

export function formatDate(date: string) {
  return dateFormatter.format(new Date(`${date}T00:00:00Z`));
}

export function getStatus(exhibition: Exhibition, now: number): ExhibitionStatus {
  if (now < openingTime(exhibition.start)) return 'upcoming';
  return now < closingTime(exhibition.end) ? 'live' : 'completed';
}

export function getTimeLeft(exhibition: Exhibition, now: number): TimeLeft {
  const seconds = Math.max(0, Math.ceil((openingTime(exhibition.start) - now) / 1000));
  return [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];
}

export function getWhatsAppUrl(
  exhibition: Exhibition,
  status: ExhibitionStatus,
  timeLeft: TimeLeft,
) {
  const [days, hours, minutes] = timeLeft;
  const statusLine = status === 'upcoming'
    ? `Starts in: ${days} days, ${hours} hours, ${minutes} minutes`
    : `Status: ${STATUS_LABELS[status]}`;
  const message = [
    exhibition.title,
    `Dates: ${formatDate(exhibition.start)} – ${formatDate(exhibition.end)}`,
    `Venue: ${exhibition.venue}, ${exhibition.country}`,
    statusLine,
    'Opening: 10:00 AM IST',
    `${UPCOMING_EXHIBITIONS_URL}#expo-${exhibition.id}`,
  ].join('\n');

  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
