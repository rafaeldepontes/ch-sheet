import type { Dispatch, SetStateAction } from 'react';
import { traitLabels, type Character, type Trait } from '../../types';
import { SignedNumberField } from '../ui/SignedNumberField';
import { Section } from '../ui/Section';
import styles from './TraitsSection.module.css';
export function TraitsSection({
  character: c,
  onChange,
}: {
  character: Character;
  onChange: Dispatch<SetStateAction<Character>>;
}) {
  return (
    <Section title="Atributos">
      <div className={styles.traits}>
        {(Object.keys(c.traits) as Trait[]).map((key) => (
          <SignedNumberField
            key={key}
            label={traitLabels[key]}
            value={c.traits[key]}
            onChange={(v) =>
              onChange((old) => ({ ...old, traits: { ...old.traits, [key]: Number(v) || 0 } }))
            }
          />
        ))}
      </div>
    </Section>
  );
}
