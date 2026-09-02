import styles from './Field.module.css';
type Props = {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: string;
};
export function Field({ label, value, onChange, type = 'text' }: Props) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <input type={type} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}
