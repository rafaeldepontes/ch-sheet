import type { Dispatch, SetStateAction } from 'react';
import type { Character } from '../../types';
import { Field } from '../ui/Field';
import { SignedNumberField } from '../ui/SignedNumberField';
import { Section } from '../ui/Section';
import gridStyles from './grid.module.css';
export function IdentitySection({
  character: c,
  onChange,
}: {
  character: Character;
  onChange: Dispatch<SetStateAction<Character>>;
}) {
  const set = <K extends keyof Character>(key: K, value: Character[K]) =>
    onChange((old) => ({ ...old, [key]: value }));
  return (
    <Section title="Identidade">
      <div className={`${gridStyles.grid} ${gridStyles.two}`}>
        <Field label="Nome" value={c.name} onChange={(v) => set('name', v)} />
        <Field label="Herança" value={c.heritage} onChange={(v) => set('heritage', v)} />
        <Field label="Subclasse" value={c.subclass} onChange={(v) => set('subclass', v)} />
        <Field label="Classe" value={c.classe} onChange={(v) => set('classe', v)} />
        <Field label="Gênero / pronomes" value={c.pronouns} onChange={(v) => set('pronouns', v)} />
        <SignedNumberField label="Nível" value={c.level} onChange={(v) => set('level', v)} />
        <SignedNumberField
          label="Proficiência"
          value={c.proficiency}
          onChange={(v) => set('proficiency', v)}
        />
      </div>
    </Section>
  );
}
