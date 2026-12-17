import { useTranslation } from 'react-i18next';
import { Settings } from 'lucide-react';

import { images } from './appearance/images/images';

const moves = ['rock', 'paper', 'scissors'] as const;

export default function App() {
  const { t: translate } = useTranslation();

  return (
    <>
      <header className="app-header">
        <h1 className="app-title">{translate('game.title')}</h1>

        <button
          type="button"
          className="button button-icon-only"
          aria-label={translate('settings.title')}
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
              <button
                key={move}
                type="button"
                className="button game-move"
              >
                <img
                  className="game-move-image"
                  src={images.moves[move]}
                  alt=""
                />
                {translate(`moves.${move}`)}
              </button>
            ))}
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>{translate('footer.description')}</p>
      </footer>
    </>
  );
}
