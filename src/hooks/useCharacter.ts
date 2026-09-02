import { useEffect, useState } from 'react';
import { blankCharacter, type Character } from '../types';
import { normalizeCharacter } from '../lib/characterFile';

const storageKey = 'daggerheart-sheet-v1';

export function useCharacter() {
  const [character, setCharacter] = useState<Character>(() => {
    try {
      return normalizeCharacter(JSON.parse(localStorage.getItem(storageKey) || ''));
    } catch {
      return blankCharacter;
    }
  });
  useEffect(() => localStorage.setItem(storageKey, JSON.stringify(character)), [character]);
  return { character, update: setCharacter, replace: setCharacter };
}
