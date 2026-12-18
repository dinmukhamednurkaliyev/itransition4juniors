import { useTranslation } from 'react-i18next';
import { Settings } from 'lucide-react';
import { useRef } from 'react';

import { images } from './appearance/images/images';
import { defaultMoves } from './game/types';

export default function App() {
  const { t: translate } = useTranslation();
  const settingsDialog = useRef<HTMLDialogElement>(null);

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
            {defaultMoves.map((move) => (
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

        <button type="button" className="button" onClick={() => settingsDialog.current?.close()}>
          {translate('settings.close')}
        </button>
      </dialog>
    </>
  );
}
