import Image from 'next/image';
import { Countdown } from './Countdown';
import { EXHIBITION_ASSETS } from '../route-info';
import {
  formatDate,
  getTimeLeft,
  getWhatsAppUrl,
  STATUS_LABELS,
  type Exhibition,
  type ExhibitionStatus,
} from './exhibition-time';
import styles from '../upcoming-exhibitions.module.css';

interface ExhibitionCardProps {
  exhibition: Exhibition;
  status: ExhibitionStatus;
  now: number;
}

export function ExhibitionCard({ exhibition, status, now }: ExhibitionCardProps) {
  const { id, logo, title, country, start, end, venue, url } = exhibition;
  const timeLeft = getTimeLeft(exhibition, now);

  return (
    <article id={`expo-${id}`} className={styles.card}>
      <div className={styles.cardInner}>
        <div className={styles.logo}>
          <Image src={`${EXHIBITION_ASSETS}/${logo}`} alt={`${title} logo`} fill sizes="(max-width: 540px) 124px, 175px" />
        </div>
        <div>
          <div className={styles.cardHead}>
            <span className={styles.country}>{country}</span>
            <span className={styles.pill} data-status={status}>{STATUS_LABELS[status]}</span>
          </div>
          <h2>{title}</h2>
          <div className={styles.details}>
            <div><b><time dateTime={start}>{formatDate(start)}</time> – <time dateTime={end}>{formatDate(end)}</time></b></div>
            <div>{venue}, {country}</div>
          </div>
        </div>
      </div>
      <div className={styles.countPanel}>
        <div className={styles.countLabel}>
          <span>{status === 'upcoming' ? 'Starts in' : 'Status'}</span>
          <small>10:00 AM IST</small>
        </div>
        {status === 'upcoming' ? (
          <Countdown timeLeft={timeLeft} />
        ) : (
          <div className={styles.statusText} data-status={status}>
            {status === 'live' ? 'Exhibition is now open' : 'Exhibition completed'}
          </div>
        )}
      </div>
      <div className={styles.actions}>
        <a
          className={`${styles.action} ${styles.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          href={getWhatsAppUrl(exhibition, status, timeLeft)}
          aria-label={`Share ${title} on WhatsApp`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20.5 11.6a8.5 8.5 0 0 1-12.4 7.5L3 20.5l1.5-4.9a8.5 8.5 0 1 1 16-4Z" />
            <path d="M8.7 8.4c.6 3 2.2 4.8 5.4 6 .5.2 1 .1 1.4-.4l.8-1" />
          </svg>
          WhatsApp
        </a>
        <a className={styles.action} target="_blank" rel="noopener noreferrer" href={url}>Expo website ↗</a>
      </div>
    </article>
  );
}
