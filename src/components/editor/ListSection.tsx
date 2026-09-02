import type { Dispatch, SetStateAction } from 'react';
import type { Character } from '../../types';
import { Plus } from 'lucide-react';
import { Field } from '../ui/Field';
import { Section } from '../ui/Section';
import cardStyles from './editorCard.module.css';
type ListField = 'experiences' | 'classAbilities' | 'inventory';
export function ListSection({
  title,
  field,
  character: c,
  onChange,
}: {
  title: string;
  field: ListField;
  character: Character;
  onChange: Dispatch<SetStateAction<Character>>;
}) {
  const itemLabel = field === 'inventory' ? 'Item' : 'Experiência';
  return (
    <Section title={title}>
      {c[field].map((item, index) => (
        <Field
          key={index}
          label={`${itemLabel} ${index + 1}`}
          value={item}
          onChange={(value) =>
            onChange((old) => ({
              ...old,
              [field]: old[field].map((entry, i) => (i === index ? value : entry)),
            }))
          }
        />
      ))}
      {field === 'inventory' && (
        <button
          className={cardStyles.add}
          onClick={() => onChange((old) => ({ ...old, inventory: [...old.inventory, ''] }))}
        >
          <Plus size={16} /> Adicionar item
        </button>
      )}
    </Section>
  );
}
