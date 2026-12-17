import { useTranslation } from 'react-i18next';
import { Settings } from 'lucide-react';

export default function AppHeader() {
  const { t: translate } = useTranslation();

  return (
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
  );
}
