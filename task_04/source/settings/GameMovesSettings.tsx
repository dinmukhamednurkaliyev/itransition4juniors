import { Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Button } from '../appearance/components/Button';
import type { GameMove } from '../game/types';
import { MoveEditor } from './MoveEditor';
import styles from './GameMovesSettings.module.css';

type GameMovesSettingsProperties = {
  moves: GameMove[];
  onRename: (moveId: string, name: string) => void;
  onImageChange: (moveId: string, image: string | null) => void;
  onAdd: () => void;
  onRemove: (moveId: string) => void;
};

export function GameMovesSettings({
  moves,
  onRename,
  onImageChange,
  onAdd,
  onRemove,
}: GameMovesSettingsProperties) {
  const { t: translate } = useTranslation();

  return (
    <section className={styles.section} aria-labelledby="settings-game-moves-title">
      <header className={styles.heading}>
        <h3 id="settings-game-moves-title" className={styles.title}>
          {translate('settings.gameMoves')}
        </h3>

        <p className={styles.description}>{translate('settings.gameMovesDescription')}</p>
      </header>

      {moves.map((move, index) => (
        <MoveEditor
          key={move.id}
          move={move}
          index={index}
          canRemove={moves.length > 3}
          onRename={onRename}
          onImageChange={onImageChange}
          onRemove={onRemove}
        />
      ))}

      <Button variant="primary" onClick={onAdd}>
        <Plus aria-hidden="true" />
        {translate('settings.addMove')}
      </Button>
    </section>
  );
}
