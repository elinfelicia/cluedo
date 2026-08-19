import type { GameItem } from '../types';
import type { Language } from '../types';
import { getItemName, getRemainingItemId } from '../data/gameData';
import { t } from '../i18n/translations';
import { ToggleButton } from './ToggleButton';
import { AutoResizeTextarea } from './AutoResizeTextarea';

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
  const solutionId = getRemainingItemId(items, tickedOff);

  return (
    <section className="item-section">
      <h3 className="section-title">{t(titleKey, language)}</h3>
      <ul className="item-list">
        {items.map((item) => {
          const ticked = tickedOff.has(item.id);
          const isSolution = item.id === solutionId;
          return (
            <li
              key={item.id}
              className={`item-row ${ticked ? 'ticked' : ''} ${isSolution ? 'solution' : ''}`}
            >
              <ToggleButton
                className="tick-button"
                pressed={ticked}
                onClick={() => onToggle(item.id)}
                aria-label={`${ticked ? 'Untick' : 'Tick off'} ${getItemName(item, language)}`}
              >
                <span className="tick-box">{ticked ? '✕' : ''}</span>
              </ToggleButton>
              <span className="item-name">
                {getItemName(item, language)}
                {isSolution && <span className="solution-badge">{t('solution', language)}</span>}
              </span>
              <AutoResizeTextarea
                className="item-note"
                value={notes[item.id] ?? ''}
                onChange={(value) => onNoteChange(item.id, value)}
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
