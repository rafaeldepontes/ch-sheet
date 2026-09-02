import { blankCharacter, type Character } from '../types';

export function normalizeCharacter(value: unknown): Character {
  if (!value || typeof value !== 'object') throw new Error('Invalid character');

  const candidate = value as Partial<Character>;

  const normalizeTrack = (track: unknown, fallback: Character['hope']) =>
    typeof track === 'number'
      ? { current: track, total: track }
      : { ...fallback, ...(track as Partial<Character['hope']>) };

  const legacyThresholds = candidate.thresholds as
    { minor?: number; major?: number; lower?: number; higher?: number } | undefined;
    
  return {
    ...blankCharacter,
    ...candidate,
    traits: { ...blankCharacter.traits, ...candidate.traits },
    gold: { ...blankCharacter.gold, ...candidate.gold },
    thresholds: {
      lower: legacyThresholds?.lower ?? legacyThresholds?.minor ?? 0,
      higher: legacyThresholds?.higher ?? legacyThresholds?.major ?? 0,
    },
    weapons: Array.isArray(candidate.weapons) ? candidate.weapons : blankCharacter.weapons,
    abilities: Array.isArray(candidate.abilities) ? candidate.abilities : blankCharacter.abilities,
    domainCards: Array.isArray(candidate.domainCards)
      ? candidate.domainCards
      : blankCharacter.domainCards,
    hope: normalizeTrack(candidate.hope, blankCharacter.hope),
    armor: normalizeTrack(candidate.armor, blankCharacter.armor),
    health: normalizeTrack(candidate.health, blankCharacter.health),
    stress: normalizeTrack(candidate.stress, blankCharacter.stress),
  };
}

export async function readCharacterFile(file: File) {
  return normalizeCharacter(JSON.parse(await file.text()));
}

export function downloadCharacter(character: Character) {
  const blob = new Blob([JSON.stringify(character, null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${character.name || 'personagem'}-daggerheart.json`;
  link.click();
  URL.revokeObjectURL(link.href);
}
