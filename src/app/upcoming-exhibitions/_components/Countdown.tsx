import type { TimeLeft } from './exhibition-time';
import styles from '../upcoming-exhibitions.module.css';

const units = ['Days', 'Hours', 'Minutes', 'Seconds'] as const;

export function Countdown({ timeLeft }: { timeLeft: TimeLeft }) {
  return (
    <div className={styles.timer} role="timer">
      {units.map((unit, index) => (
        <div className={styles.num} key={unit}>
          <strong>{String(timeLeft[index]).padStart(index === 0 ? 1 : 2, '0')}</strong>
          <span>{unit}</span>
        </div>
      ))}
    </div>
  );
}
