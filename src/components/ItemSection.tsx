import type { GameItem } from '../types';
import type { Language } from '../types';
import { getItemName } from '../data/gameData';
import { t } from '../i18n/translations';
import { ToggleButton } from './ToggleButton';

interface ItemSectionProps {
  titleKey: 'suspects' | 'weapons' | 'rooms';
  items: GameItem[];
  language: Language;
  tickedOff: Set<string>;
  notes: Record<string, string>;
  onToggle: (id: string) => void;
  onNoteChange: (id: string, value: string) => void;
}

export function ItemSection({
  titleKey,
  items,
  language,
  tickedOff,
  notes,
  onToggle,
  onNoteChange,
}: ItemSectionProps) {
  return (
    <section className="item-section">
      <h3 className="section-title">{t(titleKey, language)}</h3>
      <ul className="item-list">
        {items.map((item) => {
          const ticked = tickedOff.has(item.id);
          return (
            <li key={item.id} className={`item-row ${ticked ? 'ticked' : ''}`}>
              <ToggleButton
                className="tick-button"
                pressed={ticked}
                onClick={() => onToggle(item.id)}
                aria-label={`${ticked ? 'Untick' : 'Tick off'} ${getItemName(item, language)}`}
              >
                <span className="tick-box">{ticked ? '✕' : ''}</span>
              </ToggleButton>
              <span className="item-name">{getItemName(item, language)}</span>
              <input
                type="text"
                className="item-note"
                value={notes[item.id] ?? ''}
                onChange={(e) => onNoteChange(item.id, e.target.value)}
                placeholder={t('notesPlaceholder', language)}
                aria-label={`${getItemName(item, language)} notes`}
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
