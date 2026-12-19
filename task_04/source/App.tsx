import { useTranslation } from 'react-i18next';
import { ImagePlus, Plus, Settings, Trash2, X } from 'lucide-react';
import { useRef, useState } from 'react';

import { images } from './appearance/images/images';
import { defaultMoves, generateMoveName } from './game/types';
import appStyles from './App.module.css';
import buttonStyles from './appearance/components/Button.module.css';
import gameStyles from './game/Game.module.css';
import settingsStyles from './settings/SettingsDialog.module.css';

export default function App() {
  const { t: translate } = useTranslation();
  const settingsDialog = useRef<HTMLDialogElement>(null);

  const [moves, setMoves] = useState(defaultMoves);
  const [draftMoves, setDraftMoves] = useState(moves);

  const isConfigurationValid =
    draftMoves.length >= 3 &&
    draftMoves.length % 2 !== 0 &&
    draftMoves.every((move) => move.name.trim() !== '');

  function openSettings() {
    setDraftMoves(moves);
    settingsDialog.current?.showModal();
  }

  function closeSettings() {
    settingsDialog.current?.close();
  }

  function applySettings() {
    if (!isConfigurationValid) {
      return;
    }

    setMoves(draftMoves);
    closeSettings();
  }

  function renameMove(moveId: string, newName: string) {
    setDraftMoves((currentMoves) =>
      currentMoves.map((move) => {
        if (move.id === moveId) {
          return { ...move, name: newName };
        }

        return move;
      }),
    );
  }

  function updateMoveImage(moveId: string, newImage: string | null) {
    setDraftMoves((currentMoves) =>
      currentMoves.map((move) => {
        if (move.id === moveId) {
          return { ...move, image: newImage };
        }

        return move;
      }),
    );
  }

  function uploadMoveImage(moveId: string, file: File) {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateMoveImage(moveId, reader.result);
      }
    };

    reader.readAsDataURL(file);
  }

  function addMove() {
    const newMove = {
      id: crypto.randomUUID(),
      name: generateMoveName(),
      image: null,
    };

    setDraftMoves((currentMoves) => [...currentMoves, newMove]);
  }

  function removeMove(moveId: string) {
    setDraftMoves((currentMoves) => {
      if (currentMoves.length <= 3) {
        return currentMoves;
      }

      return currentMoves.filter((move) => move.id !== moveId);
    });
  }

  return (
    <>
      <header className={appStyles.header}>
        <h1 className={appStyles.title}>{translate('game.title')}</h1>

        <button
          type="button"
          className={`${buttonStyles.button} ${buttonStyles.iconOnly}`}
          aria-label={translate('settings.title')}
          onClick={openSettings}
        >
          <Settings aria-hidden="true" />
        </button>
      </header>

      <main className={appStyles.content}>
        <section className={gameStyles.game}>
          <div className={gameStyles.heading}>
            <p className={gameStyles.mode}>{translate('game.mode')}</p>
            <h2 className={gameStyles.title}>{translate('game.chooseMove')}</h2>
          </div>

          <div className={gameStyles.moves}>
            {moves.map((move) => (
              <button key={move.id} type="button" className={`${buttonStyles.button} ${gameStyles.move}`}>
                <img className={gameStyles.image} src={move.image ?? images.moves.unknown} alt="" />

                {move.name}
              </button>
            ))}
          </div>
        </section>
      </main>

      <footer className={appStyles.footer}>
        <p>{translate('footer.description')}</p>
      </footer>

      <dialog ref={settingsDialog} className={settingsStyles.dialog} aria-labelledby="settings-title">
        <header className={settingsStyles.header}>
          <h2 id="settings-title" className={settingsStyles.title}>
            {translate('settings.title')}
          </h2>

          <button
            type="button"
            className={`${buttonStyles.button} ${buttonStyles.iconOnly}`}
            aria-label={translate('settings.close')}
            onClick={closeSettings}
          >
            <X aria-hidden="true" />
          </button>
        </header>

        <div className={settingsStyles.content}>
          <section className={settingsStyles.section} aria-labelledby="settings-game-moves-title">
            <header className={settingsStyles.sectionHeading}>
              <h3 id="settings-game-moves-title" className={settingsStyles.sectionTitle}>
                {translate('settings.gameMoves')}
              </h3>

              <p className={settingsStyles.sectionDescription}>
                {translate('settings.gameMovesDescription')}
              </p>
            </header>

            {draftMoves.map((move, index) => {
              const defaultImage =
                defaultMoves.find((defaultMove) => defaultMove.id === move.id)?.image ?? null;

              const hasCustomImage = move.image !== null && move.image !== defaultImage;

              return (
                <div key={move.id} className={settingsStyles.move}>
                  <div className={settingsStyles.movePreview}>
                    <img
                      className={settingsStyles.moveImage}
                      src={move.image ?? images.moves.unknown}
                      alt=""
                    />

                    {hasCustomImage && (
                      <button
                        type="button"
                        className={`${buttonStyles.button} ${buttonStyles.iconOnly} ${settingsStyles.removeImage} ${buttonStyles.danger}`}
                        aria-label={`${translate('settings.removeImage')}: ${move.name}`}
                        onClick={() => updateMoveImage(move.id, defaultImage)}
                      >
                        <X size={12} aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  <input
                    type="text"
                    className={settingsStyles.moveName}
                    aria-label={`${translate('settings.moveName')} ${index + 1}`}
                    value={move.name}
                    onChange={(event) => renameMove(move.id, event.target.value)}
                  />

                  <input
                    id={`move-image-${move.id}`}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    hidden
                    onChange={(event) => {
                      const file = event.currentTarget.files?.[0];

                      if (file) {
                        uploadMoveImage(move.id, file);
                      }

                      event.currentTarget.value = '';
                    }}
                  />

                  <button
                    type="button"
                    className={`${buttonStyles.button} ${buttonStyles.iconOnly}`}
                    aria-label={translate('settings.moveImage')}
                    onClick={() => {
                      document.getElementById(`move-image-${move.id}`)?.click();
                    }}
                  >
                    <ImagePlus aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    className={`${buttonStyles.button} ${buttonStyles.iconOnly} ${buttonStyles.danger}`}
                    aria-label={translate('settings.removeMove')}
                    disabled={draftMoves.length <= 3}
                    onClick={() => removeMove(move.id)}
                  >
                    <Trash2 aria-hidden="true" />
                  </button>
                </div>
              );
            })}

            <button type="button" className={`${buttonStyles.button} ${buttonStyles.primary}`} onClick={addMove}>
              <Plus aria-hidden="true" />
              {translate('settings.addMove')}
            </button>
          </section>
        </div>

        <footer className={settingsStyles.footer}>
          <button type="button" className={buttonStyles.button} onClick={closeSettings}>
            {translate('settings.cancel')}
          </button>

          <button
            type="button"
            className={`${buttonStyles.button} ${buttonStyles.primary}`}
            disabled={!isConfigurationValid}
            onClick={applySettings}
          >
            {translate('settings.apply')}
          </button>
        </footer>
      </dialog>
    </>
  );
}
