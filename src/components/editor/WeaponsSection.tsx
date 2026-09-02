import { Plus, Trash2 } from 'lucide-react';
import type { Dispatch, SetStateAction } from 'react';
import { blankCharacter, type Character, type Weapon } from '../../types';
import { Field } from '../ui/Field';
import { Section } from '../ui/Section';
import cardStyles from './editorCard.module.css';
import gridStyles from './grid.module.css';
export function WeaponsSection({
  character: c,
  onChange,
}: {
  character: Character;
  onChange: Dispatch<SetStateAction<Character>>;
}) {
  const change = (index: number, key: keyof Weapon, value: string) =>
    onChange((old) => ({
      ...old,
      weapons: old.weapons.map((weapon, i) => (i === index ? { ...weapon, [key]: value } : weapon)),
    }));
  return (
    <Section title="Armas ativas">
      {c.weapons.map((weapon, index) => (
        <div className={cardStyles.weaponEditor} key={index}>
          <div className={cardStyles.weaponHead}>
            {index === 0 ? 'Primária' : 'Secundária'}{' '}
            {c.weapons.length > 1 && (
              <button
                onClick={() =>
                  onChange((old) => ({
                    ...old,
                    weapons: old.weapons.filter((_, i) => i !== index),
                  }))
                }
              >
                <Trash2 size={15} />
              </button>
            )}
          </div>
          <Field label="Nome" value={weapon.name} onChange={(v) => change(index, 'name', v)} />
          <div className={`${gridStyles.grid} ${gridStyles.two}`}>
            <Field
              label="Alcance"
              value={weapon.range}
              onChange={(v) => change(index, 'range', v)}
            />
            <Field label="Dados" value={weapon.dice} onChange={(v) => change(index, 'dice', v)} />
          </div>
          <Field
            label="Dano / tipo"
            value={weapon.damageType}
            onChange={(v) => change(index, 'damageType', v)}
          />
          <Field
            label="Habilidade"
            value={weapon.feature}
            onChange={(v) => change(index, 'feature', v)}
          />
        </div>
      ))}
      <button
        className={cardStyles.add}
        onClick={() =>
          onChange((old) => ({
            ...old,
            weapons: [...old.weapons, { ...blankCharacter.weapons[0] }],
          }))
        }
      >
        <Plus size={16} /> Adicionar arma
      </button>
    </Section>
  );
}
