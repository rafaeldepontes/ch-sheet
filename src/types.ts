export type Trait = 'forca' | 'agilidade' | 'acuidade' | 'instinto' | 'presenca' | 'conhecimento';
export type Weapon = {
  name: string;
  trait: Trait;
  range: string;
  dice: string;
  damageType: string;
  feature: string;
};

export type Ability = {
  name: string;
  source: string;
  level: number;
  description: string;
  effect: string;
};

export type DomainCard = {
  name: string;
  domain: string;
  level: number;
  recallCost: number;
  type: 'Ability' | 'Spell' | 'Grimoire';
  feature: string;
};

export type Track = { current: number; total: number };
export type Character = {
  name: string;
  heritage: string;
  subclass: string;
  classe: string;
  level: number;
  pronouns: string;
  hope: Track;
  armor: Track;
  evasion: number;
  proficiency: number;
  traits: Record<Trait, number>;
  experiences: string[];
  classAbilities: string[];
  inventory: string[];
  gold: { bags: number; handfuls: number; coins: number };
  weapons: Weapon[];
  health: Track;
  stress: Track;
  thresholds: { lower: number; higher: number };
  bio: string;
  photoDataUrl: string;
  abilities: Ability[];
  domainCards: DomainCard[];
};
export const traitLabels: Record<Trait, string> = {
  forca: 'Força',
  agilidade: 'Agilidade',
  acuidade: 'Acuidade',
  instinto: 'Instinto',
  presenca: 'Presença',
  conhecimento: 'Conhecimento',
};
export const blankCharacter: Character = {
  name: '',
  heritage: '',
  subclass: '',
  classe: '',
  level: 1,
  pronouns: '',
  hope: { current: 0, total: 0 },
  armor: { current: 0, total: 0 },
  evasion: 10,
  proficiency: 1,
  traits: { forca: 0, agilidade: 0, acuidade: 0, instinto: 0, presenca: 0, conhecimento: 0 },
  experiences: ['', '', '', '', ''],
  classAbilities: ['', '', ''],
  inventory: ['', '', '', ''],
  gold: { bags: 0, handfuls: 0, coins: 0 },
  weapons: [
    { name: '', trait: 'forca', range: 'Adjacente', dice: 'd8', damageType: 'Físico', feature: '' },
    {
      name: '',
      trait: 'agilidade',
      range: 'Próximo',
      dice: 'd6',
      damageType: 'Físico',
      feature: '',
    },
  ],
  health: { current: 0, total: 0 },
  stress: { current: 0, total: 0 },
  thresholds: { lower: 0, higher: 0 },
  bio: '',
  photoDataUrl: '',
  abilities: [],
  domainCards: [],
};
