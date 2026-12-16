import { useTranslation } from 'react-i18next';
import { Settings } from 'lucide-react';

export default function App() {
  const { t: translate } = useTranslation();

  return (
    <>
      <header className="game-header">
        <h1 className="game-title">{translate('game.title')}</h1>

        <button
          type="button"
          className="button button-icon-only"
          aria-label={translate('settings.title')}
        >
          <Settings aria-hidden="true" />
        </button>
      </header>

      <main className="game-content">
        <section className="game-arena">
          <h2 className="section-title">{translate('game.chooseMove')}</h2>

          <div className="game-moves">
            <button type="button" className="button game-move">
              {translate('moves.rock')}
            </button>

            <button type="button" className="button game-move">
              {translate('moves.paper')}
            </button>

            <button type="button" className="button game-move">
              {translate('moves.scissors')}
            </button>
          </div>
        </section>
      </main>

      <footer className="game-footer">
        <p>{translate('footer.description')}</p>
      </footer>
    </>
  );
}
