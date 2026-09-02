import type { Track } from '../../types';
import styles from './Meter.module.css';

export function Meter({ label, value }: { label: string; value: number | Track }) {
  const display = typeof value === 'number' ? value : `${value.current}/${value.total}`;
  return (
    <div className={styles.meter}>
      <b>{display}</b>
      <span>{label}</span>
    </div>
  );
}
