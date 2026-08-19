import type { GameItem } from '../types';

export const SUSPECTS: GameItem[] = [
  { id: 'mustard', category: 'suspect', en: 'Col. Mustard', sv: 'Överste Senap' },
  { id: 'plum', category: 'suspect', en: 'Prof. Plum', sv: 'Professor Plommon' },
  { id: 'green', category: 'suspect', en: 'Rev. Green', sv: 'Pastor Grön' },
  { id: 'peacock', category: 'suspect', en: 'Mrs. Peacock', sv: 'Fru Krom' },
  { id: 'scarlet', category: 'suspect', en: 'Miss Scarlet', sv: 'Fröken Scharlakan' },
  { id: 'white', category: 'suspect', en: 'Mrs. White', sv: 'Fru Vit' },
];

export const WEAPONS: GameItem[] = [
  { id: 'dagger', category: 'weapon', en: 'Dagger', sv: 'Dolken' },
  { id: 'candlestick', category: 'weapon', en: 'Candlestick', sv: 'Ljusstaken' },
  { id: 'revolver', category: 'weapon', en: 'Revolver', sv: 'Revolvern' },
  { id: 'rope', category: 'weapon', en: 'Rope', sv: 'Repet' },
  { id: 'lead-pipe', category: 'weapon', en: 'Lead Pipe', sv: 'Blyröret' },
  { id: 'wrench', category: 'weapon', en: 'Wrench', sv: 'Rörtången' },
];

export const ROOMS: GameItem[] = [
  { id: 'hall', category: 'room', en: 'Hall', sv: 'Hallen' },
  { id: 'lounge', category: 'room', en: 'Lounge', sv: 'Vardagsrummet' },
  { id: 'dining-room', category: 'room', en: 'Dining Room', sv: 'Matsalen' },
  { id: 'kitchen', category: 'room', en: 'Kitchen', sv: 'Köket' },
  { id: 'ballroom', category: 'room', en: 'Ballroom', sv: 'Danssalongen' },
  { id: 'conservatory', category: 'room', en: 'Conservatory', sv: 'Vinterträdgården' },
  { id: 'billiard-room', category: 'room', en: 'Billiard Room', sv: 'Biljardrummet' },
  { id: 'library', category: 'room', en: 'Library', sv: 'Biblioteket' },
  { id: 'study', category: 'room', en: 'Study', sv: 'Arbetsrummet' },
];

export function getItemName(item: GameItem, language: 'en' | 'sv'): string {
  return language === 'sv' ? item.sv : item.en;
}

/** Returns the id of the sole remaining unticked item, if all others in the category are ticked off. */
export function getRemainingItemId(items: GameItem[], tickedOff: Set<string>): string | null {
  const unticked = items.filter((item) => !tickedOff.has(item.id));
  return unticked.length === 1 ? unticked[0].id : null;
}
