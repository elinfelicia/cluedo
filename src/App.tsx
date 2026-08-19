import { DetectiveNotes } from './components/DetectiveNotes';
import { ToggleButton } from './components/ToggleButton';
import { useGameState } from './hooks/useGameState';
import { t } from './i18n/translations';
import './App.css';

function App() {
  const {
    language,
    setLanguage,
    tickedOff,
    notes,
    toggleTicked,
    setNote,
    resetGame,
  } = useGameState();

  const handleReset = () => {
    if (window.confirm(t('resetConfirm', language))) {
      resetGame();
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-brand">
          <h1>{t('title', language)}</h1>
          <span className="subtitle">{t('subtitle', language)}</span>
        </div>
        <div className="header-actions">
          <div className="language-toggle" role="group" aria-label={t('language', language)}>
            <ToggleButton
              className={language === 'en' ? 'active' : ''}
              pressed={language === 'en'}
              onClick={() => setLanguage('en')}
            >
              EN
            </ToggleButton>
            <ToggleButton
              className={language === 'sv' ? 'active' : ''}
              pressed={language === 'sv'}
              onClick={() => setLanguage('sv')}
            >
              SV
            </ToggleButton>
          </div>
          <button type="button" className="reset-button" onClick={handleReset}>
            {t('reset', language)}
          </button>
        </div>
      </header>
      <main>
        <DetectiveNotes
          language={language}
          tickedOff={tickedOff}
          notes={notes}
          onToggle={toggleTicked}
          onNoteChange={setNote}
        />
      </main>
    </div>
  );
}

export default App;
