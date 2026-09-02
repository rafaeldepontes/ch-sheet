import { Plus, Trash2 } from 'lucide-react';
import type { Dispatch, SetStateAction } from 'react';
import type { Character, DomainCard } from '../../types';
import { Field } from '../ui/Field';
import { SignedNumberField } from '../ui/SignedNumberField';
import { Section } from '../ui/Section';
import cardStyles from './editorCard.module.css';
import gridStyles from './grid.module.css';
import fieldStyles from '../ui/Field.module.css';

const emptyCard: DomainCard = {
  name: '',
  domain: '',
  level: 1,
  recallCost: 0,
  type: 'Ability',
  feature: '',
};

export function DomainSection({
  character,
  onChange,
}: {
  character: Character;
  onChange: Dispatch<SetStateAction<Character>>;
}) {
  const updateCard = (index: number, key: keyof DomainCard, value: string | number) =>
    onChange((old) => ({
      ...old,
      domainCards: old.domainCards.map((card, i) =>
        i === index ? ({ ...card, [key]: value } as DomainCard) : card,
      ),
    }));

  return (
    <Section title="Cartas de domínio">
      {character.domainCards.map((card, index) => (
        <div className={cardStyles.weaponEditor} key={index}>
          <div className={cardStyles.weaponHead}>
            Carta {index + 1}
            <button
              onClick={() =>
                onChange((old) => ({
                  ...old,
                  domainCards: old.domainCards.filter((_, i) => i !== index),
                }))
              }
            >
              <Trash2 size={15} />
            </button>
          </div>
          <Field
            label="Nome da carta"
            value={card.name}
            onChange={(value) => updateCard(index, 'name', value)}
          />
          <div className={`${gridStyles.grid} ${gridStyles.two}`}>
            <Field
              label="Domínio"
              value={card.domain}
              onChange={(value) => updateCard(index, 'domain', value)}
            />
            <label className={fieldStyles.field}>
              <span>Tipo</span>
              <select
                value={card.type}
                onChange={(event) => updateCard(index, 'type', event.target.value)}
              >
                <option value="Ability">Habilidade</option>
                <option value="Spell">Magia</option>
                <option value="Grimoire">Grimório</option>
              </select>
            </label>
            <SignedNumberField
              label="Nível"
              value={card.level}
              onChange={(value) => updateCard(index, 'level', Math.min(value, character.level))}
            />
            <SignedNumberField
              label="Custo de recordação"
              value={card.recallCost}
              onChange={(value) => updateCard(index, 'recallCost', value)}
            />
          </div>
          <label className={fieldStyles.field}>
            <span>Característica / efeito</span>
            <textarea
              rows={4}
              value={card.feature}
              onChange={(event) => updateCard(index, 'feature', event.target.value)}
            />
          </label>
        </div>
      ))}
      <button
        className={cardStyles.add}
        onClick={() =>
          onChange((old) => ({ ...old, domainCards: [...old.domainCards, { ...emptyCard }] }))
        }
      >
        <Plus size={16} /> Adicionar carta
      </button>
    </Section>
  );
}
