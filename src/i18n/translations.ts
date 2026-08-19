import type { Language } from '../types';

const translations = {
  en: {
    title: 'Detective Notes',
    subtitle: 'Cluedo',
    suspects: 'Suspects',
    weapons: 'Weapons',
    rooms: 'Rooms',
    reset: 'New Game',
    resetConfirm: 'Start a new game? All notes will be cleared.',
    notesPlaceholder: 'Notes…',
    language: 'Language',
    tickHint: 'Tick off cards you know are not in the envelope.',
    solution: 'Solution',
  },
  sv: {
    title: 'Detektivanteckningar',
    subtitle: 'Cluedo',
    suspects: 'Misstänkta',
    weapons: 'Vapen',
    rooms: 'Rum',
    reset: 'Nytt spel',
    resetConfirm: 'Starta ett nytt spel? Alla anteckningar raderas.',
    notesPlaceholder: 'Anteckningar…',
    language: 'Språk',
    tickHint: 'Bocka av kort du vet inte ligger i kuvertet.',
    solution: 'Lösning',
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

export function t(key: TranslationKey, language: Language): string {
  return translations[language][key];
}
