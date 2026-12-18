import { useTranslation } from 'react-i18next';
import { Settings } from 'lucide-react';
import { useRef, useState } from 'react';

import { images } from './appearance/images/images';
import { defaultMoves, generateMoveName } from './game/types';

export default function App() {
  const { t: translate } = useTranslation();
  const settingsDialog = useRef<HTMLDialogElement>(null);
  const [moves, setMoves] = useState(defaultMoves);

  function renameMove(moveId: string, name: string) {
    setMoves((currentMoves) =>
      currentMoves.map((move) => {
        if (move.id === moveId) {
          return { ...move, name };
        }

        return move;
      }),
    );
  }

  function addMove() {
    const newMove = {
      id: crypto.randomUUID(),
      name: generateMoveName(),
      image: null,
    };

    setMoves((currentMoves) => [...currentMoves, newMove]);
  }

  function removeMove(moveId: string) {
    setMoves((currentMoves) => {
      if (currentMoves.length <= 3) {
        return currentMoves;
      }

      return currentMoves.filter((move) => move.id !== moveId);
    });
  }

  return (
    <>
      <header className="app-header">
        <h1 className="app-title">{translate('game.title')}</h1>

        <button
          type="button"
          className="button button-icon-only"
          aria-label={translate('settings.title')}
          onClick={() => settingsDialog.current?.showModal()}
        >
          <Settings aria-hidden="true" />
        </button>
      </header>

      <main className="app-content">
        <section className="game">
          <div className="game-heading">
            <p className="game-mode">{translate('game.mode')}</p>
            <h2 className="game-title">{translate('game.chooseMove')}</h2>
          </div>

          <div className="game-moves">
            {moves.map((move) => (
              <button key={move.id} type="button" className="button game-move">
                <img className="game-move-image" src={move.image ?? images.moves.unknown} alt="" />
                {move.name}
              </button>
            ))}
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>{translate('footer.description')}</p>
      </footer>

      <dialog ref={settingsDialog} aria-labelledby="settings-title">
        <h2 id="settings-title">{translate('settings.title')}</h2>

        <div>
          {moves.map((move, index) => (
            <div key={move.id}>
              <label>
                {translate('settings.moveName')} {index + 1}
                <input
                  type="text"
                  value={move.name}
                  onChange={(event) => renameMove(move.id, event.target.value)}
                />
              </label>

              <button
                type="button"
                className="button"
                disabled={moves.length <= 3}
                onClick={() => removeMove(move.id)}
              >
                {translate('settings.removeMove')}
              </button>
            </div>
          ))}

          <button type="button" className="button" onClick={addMove}>
            {translate('settings.addMove')}
          </button>
        </div>

        <button type="button" className="button" onClick={() => settingsDialog.current?.close()}>
          {translate('settings.close')}
        </button>
      </dialog>
    </>
  );
}
