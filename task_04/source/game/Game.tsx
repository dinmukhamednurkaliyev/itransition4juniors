import { useTranslation } from 'react-i18next';

import { MoveCard } from './MoveCard';
import type { GameMove } from './types';
import styles from './Game.module.css';

type GameProperties = {
  moves: GameMove[];
};

export function Game({ moves }: GameProperties) {
  const { t: translate } = useTranslation();

  return (
    <section className={styles.game}>
      <div className={styles.heading}>
        <p className={styles.mode}>{translate('game.mode')}</p>
        <h2 className={styles.title}>{translate('game.chooseMove')}</h2>
      </div>

      <div className={styles.moves}>
        {moves.map((move) => (
          <MoveCard key={move.id} move={move} />
        ))}
      </div>
    </section>
  );
}
