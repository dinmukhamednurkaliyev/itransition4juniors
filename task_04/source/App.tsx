import { useTranslation } from 'react-i18next';

import { images } from './appearance/images/images';
import AppHeader from './components/AppHeader';
import AppFooter from './components/AppFooter';

export default function App() {
  const { t: translate } = useTranslation();

  return (
    <>
      <AppHeader />

      <main className="app-content">
        <section className="game">
          <div className="game-heading">
            <p className="game-mode">{translate('game.mode')}</p>
            <h2 className="game-title">{translate('game.chooseMove')}</h2>
          </div>

          <div className="game-moves">
            <button type="button" className="button game-move">
              <img className="game-move-image" src={images.moves.rock} alt="" />
              {translate('moves.rock')}
            </button>

            <button type="button" className="button game-move">
              <img className="game-move-image" src={images.moves.paper} alt="" />
              {translate('moves.paper')}
            </button>

            <button type="button" className="button game-move">
              <img className="game-move-image" src={images.moves.scissors} alt="" />
              {translate('moves.scissors')}
            </button>
          </div>
        </section>
      </main>

      <AppFooter />
    </>
  );
}
