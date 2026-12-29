import type { Metadata, Viewport } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ExhibitionDirectory } from './_components/ExhibitionDirectory';
import { EXHIBITION_ASSETS, UPCOMING_EXHIBITIONS_URL } from './route-info';
import styles from './upcoming-exhibitions.module.css';

const title = 'Upcoming Exhibitions | Futurex Group';
const description =
  'Find Futurex Group exhibition dates, venues and live countdowns to opening day. Browse upcoming, ongoing and completed exhibitions by country.';
const preview = {
  url: new URL(`${EXHIBITION_ASSETS}/social-preview.png`, UPCOMING_EXHIBITIONS_URL).href,
  width: 1200,
  height: 630,
  alt: 'Futurex Group Upcoming Exhibitions',
};

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: UPCOMING_EXHIBITIONS_URL },
  openGraph: {
    type: 'website',
    siteName: 'Futurex Group',
    locale: 'en_IN',
    url: UPCOMING_EXHIBITIONS_URL,
    title,
    description,
    images: [preview],
  },
  twitter: { card: 'summary_large_image', title, description, images: [preview] },
};

export const viewport: Viewport = { themeColor: '#10294a' };

export const revalidate = 3600;

export default function UpcomingExhibitionsPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={`${styles.wrap} ${styles.headerInner}`}>
          <Link href="/" aria-label="Futurex home">
            <Image
              className={styles.brand}
              src={`${EXHIBITION_ASSETS}/futurex-brand-logo.png`}
              width={528}
              height={129}
              alt="Futurex Group"
              priority
            />
          </Link>
          <Link href="/" className={styles.headerLink}>futurextrade.com ↗</Link>
        </div>
      </header>
      <main className={styles.wrap}>
        <section className={styles.intro}>
          <div className={styles.eyebrow}>Futurex Group</div>
          <h1>Exhibition Countdown</h1>
          <p className={styles.introCopy}>
            Dates, venues and live time remaining — all in one place. Opening time: <b>10:00 AM IST</b>.
          </p>
        </section>
        <ExhibitionDirectory initialTime={Date.now()} />
      </main>
      <footer className={styles.footer}>
        <div className={`${styles.wrap} ${styles.footerInner}`}>
          <b>Futurex Trade Fair &amp; Events Pvt. Ltd.</b>
          <span>All timers count down to 10:00 AM IST on the opening date. Event schedule subject to change.</span>
        </div>
      </footer>
    </div>
  );
}
