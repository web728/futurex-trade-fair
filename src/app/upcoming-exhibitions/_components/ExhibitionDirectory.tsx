'use client';

import { useEffect, useState } from 'react';
import { Countdown } from './Countdown';
import { ExhibitionCard } from './ExhibitionCard';
import { EXHIBITIONS } from './exhibitions';
import { formatDate, getStatus, getTimeLeft, STATUS_LABELS } from './exhibition-time';
import styles from '../upcoming-exhibitions.module.css';

const countries = Array.from(new Set(EXHIBITIONS.map((exhibition) => exhibition.country))).sort();

export function ExhibitionDirectory({ initialTime }: { initialTime: number }) {
  const [now, setNow] = useState(initialTime);
  const [search, setSearch] = useState('');
  const [country, setCountry] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    const updateTime = () => setNow(Date.now());
    const syncWhenVisible = () => {
      if (!document.hidden) updateTime();
    };

    updateTime();
    const interval = window.setInterval(updateTime, 1000);
    document.addEventListener('visibilitychange', syncWhenVisible);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', syncWhenVisible);
    };
  }, []);

  const events = EXHIBITIONS.map((exhibition) => ({
    exhibition,
    status: getStatus(exhibition, now),
  }));
  const next = events.find((event) => event.status === 'upcoming')?.exhibition;
  const featured = next ?? events.find((event) => event.status === 'live')?.exhibition;
  const query = search.trim().toLowerCase();
  const filtered = events.filter(({ exhibition, status: eventStatus }) =>
    (!country || country === exhibition.country) &&
    (!status || status === eventStatus) &&
    (!query || [exhibition.title, exhibition.venue, exhibition.country]
      .some((value) => value.toLowerCase().includes(query))),
  );

  return (
    <>
      <section className={styles.next} aria-label="Next exhibition">
        <div>
          <div className={styles.eyebrow}>Next exhibition</div>
          <h2 className={styles.nextName}>{featured?.title ?? 'All listed exhibitions completed'}</h2>
          <div className={styles.nextMeta}>
            {featured
              ? `${formatDate(featured.start)} – ${formatDate(featured.end)} · ${featured.venue}, ${featured.country}`
              : 'Check the new exhibition calendar for upcoming events'}
          </div>
        </div>
        {next ? (
          <Countdown timeLeft={getTimeLeft(next, now)} />
        ) : (
          <div className={styles.statusText}>
            {featured ? 'Exhibition is now open' : 'No upcoming exhibitions'}
          </div>
        )}
      </section>
      <section aria-label="Exhibitions">
        <div className={styles.controls}>
          <label className={styles.search}>
            <span className={styles.srOnly}>Search exhibitions</span>
            <input
              type="search"
              placeholder="Search exhibition or venue…"
              autoComplete="off"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <label>
            <span className={styles.srOnly}>Country</span>
            <select value={country} onChange={(event) => setCountry(event.target.value)}>
              <option value="">All countries</option>
              {countries.map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>
          <label>
            <span className={styles.srOnly}>Status</span>
            <select value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="">All events</option>
              {Object.entries(STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
        </div>
        <div className={styles.count} role="status">Showing {filtered.length} of {EXHIBITIONS.length} exhibitions</div>
        <div className={styles.cards}>
          {filtered.map(({ exhibition, status }) => (
            <ExhibitionCard key={exhibition.id} exhibition={exhibition} status={status} now={now} />
          ))}
          {filtered.length === 0 && <div className={styles.none}>No exhibitions found.</div>}
        </div>
      </section>
    </>
  );
}
