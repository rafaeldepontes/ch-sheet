import { Plus, Trash2 } from 'lucide-react';
import type { Dispatch, SetStateAction } from 'react';
import type { Ability, Character } from '../../types';
import { Field } from '../ui/Field';
import { SignedNumberField } from '../ui/SignedNumberField';
import { Section } from '../ui/Section';
import cardStyles from './editorCard.module.css';
import gridStyles from './grid.module.css';
import fieldStyles from '../ui/Field.module.css';

const emptyAbility: Ability = { name: '', source: '', level: 1, description: '', effect: '' };

export function AbilitiesSection({
  character,
  onChange,
}: {
  character: Character;
  onChange: Dispatch<SetStateAction<Character>>;
}) {
  const updateAbility = (index: number, key: keyof Ability, value: string | number) =>
    onChange((old) => ({
      ...old,
      abilities: old.abilities.map((ability, i) =>
        i === index ? { ...ability, [key]: value } : ability,
      ),
    }));

  return (
    <Section title="Habilidades">
      {character.abilities.map((ability, index) => (
        <div className={cardStyles.weaponEditor} key={index}>
          <div className={cardStyles.weaponHead}>
            Habilidade {index + 1}
            <button
              onClick={() =>
                onChange((old) => ({
                  ...old,
                  abilities: old.abilities.filter((_, i) => i !== index),
                }))
              }
            >
              <Trash2 size={15} />
            </button>
          </div>
          <Field
            label="Nome"
            value={ability.name}
            onChange={(value) => updateAbility(index, 'name', value)}
          />
          <div className={`${gridStyles.grid} ${gridStyles.two}`}>
            <Field
              label="Origem"
              value={ability.source}
              onChange={(value) => updateAbility(index, 'source', value)}
            />
            <SignedNumberField
              label="Nível"
              value={ability.level}
              onChange={(value) => updateAbility(index, 'level', value)}
            />
          </div>
          <label className={fieldStyles.field}>
            <span>Descrição</span>
            <textarea
              rows={3}
              value={ability.description}
              onChange={(event) => updateAbility(index, 'description', event.target.value)}
            />
          </label>
          <label className={fieldStyles.field}>
            <span>Efeito</span>
            <textarea
              rows={3}
              value={ability.effect}
              onChange={(event) => updateAbility(index, 'effect', event.target.value)}
            />
          </label>
        </div>
      ))}
      <button
        className={cardStyles.add}
        onClick={() =>
          onChange((old) => ({ ...old, abilities: [...old.abilities, { ...emptyAbility }] }))
        }
      >
        <Plus size={16} /> Adicionar habilidade
      </button>
    </Section>
  );
}
