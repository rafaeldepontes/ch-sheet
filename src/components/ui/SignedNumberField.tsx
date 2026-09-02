import { useEffect, useState } from 'react';
import styles from './Field.module.css';

export function SignedNumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  const [rawValue, setRawValue] = useState(String(value));

  useEffect(() => setRawValue(String(value)), [value]);

  function handleChange(nextValue: string) {
    if (!/^-?\d*$/.test(nextValue)) return;
    setRawValue(nextValue);
    if (nextValue !== '' && nextValue !== '-') onChange(Number(nextValue));
  }

  function handleBlur() {
    if (rawValue === '' || rawValue === '-') setRawValue(String(value));
  }

  return (
    <label className={styles.field}>
      <span>{label}</span>
      <div className={styles.numberInputWrap}>
        <input
          type="text"
          inputMode="numeric"
          value={rawValue}
          onChange={(event) => handleChange(event.target.value)}
          onBlur={handleBlur}
        />
      </div>
    </label>
  );
}
