import { useTranslation } from 'react-i18next';

export default function App() {
  const { t: translate } = useTranslation();

  return (
    <>
      <header className="game-header">
        <h1 className="game-title">
          {translate('game.title')}
        </h1>

        <button type="button" className="button">
          {translate('settings.title')}
        </button>
      </header>

      <main className="game-content">
        <section className="game-arena">
          <h2 className="section-title">
            {translate('game.chooseMove')}
          </h2>

          <button type="button" className="button">
            {translate('moves.rock')}
          </button>

          <button type="button" className="button">
            {translate('moves.paper')}
          </button>

          <button type="button" className="button">
            {translate('moves.scissors')}
          </button>
        </section>
      </main>

      <footer className="game-footer">
        <p>{translate('footer.description')}</p>
      </footer>
    </>
  );
}
