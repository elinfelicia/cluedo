export type Language = 'en' | 'sv';

export type Category = 'suspect' | 'weapon' | 'room';

export type ItemId = string;

export interface GameItem {
  id: ItemId;
  category: Category;
  en: string;
  sv: string;
}
