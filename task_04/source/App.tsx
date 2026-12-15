export default function App() {
  return (
    <>
      <header className="game-header">
        <h1 className="game-title">Rock Paper Scissors</h1>

        <button type="button" className="button">
          Settings
        </button>
      </header>

      <main className="game-content">
        <section className="game-arena">
          <h2 className="section-title">Choose your move</h2>

          <button type="button" className="button">
            Rock
          </button>
          <button type="button" className="button">
            Paper
          </button>
          <button type="button" className="button">
            Scissors
          </button>
        </section>
      </main>

      <footer className="game-footer">
        <p>ItransitionTrainee — Task 04</p>
      </footer>
    </>
  );
}
