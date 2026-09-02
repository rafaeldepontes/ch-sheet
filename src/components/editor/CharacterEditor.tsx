import { Sparkles } from 'lucide-react';
import { useState, type Dispatch, type SetStateAction } from 'react';
import type { Character } from '../../types';
import { IdentitySection } from './IdentitySection';
import { TraitsSection } from './TraitsSection';
import { ResourcesSection } from './ResourcesSection';
import { ListSection } from './ListSection';
import { WeaponsSection } from './WeaponsSection';
import { LoreSection } from './LoreSection';
import { AbilitiesSection } from './AbilitiesSection';
import { DomainSection } from './DomainSection';
import styles from './CharacterEditor.module.css';

export function CharacterEditor({
  character,
  onChange,
}: {
  character: Character;
  onChange: Dispatch<SetStateAction<Character>>;
}) {
  const [activePage, setActivePage] = useState<1 | 2 | 3>(1);
  return (
    <aside className={styles.editor}>
      <div className={styles.intro}>
        <Sparkles />
        <div>
          <p>Construa seu herói</p>
          <small>As alterações são salvas neste navegador.</small>
        </div>
      </div>
      <nav className={styles.editorTabs} aria-label="Páginas da ficha">
        {[1, 2, 3].map((page) => (
          <button
            key={page}
            className={activePage === page ? styles.active : ''}
            onClick={() => setActivePage(page as 1 | 2 | 3)}
          >
            {page === 1 ? `Identidade` : page === 2 ? `Biografia` : `Habilidades`}
          </button>
        ))}
      </nav>
      {activePage === 1 && (
        <>
          <IdentitySection character={character} onChange={onChange} />
          <TraitsSection character={character} onChange={onChange} />
          <ResourcesSection character={character} onChange={onChange} />
          <ListSection
            title="Experiências"
            field="experiences"
            character={character}
            onChange={onChange}
          />
          <WeaponsSection character={character} onChange={onChange} />
          <ListSection
            title="Inventário"
            field="inventory"
            character={character}
            onChange={onChange}
          />
        </>
      )}
      {activePage === 2 && <LoreSection character={character} onChange={onChange} />}
      {activePage === 3 && (
        <>
          <AbilitiesSection character={character} onChange={onChange} />
          <DomainSection character={character} onChange={onChange} />
        </>
      )}
    </aside>
  );
}
