import { Settings } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { IconButton } from './appearance/components/IconButton';
import { Game } from './game/Game';
import { defaultMoves } from './game/types';
import { SettingsDialog } from './settings/SettingsDialog';
import styles from './App.module.css';

export default function App() {
  const { t: translate } = useTranslation();
  const [moves, setMoves] = useState(defaultMoves);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>{translate('game.title')}</h1>

        <IconButton
          icon={Settings}
          label={translate('settings.title')}
          onClick={() => setIsSettingsOpen(true)}
        />
      </header>

      <main className={styles.content}>
        <Game moves={moves} />
      </main>

      <footer className={styles.footer}>
        <p>{translate('footer.description')}</p>
      </footer>

      {isSettingsOpen && (
        <SettingsDialog
          moves={moves}
          onApply={setMoves}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
    </>
  );
}
