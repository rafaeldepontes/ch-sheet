import { Shield } from 'lucide-react';
import type { Dispatch, SetStateAction } from 'react';
import type { Character, Track } from '../../types';
import { SignedNumberField } from '../ui/SignedNumberField';
import { Section } from '../ui/Section';
import styles from './ResourcesSection.module.css';
import gridStyles from './grid.module.css';

export function ResourcesSection({
  character,
  onChange,
}: {
  character: Character;
  onChange: Dispatch<SetStateAction<Character>>;
}) {
  const updateTrack = (
    key: 'hope' | 'armor' | 'health' | 'stress',
    part: keyof Track,
    value: number,
  ) => onChange((old) => ({ ...old, [key]: { ...old[key], [part]: value } }));
  return (
    <Section title="Recursos" icon={<Shield size={17} />}>
      <div className={styles.trackGrid}>
        <TrackFields
          label="Esperança"
          value={character.hope}
          onChange={(part, value) => updateTrack('hope', part, value)}
        />
        <TrackFields
          label="Armadura"
          value={character.armor}
          onChange={(part, value) => updateTrack('armor', part, value)}
        />
        <TrackFields
          label="PV"
          value={character.health}
          onChange={(part, value) => updateTrack('health', part, value)}
        />
        <TrackFields
          label="Fadiga"
          value={character.stress}
          onChange={(part, value) => updateTrack('stress', part, value)}
        />
      </div>
      <div className={`${gridStyles.grid} ${gridStyles.two}`}>
        <SignedNumberField
          label="Evasão"
          value={character.evasion}
          onChange={(value) => onChange((old) => ({ ...old, evasion: value }))}
        />
      </div>
      <h3 className={styles.resourceSubtitle}>Limiares de dano</h3>
      <div className={`${gridStyles.grid} ${gridStyles.two}`}>
        <SignedNumberField
          label="Abaixo de"
          value={character.thresholds.lower}
          onChange={(value) =>
            onChange((old) => ({ ...old, thresholds: { ...old.thresholds, lower: value } }))
          }
        />
        <SignedNumberField
          label="Acima de"
          value={character.thresholds.higher}
          onChange={(value) =>
            onChange((old) => ({ ...old, thresholds: { ...old.thresholds, higher: value } }))
          }
        />
      </div>
      <h3 className={styles.resourceSubtitle}>Ouro</h3>
      <div className={`${gridStyles.grid} ${gridStyles.three}`}>
        <SignedNumberField
          label="Bolsas"
          value={character.gold.bags}
          onChange={(value) => onChange((old) => ({ ...old, gold: { ...old.gold, bags: value } }))}
        />
        <SignedNumberField
          label="Punhados"
          value={character.gold.handfuls}
          onChange={(value) =>
            onChange((old) => ({ ...old, gold: { ...old.gold, handfuls: value } }))
          }
        />
        <SignedNumberField
          label="Baús"
          value={character.gold.coins}
          onChange={(value) => onChange((old) => ({ ...old, gold: { ...old.gold, coins: value } }))}
        />
      </div>
    </Section>
  );
}
function TrackFields({
  label,
  value,
  onChange,
}: {
  label: string;
  value: Track;
  onChange: (part: keyof Track, value: number) => void;
}) {
  return (
    <div className={styles.trackFields}>
      <b>{label}</b>
      <SignedNumberField
        label="Atual"
        value={value.current}
        onChange={(next) => onChange('current', next)}
      />
      <SignedNumberField
        label="Total"
        value={value.total}
        onChange={(next) => onChange('total', next)}
      />
    </div>
  );
}
