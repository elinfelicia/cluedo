import { SUSPECTS, WEAPONS, ROOMS } from '../data/gameData';
import { t } from '../i18n/translations';
import type { Language } from '../types';
import { ItemSection } from './ItemSection';

interface DetectiveNotesProps {
  language: Language;
  tickedOff: Set<string>;
  notes: Record<string, string>;
  onToggle: (id: string) => void;
  onNoteChange: (id: string, value: string) => void;
}

export function DetectiveNotes({
  language,
  tickedOff,
  notes,
  onToggle,
  onNoteChange,
}: DetectiveNotesProps) {
  return (
    <div className="detective-notes">
      <p className="tick-hint">{t('tickHint', language)}</p>
      <div className="checklists">
        <ItemSection
          titleKey="suspects"
          items={SUSPECTS}
          language={language}
          tickedOff={tickedOff}
          notes={notes}
          onToggle={onToggle}
          onNoteChange={onNoteChange}
        />
        <ItemSection
          titleKey="weapons"
          items={WEAPONS}
          language={language}
          tickedOff={tickedOff}
          notes={notes}
          onToggle={onToggle}
          onNoteChange={onNoteChange}
        />
        <ItemSection
          titleKey="rooms"
          items={ROOMS}
          language={language}
          tickedOff={tickedOff}
          notes={notes}
          onToggle={onToggle}
          onNoteChange={onNoteChange}
        />
      </div>
    </div>
  );
}
