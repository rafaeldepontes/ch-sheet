import { useRef } from 'react';
import { Dices, Download, Printer, Upload } from 'lucide-react';
import { CharacterEditor } from '../components/editor/CharacterEditor';
import { SheetPreview } from '../components/sheet/SheetPreview';
import { useCharacter } from '../hooks/useCharacter';
import { downloadCharacter, readCharacterFile } from '../lib/characterFile';
import styles from './App.module.css';

export function App() {
  const { character, update, replace } = useCharacter();
  const importer = useRef<HTMLInputElement>(null);

  async function importCharacter(file?: File) {
    if (!file) return;
    try {
      replace(await readCharacterFile(file));
    } catch {
      alert('Este arquivo não é uma ficha Daggerheart válida.');
    }
  }

  return (
    <main>
      <header className={styles.topbar}>
        <div className={styles.brand}>
          <Dices size={26} />
          <div>
            <strong>Daggerheart</strong>
            <small>Ficha de personagem</small>
          </div>
        </div>
        <div className={styles.actions}>
          <button className={styles.ghost} onClick={() => importer.current?.click()}>
            <Upload /> Importar
          </button>
          <input
            ref={importer}
            hidden
            type="file"
            accept="application/json"
            onChange={(event) => importCharacter(event.target.files?.[0])}
          />
          <button className={styles.ghost} onClick={() => downloadCharacter(character)}>
            <Download /> Exportar
          </button>
          <button className={styles.printBtn} onClick={() => window.print()}>
            <Printer /> Imprimir ficha
          </button>
        </div>
      </header>
      <div className={styles.shell}>
        <CharacterEditor character={character} onChange={update} />
        <SheetPreview character={character} />
      </div>
    </main>
  );
}
