import { Button } from '../appearance/components/Button';
import { images } from '../appearance/images/images';
import type { GameMove } from './types';
import styles from './MoveCard.module.css';

type MoveCardProperties = {
  move: GameMove;
};

export function MoveCard({ move }: MoveCardProperties) {
  return (
    <Button className={styles.card}>
      <img className={styles.image} src={move.image ?? images.moves.unknown} alt="" />

      {move.name}
    </Button>
  );
}
