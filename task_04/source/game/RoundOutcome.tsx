import { RotateCcw } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Button } from '../appearance/components/Button';
import { images } from '../appearance/images/images';
import type { GameMove } from './types';
import styles from './RoundOutcome.module.css';

type RoundMoveProperties = {
  move: GameMove;
  label: string;
};

function RoundMove({ move, label }: RoundMoveProperties) {
  return (
    <div className={styles.card}>
      <p className={styles.label}>{label}</p>

      <img className={styles.image} src={move.image ?? images.moves.unknown} alt="" />

      <p className={styles.name}>{move.name}</p>
    </div>
  );
}

type RoundOutcomeProperties = {
  playerMove: GameMove;
  computerMove: GameMove;
  onPlayAgain: () => void;
};

export function RoundOutcome({ playerMove, computerMove, onPlayAgain }: RoundOutcomeProperties) {
  const { t: translate } = useTranslation();

  return (
    <div className={styles.outcome}>
      <div className={styles.matchup}>
        <RoundMove move={playerMove} label={translate('game.playerMove')} />

        <span className={styles.versus} aria-hidden="true">
          VS
        </span>

        <RoundMove move={computerMove} label={translate('game.computerMove')} />
      </div>

      <Button variant="primary" className={styles.playAgain} onClick={onPlayAgain}>
        <RotateCcw aria-hidden="true" />
        {translate('game.playAgain')}
      </Button>
    </div>
  );
}
