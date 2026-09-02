import type { Dispatch, SetStateAction } from 'react';
import type { Character } from '../../types';
import { Section } from '../ui/Section';
import fieldStyles from '../ui/Field.module.css';
import styles from './LoreSection.module.css';

export function LoreSection({
  character,
  onChange,
}: {
  character: Character;
  onChange: Dispatch<SetStateAction<Character>>;
}) {
  function uploadPhoto(file?: File) {
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => onChange((old) => ({ ...old, photoDataUrl: String(reader.result) }));
    reader.readAsDataURL(file);
  }

  return (
    <Section title="BIOGRAFIA">
      <label className={fieldStyles.field}>
        <span>Foto do personagem</span>
        <input
          type="file"
          accept="image/*"
          onChange={(event) => uploadPhoto(event.target.files?.[0])}
        />
      </label>
      {character.photoDataUrl && (
        <img className={styles.photoPreview} src={character.photoDataUrl} alt="Retrato do personagem" />
      )}
      <label className={fieldStyles.field}>
        <span>Biografia</span>
        <textarea
          rows={5}
          value={character.bio}
          onChange={(event) => onChange((old) => ({ ...old, bio: event.target.value }))}
          placeholder="A história, motivações e detalhes importantes do personagem."
        />
      </label>
    </Section>
  );
}
