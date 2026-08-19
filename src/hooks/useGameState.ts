import { useCallback, useEffect, useState } from 'react';
import type { ItemId, Language } from '../types';

const STORAGE_KEY = 'cluedo-notes-state';

interface StoredState {
  language: Language;
  tickedOff: ItemId[];
  notes: Record<ItemId, string>;
}

function loadState(): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredState>;
      return {
        language: parsed.language ?? 'en',
        tickedOff: parsed.tickedOff ?? [],
        notes: parsed.notes ?? {},
      };
    }
  } catch {
    // ignore corrupt storage
  }
  return {
    language: 'en',
    tickedOff: [],
    notes: {},
  };
}

function saveState(state: StoredState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function useGameState() {
  const [language, setLanguage] = useState<Language>(() => loadState().language);
  const [tickedOff, setTickedOff] = useState<Set<ItemId>>(
    () => new Set(loadState().tickedOff),
  );
  const [notes, setNotes] = useState<Record<ItemId, string>>(
    () => loadState().notes,
  );

  useEffect(() => {
    saveState({
      language,
      tickedOff: [...tickedOff],
      notes,
    });
  }, [language, tickedOff, notes]);

  const toggleTicked = useCallback((id: ItemId) => {
    setTickedOff((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const setNote = useCallback((id: ItemId, value: string) => {
    setNotes((prev) => ({ ...prev, [id]: value }));
  }, []);

  const resetGame = useCallback(() => {
    setTickedOff(new Set());
    setNotes({});
  }, []);

  return {
    language,
    setLanguage,
    tickedOff,
    notes,
    toggleTicked,
    setNote,
    resetGame,
  };
}
