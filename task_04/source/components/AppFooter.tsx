import { useTranslation } from 'react-i18next';

export default function AppFooter() {
  const { t: translate } = useTranslation();

  return (
    <footer className="app-footer">
      <p>{translate('footer.description')}</p>
    </footer>
  );
}
