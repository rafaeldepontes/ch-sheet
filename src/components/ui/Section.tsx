import type { ReactNode } from 'react';
import styles from './Section.module.css';
export function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className={styles.section}>
      <h2>
        {icon}
        {title}
      </h2>
      {children}
    </section>
  );
}
