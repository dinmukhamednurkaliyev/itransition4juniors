import { useTranslation } from 'react-i18next';
import { Settings } from 'lucide-react';

import { images } from './appearance/images/images';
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

      <main className="app-main">
        <section className="game-arena">
          <div className="game-heading">
            <p className="game-mode">{translate('game.mode')}</p>
            <h2 className="game-prompt">{translate('game.chooseMove')}</h2>
          </div>

          <div className="move-list">
            <button type="button" className="button move-button">
              <img className="move-button-image" src={images.moves.rock} alt="" />
              {translate('moves.rock')}
            </button>

            <button type="button" className="button move-button">
              <img className="move-button-image" src={images.moves.paper} alt="" />
              {translate('moves.paper')}
            </button>

            <button type="button" className="button move-button">
              <img className="move-button-image" src={images.moves.scissors} alt="" />
              {translate('moves.scissors')}
            </button>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>{translate('footer.description')}</p>
      </footer>
    </>
  );
}
